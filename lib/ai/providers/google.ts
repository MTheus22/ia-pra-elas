import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { streamText, type ModelMessage } from 'ai';

import { AIProviderError } from '@/lib/ai/errors';
import type { ChatProvider, ChatStreamResult, StreamChatParams } from '@/lib/ai/provider';

interface GoogleChatProviderOptions {
  apiKey: string;
  model: string;
}

function toModelMessages(messages: StreamChatParams['messages']): ModelMessage[] {
  return messages.map((message) => ({
    role: message.role,
    content: message.content,
  }));
}

export class GoogleChatProvider implements ChatProvider {
  private readonly provider;

  constructor(private readonly options: GoogleChatProviderOptions) {
    this.provider = createGoogleGenerativeAI({ apiKey: options.apiKey });
  }

  async streamChat({
    systemPrompt,
    messages,
    abortSignal,
  }: StreamChatParams): Promise<ChatStreamResult> {
    try {
      const result = streamText({
        model: this.provider(this.options.model),
        system: systemPrompt,
        messages: toModelMessages(messages),
        abortSignal,
        onError() {
          // Mid-stream errors are sanitized by the route-level stream wrapper.
        },
      });

      return {
        textStream: result.textStream,
      };
    } catch {
      throw new AIProviderError();
    }
  }
}