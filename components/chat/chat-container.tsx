'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import { ChatMessage } from '@/components/chat/chat-message';
import { ChatInput } from '@/components/chat/chat-input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import {
  CHAT_BOOTSTRAP_MESSAGE,
  toPersistedChatHistory,
  toVisibleChatMessages,
} from '@/lib/ai/conversation-contract';
import { CHAT_STREAM_INTERRUPTED_MARKER } from '@/lib/ai/stream-response';
import type { IntakeAnswers, ChatMessage as ChatMessageType } from '@/lib/types';

interface ChatContainerProps {
  formData: IntakeAnswers;
  onSessionEnd: (messages: ChatMessageType[]) => void;
}

function parseAssistantStream(rawContent: string) {
  const interrupted = rawContent.includes(CHAT_STREAM_INTERRUPTED_MARKER);

  return {
    interrupted,
    content: rawContent.replaceAll(CHAT_STREAM_INTERRUPTED_MARKER, ''),
  };
}

function getRetryContext(messages: ChatMessageType[]) {
  const lastMessage = messages.at(-1);
  const previousMessage = messages.at(-2);

  if (lastMessage?.role !== 'assistant' || previousMessage?.role !== 'user') {
    return null;
  }

  return {
    retryUserMessage: previousMessage,
    retryMessages: messages.slice(0, -1),
  };
}

export function ChatContainer({ formData, onSessionEnd }: ChatContainerProps) {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [streamingContent, setStreamingContent] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLastAssistantInterrupted, setIsLastAssistantInterrupted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const didGreet = useRef(false);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingContent, scrollToBottom]);

  // Auto-send a greeting on mount so the assistant starts the conversation
  useEffect(() => {
    if (didGreet.current) return;
    didGreet.current = true;

    const greeting: ChatMessageType = {
      role: 'user',
      content: CHAT_BOOTSTRAP_MESSAGE,
    };
    doSend(greeting, [greeting]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function doSend(
    _userMessage: ChatMessageType,
    updatedMessages: ChatMessageType[],
  ) {
    setMessages(updatedMessages);
    setError(null);
    setIsStreaming(true);
    setStreamingContent('');
    setIsLastAssistantInterrupted(false);

    abortRef.current = new AbortController();

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_data: formData,
          messages: updatedMessages,
        }),
        signal: abortRef.current.signal,
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(
          data?.error ?? 'Não foi possível enviar a mensagem.',
        );
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error('Resposta sem conteúdo.');

      const decoder = new TextDecoder();
      let rawAssistantContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        rawAssistantContent += decoder.decode(value, { stream: true });
        setStreamingContent(parseAssistantStream(rawAssistantContent).content);
      }

      rawAssistantContent += decoder.decode();
      const assistantStream = parseAssistantStream(rawAssistantContent);

      if (!assistantStream.content.trim()) {
        throw new Error('Resposta vazia.');
      }

      const assistantMessage: ChatMessageType = {
        role: 'assistant',
        content: assistantStream.content,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLastAssistantInterrupted(assistantStream.interrupted);
      setStreamingContent('');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setError(
        err instanceof Error
          ? err.message
          : 'Algo deu errado. Tente novamente.',
      );
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  }

  function sendMessage(content: string) {
    const userMessage: ChatMessageType = { role: 'user', content };
    const updatedMessages = [...messages, userMessage];
    doSend(userMessage, updatedMessages);
  }

  function retryInterruptedResponse() {
    const retryContext = getRetryContext(messages);

    if (!retryContext || isStreaming) {
      return;
    }

    doSend(retryContext.retryUserMessage, retryContext.retryMessages);
  }

  function handleDismissError() {
    setError(null);
  }

  function getPersistableMessages() {
    return toPersistedChatHistory(messages);
  }

  function handleEndSession() {
    abortRef.current?.abort();
    onSessionEnd(getPersistableMessages());
  }

  // Hide the initial auto-greeting from the visible messages
  const visibleMessages: (ChatMessageType & { streaming?: boolean })[] = [
    ...toVisibleChatMessages(messages),
    ...(streamingContent
      ? [{ role: 'assistant' as const, content: streamingContent, streaming: true }]
      : []),
  ];

  const showEmptyHint = visibleMessages.length === 0 && !isStreaming;

  return (
    <div className="flex h-full flex-col" role="region" aria-label="Conversa">
      <div className="flex items-center justify-between border-b border-border/50 px-4 py-3">
        <p className="text-sm text-muted-foreground">
          Conversa em andamento
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleEndSession}
          disabled={isStreaming}
        >
          Encerrar conversa
        </Button>
      </div>

      <ScrollArea className="flex-1 px-4" ref={scrollRef}>
        <div className="flex flex-col gap-4 py-4" aria-live="polite" aria-relevant="additions">
          {showEmptyHint && (
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <p className="text-sm text-muted-foreground">
                Suas respostas ajudaram a preparar esta conversa.
              </p>
              <p className="text-xs text-muted-foreground/70">
                A assistente vai iniciar em instantes.
              </p>
            </div>
          )}

          {visibleMessages.map((msg, i) => (
            <ChatMessage
              key={i}
              message={msg}
              interrupted={
                isLastAssistantInterrupted
                && i === visibleMessages.length - 1
                && msg.role === 'assistant'
              }
              onRetryInterrupted={
                isLastAssistantInterrupted
                && i === visibleMessages.length - 1
                && msg.role === 'assistant'
                  ? retryInterruptedResponse
                  : undefined
              }
              retryDisabled={isStreaming}
            />
          ))}

          {isStreaming && !streamingContent && (
            <div className="flex justify-start" aria-label="Assistente escrevendo…" role="status">
              <div className="flex flex-col gap-2 rounded-2xl rounded-bl-md bg-muted px-4 py-3">
                <Skeleton className="h-3 w-48" />
                <Skeleton className="h-3 w-32" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {error && (
        <div className="flex items-center justify-between border-t border-destructive/30 bg-destructive/5 px-4 py-2" role="alert">
          <p className="text-sm text-destructive">
            Não foi possível enviar a mensagem. Verifique sua conexão e tente novamente.
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDismissError}
            className="text-destructive hover:text-destructive"
          >
            Fechar
          </Button>
        </div>
      )}

      <ChatInput onSend={sendMessage} disabled={isStreaming} />
    </div>
  );
}
