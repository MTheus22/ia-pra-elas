import type { ChatStreamResult } from '@/lib/ai/provider';
import { isAbortError } from '@/lib/ai/errors';

const encoder = new TextEncoder();

export const CHAT_STREAM_HEADERS = {
  'Cache-Control': 'no-store',
  'Content-Type': 'text/plain; charset=utf-8',
} as const;

export const CHAT_STREAM_FALLBACK_MESSAGE =
  'Houve uma interrupção na resposta. Se quiser, tente novamente.';

export const CHAT_STREAM_INTERRUPTED_MARKER =
  '\u001e__CHAT_STREAM_INTERRUPTED__';

export function createChatTextStreamResponse(
  result: ChatStreamResult,
  abortSignal?: AbortSignal,
): Response {
  const reader = result.textStream.getReader();
  let sentAnyChunk = false;

  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (abortSignal?.aborted) {
        await reader.cancel();
        controller.close();
        return;
      }

      try {
        const { done, value } = await reader.read();

        if (done) {
          controller.close();
          return;
        }

        if (!value) {
          return;
        }

        sentAnyChunk = true;
        controller.enqueue(encoder.encode(value));
      } catch (error) {
        if (abortSignal?.aborted || isAbortError(error)) {
          controller.close();
          return;
        }

        if (!sentAnyChunk) {
          controller.enqueue(encoder.encode(CHAT_STREAM_FALLBACK_MESSAGE));
        } else {
          controller.enqueue(encoder.encode(CHAT_STREAM_INTERRUPTED_MARKER));
        }

        controller.close();
      }
    },
    async cancel(reason) {
      await reader.cancel(reason);
    },
  });

  return new Response(stream, {
    headers: CHAT_STREAM_HEADERS,
  });
}