/**
 * Respostas do formulário de intake, indexadas pelo identificador da pergunta.
 *
 * Exemplo: { "q1": "Sim", "q2": "Às vezes", "q3": "Nunca" }
 *
 * O formato é intencionalmente flexível para acomodar Likert, Sim/Não e
 * escalas futuras sem rigidez prematura no contrato.
 */
export type IntakeAnswers = Record<string, string>;
