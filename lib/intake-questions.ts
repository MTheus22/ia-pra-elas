export interface IntakeQuestion {
  id: string;
  text: string;
  options: string[];
}

export const intakeQuestions: IntakeQuestion[] = [
  {
    id: 'q1',
    text: 'Hoje, como você descreveria o relacionamento ou a situação que está vivendo com essa pessoa?',
    options: [
      'Me sinto acolhida e respeitada na maior parte do tempo',
      'Temos conflitos ou instabilidade com frequência',
      'Sinto controle, pressão ou desrespeito nesse relacionamento',
      'Prefiro não responder',
    ],
  },
  {
    id: 'q2',
    text: 'Quando vocês discordam ou algo incomoda, como essa pessoa costuma reagir com você?',
    options: [
      'Conseguimos conversar sem agressividade',
      'Às vezes há silêncio, tensão ou afastamento',
      'Há gritos, humilhações, intimidação ou medo',
      'Prefiro não responder',
    ],
  },
  {
    id: 'q3',
    text: 'Você sente que essa pessoa tenta controlar sua rotina, amizades, celular ou decisões?',
    options: [
      'Não',
      'Às vezes',
      'Com frequência',
      'Prefiro não responder',
    ],
  },
  {
    id: 'q4',
    text: 'Como você se sente emocionalmente quando pensa nesse relacionamento hoje?',
    options: [
      'Segura e tranquila',
      'Confusa, cansada ou sobrecarregada',
      'Em alerta, com medo ou muito tensa',
      'Prefiro não responder',
    ],
  },
  {
    id: 'q5',
    text: 'Se precisasse de apoio por causa desse relacionamento, você teria com quem contar?',
    options: [
      'Sim, tenho uma rede de apoio',
      'Talvez, mas com dificuldade',
      'Não tenho com quem contar',
      'Prefiro não responder',
    ],
  },
];
