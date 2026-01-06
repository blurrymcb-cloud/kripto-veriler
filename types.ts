
export enum TradeType {
  LONG = 'LONG',
  SHORT = 'SHORT'
}

export interface Trade {
  id: string;
  date: string;
  timestamp: number;
  symbol: string;
  type: TradeType;
  entryPrice: number;
  exitPrice: number;
  amount: number;
  fee: number;
  pnl: number;
  note: string;
  imageUrl?: string;
  profitPercent?: number;
  profitUsd?: number;
}

export interface DailySummary {
  date: string;
  totalPnl: number;
  tradesCount: number;
  balanceAtEnd: number;
  targetBalance: number;
  isTargetMet: boolean;
}

export interface AppSettings {
  startingBalance: number;
  dailyTargetPercent: number;
  usdRate: number;
}
