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

export const chatRequestPayloadSchema = z
  .object({
    form_data: intakeAnswersSchema,
    messages: z.array(chatRequestMessageSchema).min(1, {
      message: 'A conversa precisa de ao menos uma mensagem.',
    }),
  })
  .refine(({ messages }) => messages.at(-1)?.role === 'user', {
    message: 'A última mensagem precisa ser do usuário.',
    path: ['messages'],
  });

// ---------------------------------------------------------------------------
// Payload de criação de sessão (POST /api/sessions)
// ---------------------------------------------------------------------------

export const createSessionPayloadSchema = z.object({
  form_data: intakeAnswersSchema,
  chat_history: z.array(persistedChatMessageSchema).min(1, {
    message: 'O histórico de chat precisa de pelo menos uma mensagem.',
  }),
});
