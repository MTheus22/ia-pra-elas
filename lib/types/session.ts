import type { IntakeAnswers } from './intake';
import type { ChatMessage } from './message';

/** Sessão persistida na tabela `sessions`. */
export interface Session {
  id: string;
  created_at: string;
  form_data: IntakeAnswers;
  chat_history: ChatMessage[];
  is_reviewed: boolean;
}

/** Payload para criação de sessão via POST /api/sessions. */
export interface CreateSessionPayload {
  form_data: IntakeAnswers;
  chat_history: ChatMessage[];
}

/** Resposta de criação de sessão. */
export interface CreateSessionResult {
  id: string;
}
