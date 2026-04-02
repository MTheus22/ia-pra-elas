import type { ChatMessage } from '@/lib/types';

export interface ChatStreamResult {
  toTextStreamResponse(init?: ResponseInit): Response;
}

export interface StreamChatParams {
  systemPrompt: string;
  messages: ChatMessage[];
  abortSignal?: AbortSignal;
}

export interface ChatProvider {
  streamChat(params: StreamChatParams): Promise<ChatStreamResult>;
}