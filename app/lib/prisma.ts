import { PrismaClient } from '@prisma/client';

let prismaClient: any;
const isDbConfigured = !!process.env.DATABASE_URL;

try {
  if (isDbConfigured) {
    prismaClient = new PrismaClient();
  }
} catch (err) {
  console.warn('Prisma client instantiation failed:', err);
}

// Handler for the proxy to trap all calls and fallback to in-memory mocks
const createMockHandler = (path: string[] = []): ProxyHandler<any> => {
  return {
    get(target, prop: string) {
      if (prop === 'then') {
        return (resolve: any) => resolve(getMockData(path));
      }
      return new Proxy(() => {}, createMockHandler([...path, prop]));
    },
    apply(target, thisArg, args) {
      return Promise.resolve(getMockData(path, args));
    }
  };
};

function getMockData(path: string[], args?: any[]): any {
  const model = path[path.length - 2]?.toLowerCase();
  const operation = path[path.length - 1];

  console.log(`[PRISMA FALLBACK MOCK] prisma.${path.join('.')} executed`);

  if (model === 'project') {
    if (operation === 'findMany') {
      return [];
    }
    if (operation === 'findFirst') {
      return null;
    }
    if (operation === 'create') {
      const data = args?.[0]?.data || {};
      return {
        id: `mock-project-${Date.now()}`,
        name: data.name || 'Mock Project',
        description: data.description || '',
        userId: data.userId || 'dev-user',
        createdAt: new Date(),
        updatedAt: new Date(),
        diagrams: [],
      };
    }
    if (operation === 'update') {
      return { id: 'mock-id', name: 'Mock Project', updatedAt: new Date() };
    }
  }
  
  if (model === 'user') {
    if (operation === 'upsert') {
      return { id: 'dev-user', name: 'Developer Sandbox', email: 'dev-user@visuals-ai.local', plan: 'pro' };
    }
  }

  if (operation === 'create') {
    return { id: `mock-${Date.now()}` };
  }

  return [];
}

export const prisma = isDbConfigured && prismaClient 
  ? new Proxy(prismaClient, {
      get(target, prop) {
        if (prop in target) {
          const value = Reflect.get(target, prop);
          if (typeof value === 'object' && value !== null) {
            return new Proxy(value, {
              get(modelTarget, modelProp) {
                const modelValue = Reflect.get(modelTarget, modelProp);
                if (typeof modelValue === 'function') {
                  return async function (...args: any[]) {
                    try {
                      return await modelValue.apply(modelTarget, args);
                    } catch (err) {
                      console.warn(`DB connection failed during prisma.${String(prop)}.${String(modelProp)}. Falling back to mock data.`, err);
                      return getMockData([String(prop), String(modelProp)], args);
                    }
                  };
                }
                return modelValue;
              }
            });
          }
          return value;
        }
        return new Proxy(() => {}, createMockHandler([String(prop)]));
      }
    })
  : new Proxy({}, createMockHandler());

export default prisma;
