import type { IntakeAnswers } from './intake';
import type { ChatMessage } from './message';

export interface ChatRequestPayload {
  form_data: IntakeAnswers;
  messages: ChatMessage[];
}

export interface ApiErrorResult {
  error: string;
}