import { z } from 'zod';

// ---------------------------------------------------------------------------
// Intake
// ---------------------------------------------------------------------------

/** Respostas do intake: chaves são IDs das perguntas, valores são strings. */
export const intakeAnswersSchema = z
  .record(z.string().min(1), z.string().trim().min(1))
  .refine((obj) => Object.keys(obj).length > 0, {
    message: 'O formulário precisa de pelo menos uma resposta.',
  });

// ---------------------------------------------------------------------------
// Mensagem de chat
// ---------------------------------------------------------------------------

export const messageRoleSchema = z.enum(['user', 'assistant', 'system']);

export const chatMessageSchema = z.object({
  role: messageRoleSchema,
  content: z.string().trim().min(1),
});

export const chatRequestMessageSchema = chatMessageSchema.refine(
  (message) => message.role !== 'system',
  {
    message: 'Mensagens de sistema são geradas apenas no servidor.',
  },
);

export const persistedChatMessageSchema = chatMessageSchema.refine(
  (message) => message.role !== 'system',
  {
    message: 'O histórico salvo não pode conter mensagens de sistema.',
  },
);

function addAlternatingMessageIssues(
  messages: z.infer<typeof chatMessageSchema>[],
  ctx: z.RefinementCtx,
) {
  for (let index = 1; index < messages.length; index += 1) {
    if (messages[index]?.role === messages[index - 1]?.role) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'A conversa precisa alternar entre usuária e assistente.',
        path: [index, 'role'],
      });
    }
  }
}

export const chatRequestPayloadSchema = z
  .object({
    form_data: intakeAnswersSchema,
    messages: z.array(chatRequestMessageSchema).min(1, {
      message: 'A conversa precisa de ao menos uma mensagem.',
    }),
  })
  .superRefine(({ messages }, ctx) => {
    if (messages[0]?.role !== 'user') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'A conversa pública precisa começar com uma mensagem da usuária.',
        path: ['messages', 0, 'role'],
      });
    }

    addAlternatingMessageIssues(messages, ctx);

    if (messages.at(-1)?.role !== 'user') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'A última mensagem precisa ser da usuária.',
        path: ['messages'],
      });
    }
  });

// ---------------------------------------------------------------------------
// Payload de criação de sessão (POST /api/sessions)
// ---------------------------------------------------------------------------

export const createSessionPayloadSchema = z.object({
  form_data: intakeAnswersSchema,
  chat_history: z.array(persistedChatMessageSchema).min(1, {
    message: 'O histórico de chat precisa de pelo menos uma mensagem.',
  }),
}).superRefine(({ chat_history }, ctx) => {
  addAlternatingMessageIssues(chat_history, ctx);

  if (!chat_history.some((message) => message.role === 'user')) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message:
        'O histórico salvo precisa refletir ao menos uma fala real da usuária.',
      path: ['chat_history'],
    });
  }

  if (!chat_history.some((message) => message.role === 'assistant')) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message:
        'O histórico salvo precisa refletir uma troca real com a assistente.',
      path: ['chat_history'],
    });
  }
});
