import { NextResponse } from 'next/server';
import { auth } from '@/app/lib/auth';
import prisma from '@/app/lib/prisma';

export async function GET() {
  try {
    const session = await auth();
    const userId = session?.user?.id || 'dev-user';

    // Ensure dev-user exists in dev mode
    if (userId === 'dev-user') {
      await prisma.user.upsert({
        where: { email: 'dev-user@visuals-ai.local' },
        update: {},
        create: {
          id: 'dev-user',
          name: 'Developer Sandbox',
          email: 'dev-user@visuals-ai.local',
          plan: 'pro',
        },
      });
    }

    const projects = await prisma.project.findMany({
      where: { userId },
      include: {
        diagrams: {
          select: {
            id: true,
            version: true,
            updatedAt: true,
          },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    return NextResponse.json(projects);
  } catch (error: unknown) {
    console.error('Failed to fetch projects:', error);
    const errorMessage = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    const userId = session?.user?.id || 'dev-user';
    const { name, description } = await req.json();

    if (!name) {
      return NextResponse.json({ error: 'Project name is required' }, { status: 400 });
    }

    // Ensure dev-user exists
    if (userId === 'dev-user') {
      await prisma.user.upsert({
        where: { email: 'dev-user@visuals-ai.local' },
        update: {},
        create: {
          id: 'dev-user',
          name: 'Developer Sandbox',
          email: 'dev-user@visuals-ai.local',
          plan: 'pro',
        },
      });
    }

    const project = await prisma.project.create({
      data: {
        name,
        description: description || '',
        userId,
        diagrams: {
          create: {
            nodes: [],
            edges: [],
          },
        },
      },
      include: {
        diagrams: true,
      },
    });

    // Create audit log
    await prisma.auditLog.create({
      data: {
        userId,
        action: 'PROJECT_CREATE',
        details: `Created project "${name}"`,
      },
    });

    return NextResponse.json(project);
  } catch (error: unknown) {
    console.error('Failed to create project:', error);
    const errorMessage = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
