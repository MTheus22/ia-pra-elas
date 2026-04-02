import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

import { createChatProvider } from '@/lib/ai/factory';
import { buildSystemPrompt } from '@/lib/ai/prompt-builder';
import { chatRequestPayloadSchema } from '@/lib/validations';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = chatRequestPayloadSchema.parse(body);

    const provider = createChatProvider();
    const systemPrompt = buildSystemPrompt(payload.form_data);
    const result = await provider.streamChat({
      systemPrompt,
      messages: payload.messages,
      abortSignal: request.signal,
    });

    return result.toTextStreamResponse({
      headers: {
        'Cache-Control': 'no-store',
        'Content-Type': 'text/plain; charset=utf-8',
      },
    });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return errorResponse('JSON inválido.', 400);
    }

    if (error instanceof ZodError) {
      return errorResponse(error.issues[0]?.message ?? 'Payload inválido.', 400);
    }

    if (error instanceof Error && error.message === 'Missing AI environment variables.') {
      return errorResponse('Configuração de IA indisponível.', 503);
    }

    return errorResponse('Não foi possível iniciar a conversa.', 500);
  }
}