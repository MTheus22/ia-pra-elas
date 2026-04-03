import { describe, expect, it } from 'vitest';

import {
  CHAT_STREAM_INTERRUPTED_MARKER,
  CHAT_STREAM_FALLBACK_MESSAGE,
  CHAT_STREAM_HEADERS,
  createChatTextStreamResponse,
} from '@/lib/ai/stream-response';

describe('createChatTextStreamResponse', () => {
  it('streams plain text chunks with the expected headers', async () => {
    const response = createChatTextStreamResponse({
      textStream: new ReadableStream<string>({
        start(controller) {
          controller.enqueue('Oi');
          controller.enqueue(' por aqui');
          controller.close();
        },
      }),
    });

    expect(response.headers.get('Cache-Control')).toBe(
      CHAT_STREAM_HEADERS['Cache-Control'],
    );
    expect(response.headers.get('Content-Type')).toBe(
      CHAT_STREAM_HEADERS['Content-Type'],
    );
    await expect(response.text()).resolves.toBe('Oi por aqui');
  });

  it('returns a calm fallback message when the stream fails before the first chunk', async () => {
    const response = createChatTextStreamResponse({
      textStream: new ReadableStream<string>({
        pull() {
          throw new Error('provider exploded');
        },
      }),
    });

    await expect(response.text()).resolves.toBe(CHAT_STREAM_FALLBACK_MESSAGE);
  });

  it('preserves already streamed content when the stream fails after starting', async () => {
    let didSendFirstChunk = false;

    const response = createChatTextStreamResponse({
      textStream: new ReadableStream<string>({
        pull(controller) {
          if (!didSendFirstChunk) {
            didSendFirstChunk = true;
            controller.enqueue('Trecho inicial.');
            return;
          }

          throw new Error('stream interrupted');
        },
      }),
    });

    await expect(response.text()).resolves.toBe(
      `Trecho inicial.${CHAT_STREAM_INTERRUPTED_MARKER}`,
    );
  });
});