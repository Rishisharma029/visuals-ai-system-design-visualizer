import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const apiKey = process.env.OPENAI_API_KEY;
const openai = apiKey ? new OpenAI({ apiKey }) : null;

export async function POST(req: Request) {
  try {
    const { messages, nodes, edges } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
    }

    if (messages.length > 30) {
      return NextResponse.json({ error: 'Message history too large' }, { status: 400 });
    }

    if (!openai) {
      return NextResponse.json({ error: 'OpenAI API key not set' }, { status: 503 });
    }

    if (nodes && nodes.length > 200) {
      return NextResponse.json({ error: 'Canvas has too many nodes' }, { status: 400 });
    }

    if (edges && edges.length > 500) {
      return NextResponse.json({ error: 'Canvas has too many connections' }, { status: 400 });
    }

    // Format canvas context
    const nodeDescriptions = nodes
      .map((n: { id: string; data: { componentType: string; label: string; description?: string } }) => `- [${n.id}] (${n.data.componentType}): ${n.data.label} - ${n.data.description || ''}`)
      .join('\n');

    const edgeDescriptions = edges
      .map((e: { source: string; target: string }) => `- [${e.source}] sends requests to [${e.target}]`)
      .join('\n');

    const systemPrompt = `
You are an expert systems architect. You are chatting with a developer about their active architecture diagram.
Here is the current system design configured on their canvas:

COMPONENTS:
${nodeDescriptions}

CONNECTIONS:
${edgeDescriptions}

Provide constructive, detailed architectural advice. Answer questions about scaling, latency, performance, security, and component choices (such as Redis caching, API gateways, load balancers) strictly in relation to the current canvas context above.
`;

    // Only pass the last 6 messages to keep context window clean
    const recentMessages = messages.slice(-6).map((m: { role: 'user' | 'assistant' | 'system'; content: string }) => ({
      role: m.role,
      content: m.content,
    }));

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        ...recentMessages,
      ],
      temperature: 0.7,
    });

    const reply = response.choices[0]?.message?.content || 'I was unable to analyze the request.';
    return NextResponse.json({ reply });
  } catch (error: unknown) {
    console.error('AI Chat API error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
