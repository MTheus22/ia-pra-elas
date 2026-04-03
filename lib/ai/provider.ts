import type { ChatMessage } from '@/lib/types';

export interface ChatStreamResult {
  textStream: ReadableStream<string>;
}

export interface StreamChatParams {
  systemPrompt: string;
  messages: ChatMessage[];
  abortSignal?: AbortSignal;
}

export interface ChatProvider {
  streamChat(params: StreamChatParams): Promise<ChatStreamResult>;
}