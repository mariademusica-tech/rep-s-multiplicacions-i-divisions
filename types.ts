export enum GameState {
  MENU = 'MENU',
  SPEED_CHALLENGE = 'SPEED_CHALLENGE', // Càlcul ràpid
  MARKET_PROBLEMS = 'MARKET_PROBLEMS', // Problemes ABP
  MYSTERY_GRID = 'MYSTERY_GRID', // Raonament lògic
  RESULTS = 'RESULTS'
}

export enum Difficulty {
  NORMAL = 'NORMAL',
  EXPERT = 'EXPERT'
}

export interface MarketProblem {
  id: number;
  text: string;
  imageEmoji: string;
  options: number[];
  correctAnswer: number;
  explanation: string;
  unit: string;
}

export interface GridCell {
  id: string;
  value: number | null; // null if hidden
  isTarget: boolean; // true if it's a header/target, false if it's a fillable cell
  isUserFilled: boolean;
  row: number;
  col: number;
}