export interface Testimonial {
  id: string;
  name: string;
  username: string;
  profitPips: number;
  profitPercent: number;
  strategy: 'BRG Scalping' | 'OTE Precision' | 'Daily Signal' | 'Gold Hunter';
  pair: string;
  review: string;
  date: string;
  avatarUrl: string;
}

export interface TradingSetup {
  id: string;
  pair: string;
  type: 'BUY LIMIT' | 'SELL LIMIT' | 'BUY' | 'SELL';
  entryPrice: string;
  targetPrice: string;
  stopLoss: string;
  pips: number;
  status: 'TP HIT' | 'RUNNING' | 'PENDING' | 'CLOSED';
  strategy: string;
  chartUrl: string;
  timestamp: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Step {
  number: number;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  actionLabel?: string;
  actionUrl?: string;
}
