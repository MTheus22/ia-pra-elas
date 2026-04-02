'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import { ChatMessage } from '@/components/chat/chat-message';
import { ChatInput } from '@/components/chat/chat-input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import type { IntakeAnswers, ChatMessage as ChatMessageType } from '@/lib/types';

interface ChatContainerProps {
  formData: IntakeAnswers;
  onSessionEnd: (messages: ChatMessageType[]) => void;
}

export function ChatContainer({ formData, onSessionEnd }: ChatContainerProps) {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [streamingContent, setStreamingContent] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingContent, scrollToBottom]);

  async function sendMessage(content: string) {
    const userMessage: ChatMessageType = { role: 'user', content };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setError(null);
    setIsStreaming(true);
    setStreamingContent('');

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
      let assistantContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        assistantContent += decoder.decode(value, { stream: true });
        setStreamingContent(assistantContent);
      }

      const assistantMessage: ChatMessageType = {
        role: 'assistant',
        content: assistantContent,
      };
      setMessages((prev) => [...prev, assistantMessage]);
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

  function handleEndSession() {
    abortRef.current?.abort();
    onSessionEnd(messages);
  }

  const allMessages: (ChatMessageType & { streaming?: boolean })[] = [
    ...messages,
    ...(streamingContent
      ? [{ role: 'assistant' as const, content: streamingContent, streaming: true }]
      : []),
  ];

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border/50 px-4 py-3">
        <p className="text-sm text-muted-foreground">
          Conversa em andamento
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleEndSession}
          disabled={messages.length === 0}
        >
          Encerrar conversa
        </Button>
      </div>

      <ScrollArea className="flex-1 px-4" ref={scrollRef}>
        <div className="flex flex-col gap-4 py-4">
          {allMessages.length === 0 && !isStreaming && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Escreva uma mensagem para iniciar a conversa. A assistente está
              aqui para ouvir você com acolhimento.
            </p>
          )}

          {allMessages.map((msg, i) => (
            <ChatMessage key={i} message={msg} />
          ))}

          {isStreaming && !streamingContent && (
            <div className="flex justify-start">
              <div className="flex flex-col gap-2 rounded-2xl rounded-bl-md bg-muted px-4 py-3">
                <Skeleton className="h-3 w-48" />
                <Skeleton className="h-3 w-32" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {error && (
        <div className="border-t border-destructive/30 bg-destructive/5 px-4 py-2">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      <ChatInput onSend={sendMessage} disabled={isStreaming} />
    </div>
  );
}
