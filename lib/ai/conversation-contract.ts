import type { ChatMessage } from '@/lib/types';

export const CHAT_BOOTSTRAP_MESSAGE =
  'Quero falar sobre o que estou vivendo no meu relacionamento.';

export function isBootstrapMessage(message?: ChatMessage | null): boolean {
  return (
    message?.role === 'user' && message.content === CHAT_BOOTSTRAP_MESSAGE
  );
}

export function stripBootstrapMessage(messages: ChatMessage[]): ChatMessage[] {
  return isBootstrapMessage(messages[0]) ? messages.slice(1) : messages;
}

export function toVisibleChatMessages(messages: ChatMessage[]): ChatMessage[] {
  return stripBootstrapMessage(messages);
}

export function toPersistedChatHistory(messages: ChatMessage[]): ChatMessage[] {
  const visibleMessages = stripBootstrapMessage(messages);
  const hasRealUserMessage = visibleMessages.some(
    (message) => message.role === 'user',
  );

  return hasRealUserMessage ? visibleMessages : [];
}