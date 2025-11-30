import { Plan } from './types';

export const PLANS: Plan[] = [
  {
    id: '16-8',
    name: '16:8 Lean Gains',
    fastHours: 16,
    eatHours: 8,
    description: 'O método mais popular. Jejum por 16h, janela de alimentação de 8h.'
  },
  {
    id: '18-6',
    name: '18:6 Avançado',
    fastHours: 18,
    eatHours: 6,
    description: 'Para quem já está acostumado, intensifica a queima de gordura.'
  },
  {
    id: '20-4',
    name: '20:4 Guerreiro',
    fastHours: 20,
    eatHours: 4,
    description: 'Jejum prolongado, ideal para detox e alta performance.'
  },
  {
    id: '14-10',
    name: '14:10 Iniciante',
    fastHours: 14,
    eatHours: 10,
    description: 'Ótimo ponto de partida para se adaptar ao jejum.'
  },
  {
    id: '23-1',
    name: 'OMAD (23:1)',
    fastHours: 23,
    eatHours: 1,
    description: 'Uma Refeição Ao Dia. O nível mais intenso.'
  }
];

export const DEFAULT_PLAN_ID = '16-8';
