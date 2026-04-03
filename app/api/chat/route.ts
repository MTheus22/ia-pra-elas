import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

import { isAbortError, isAIConfigError, isAIProviderError } from '@/lib/ai/errors';
import { createChatProvider } from '@/lib/ai/factory';
import { buildSystemPrompt } from '@/lib/ai/prompt-builder';
import { createChatTextStreamResponse } from '@/lib/ai/stream-response';
import { chatRequestPayloadSchema } from '@/lib/validations';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  try {
    if (request.signal.aborted) {
      return errorResponse('A conversa foi interrompida.', 499);
    }

    const body = await request.json();
    const payload = chatRequestPayloadSchema.parse(body);

    const provider = createChatProvider();
    const systemPrompt = buildSystemPrompt(payload.form_data);
    const result = await provider.streamChat({
      systemPrompt,
      messages: payload.messages,
      abortSignal: request.signal,
    });

    return createChatTextStreamResponse(result, request.signal);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return errorResponse('JSON inválido.', 400);
    }

    if (error instanceof ZodError) {
      return errorResponse(error.issues[0]?.message ?? 'Payload inválido.', 400);
    }

    if (isAbortError(error)) {
      return errorResponse('A conversa foi interrompida.', 499);
    }

    if (isAIConfigError(error)) {
      return errorResponse('Configuração de IA indisponível.', 503);
    }

    if (isAIProviderError(error)) {
      return errorResponse('Não foi possível iniciar a conversa.', 500);
    }

    return errorResponse('Não foi possível iniciar a conversa.', 500);
  }
}