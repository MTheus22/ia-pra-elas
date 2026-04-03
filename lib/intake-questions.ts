export interface IntakeQuestion {
  id: string;
  text: string;
  options: string[];
}

export const intakeQuestions: IntakeQuestion[] = [
  {
    id: 'q1',
    text: 'Como você descreveria o clima emocional do seu dia a dia em casa?',
    options: [
      'Geralmente tranquilo',
      'Varia bastante',
      'Geralmente tenso',
      'Prefiro não responder',
    ],
  },
  {
    id: 'q2',
    text: 'Você sente que pode expressar o que pensa e sente com liberdade?',
    options: [
      'Sim, na maioria das vezes',
      'Depende da situação',
      'Raramente',
      'Prefiro não responder',
    ],
  },
  {
    id: 'q3',
    text: 'Já aconteceu de alguém próximo tentar influenciar suas decisões, amizades ou rotina?',
    options: [
      'Nunca',
      'Algumas vezes',
      'Com frequência',
      'Prefiro não responder',
    ],
  },
  {
    id: 'q4',
    text: 'Você se sente segura e respeitada nos seus relacionamentos mais próximos?',
    options: ['Sim', 'Nem sempre', 'Não', 'Prefiro não responder'],
  },
  {
    id: 'q5',
    text: 'Você tem alguém de confiança com quem pode conversar quando precisa de apoio?',
    options: ['Sim', 'Não tenho certeza', 'Não', 'Prefiro não responder'],
  },
];
