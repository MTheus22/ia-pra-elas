import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { ChatMessage as ChatMessageType } from '@/lib/types';

interface ChatMessageProps {
  message: ChatMessageType;
  interrupted?: boolean;
  onRetryInterrupted?: () => void;
  retryDisabled?: boolean;
}

export function ChatMessage({
  message,
  interrupted = false,
  onRetryInterrupted,
  retryDisabled = false,
}: ChatMessageProps) {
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
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/80 px-2 py-1 text-[11px] text-muted-foreground shadow-[0_1px_0_rgba(255,255,255,0.35)]"
            role="status"
            aria-label="Resposta interrompida"
          >
            <span className="size-1.5 rounded-full bg-amber-500/70" aria-hidden="true" />
            <span>Resposta interrompida</span>
            {onRetryInterrupted && (
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={onRetryInterrupted}
                disabled={retryDisabled}
                className="h-5 rounded-full border border-border/50 bg-background/90 px-2 text-[10px] text-foreground hover:bg-muted"
              >
                Tentar novamente
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
