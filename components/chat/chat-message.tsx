import { cn } from '@/lib/utils';
import type { ChatMessage as ChatMessageType } from '@/lib/types';

interface ChatMessageProps {
  message: ChatMessageType;
  interrupted?: boolean;
}

export function ChatMessage({ message, interrupted = false }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const label = isUser ? 'Sua mensagem' : 'Mensagem da assistente';

  return (
    <div
      className={cn(
        'flex w-full',
        isUser ? 'justify-end' : 'justify-start',
      )}
      aria-label={label}
    >
      <div
        className={cn(
          'flex max-w-[85%] flex-col gap-2',
          isUser ? 'items-end' : 'items-start',
        )}
      >
        <div
          className={cn(
            'rounded-2xl px-4 py-3 text-sm leading-relaxed',
            isUser
              ? 'rounded-br-md bg-primary/15 text-foreground'
              : 'rounded-bl-md bg-muted text-foreground',
          )}
        >
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>

        {!isUser && interrupted && (
          <div
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/80 px-2.5 py-1 text-[11px] text-muted-foreground"
            role="status"
            aria-label="Resposta interrompida"
          >
            <span className="size-1.5 rounded-full bg-amber-500/70" aria-hidden="true" />
            <span>Resposta interrompida</span>
          </div>
        )}
      </div>
    </div>
  );
}
