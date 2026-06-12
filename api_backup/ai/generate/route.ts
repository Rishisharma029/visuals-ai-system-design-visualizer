import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const apiKey = process.env.OPENAI_API_KEY;
const openai = apiKey ? new OpenAI({ apiKey }) : null;

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    if (prompt.length > 1000) {
      return NextResponse.json({ error: 'Prompt is too long (max 1000 characters)' }, { status: 400 });
    }

    if (!openai) {
      // Return 503 to signal fallback activation to frontend
      return NextResponse.json({ error: 'OpenAI API key not set' }, { status: 503 });
    }

    const systemPrompt = `
You are an expert software architect. You output structured JSON representing system design architectures.
Your output must be a single JSON object (no markdown, no formatting other than pure valid JSON) with the following schema:
{
  "nodes": [
    {
      "id": "string (unique)",
      "position": { "x": number, "y": number },
      "data": {
        "label": "string",
        "componentType": "client" | "mobile-app" | "web-app" | "api-gateway" | "load-balancer" | "microservice" | "auth-service" | "database" | "sql-database" | "nosql-database" | "redis-cache" | "message-queue" | "cdn" | "object-storage" | "monitoring" | "search-engine",
        "description": "string"
      }
    }
  ],
  "edges": [
    {
      "id": "string",
      "source": "nodeId",
      "target": "nodeId",
      "animated": true
    }
  ],
  "explanation": "Markdown description of how this system design works, the data flow, and key components."
}

Rules:
1. Spread node X coordinates from 100 to 1100, Y coordinates from 100 to 700 to make the graph clean and readable.
2. Ensure connections flow logically: Clients -> Gateway/LB -> Services -> DB/Caches.
3. Keep node IDs clean (e.g. "client-1", "db-1").
`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Design a system for: ${prompt}` },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.2,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('Empty AI response');
    }

    const result = JSON.parse(content);
    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error('AI generation API error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
