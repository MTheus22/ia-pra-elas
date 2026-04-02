export interface IntakeQuestion {
  id: string;
  text: string;
  options: string[];
}

export const intakeQuestions: IntakeQuestion[] = [
  {
    id: 'q1',
    text: 'Você se sente segura no seu relacionamento atual?',
    options: ['Sim', 'Às vezes', 'Não', 'Prefiro não responder'],
  },
  {
    id: 'q2',
    text: 'Você sente que pode expressar suas opiniões livremente em casa?',
    options: ['Sim', 'Às vezes', 'Não', 'Prefiro não responder'],
  },
  {
    id: 'q3',
    text: 'Alguém próximo já tentou controlar com quem você fala ou onde vai?',
    options: ['Nunca', 'Raramente', 'Frequentemente', 'Prefiro não responder'],
  },
  {
    id: 'q4',
    text: 'Você já sentiu medo de alguém com quem convive?',
    options: ['Nunca', 'Às vezes', 'Frequentemente', 'Prefiro não responder'],
  },
  {
    id: 'q5',
    text: 'Você tem alguém de confiança com quem pode conversar sobre o que sente?',
    options: ['Sim', 'Não tenho certeza', 'Não', 'Prefiro não responder'],
  },
];
