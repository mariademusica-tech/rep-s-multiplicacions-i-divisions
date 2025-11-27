import { MarketProblem } from './types';

export const MARKET_PROBLEMS: MarketProblem[] = [
  {
    id: 1,
    text: "La Maria ha portat 12 caixes de pomes al mercat. Si cada caixa pesa 15 kg, quants quilos de pomes porta en total?",
    imageEmoji: "🍎",
    options: [150, 180, 165, 200],
    correctAnswer: 180,
    explanation: "Multipliquem 12 x 15. Pots fer 10 x 15 = 150 i 2 x 15 = 30. Total: 180.",
    unit: "kg"
  },
  {
    id: 2,
    text: "En Joan ven ous ecològics a 4€ la dotzena. Si avui ha guanyat 120€, quantes dotzenes ha venut?",
    imageEmoji: "🥚",
    options: [25, 35, 30, 40],
    correctAnswer: 30,
    explanation: "Dividim 120 entre 4. 12 entre 4 són 3, així que 120 entre 4 són 30.",
    unit: "dotzenes"
  },
  {
    id: 3,
    text: "Una cooperativa vol repartir 450 litres d'oli en garrafes de 5 litres. Quantes garrafes necessitaran?",
    imageEmoji: "🫒",
    options: [80, 85, 90, 95],
    correctAnswer: 90,
    explanation: "Dividim 450 entre 5. Sabem que 45 entre 5 és 9, per tant, 450 entre 5 és 90.",
    unit: "garrafes"
  },
  {
    id: 4,
    text: "El preu de la farina és de 0,80€ el quilo. Quant costaran 25 quilos per fer pa?",
    imageEmoji: "🥖",
    options: [20, 25, 18, 22],
    correctAnswer: 20,
    explanation: "Multipliquem 25 x 0,80. És el mateix que fer 25 x 8 i dividir per 10. 200 / 10 = 20.",
    unit: "€"
  },
  {
    id: 5,
    text: "Tenim un hort rectangular de 12 metres d'ample i una àrea total de 144 m². Quant mesura de llarg?",
    imageEmoji: "🚜",
    options: [10, 11, 12, 14],
    correctAnswer: 12,
    explanation: "Si l'àrea és 144 i un costat és 12, busquem un nombre que multiplicat per 12 doni 144. És 12.",
    unit: "m"
  }
];

export const APP_COLORS = {
  primary: 'bg-emerald-600',
  secondary: 'bg-amber-500',
  accent: 'bg-sky-500',
  board: 'bg-slate-700',
  text: 'text-slate-800'
};