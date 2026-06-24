export interface PredictionData {
  current_price: number;
  predicted_price: number;
  change: number;
  change_percent: number;
  direction: "UP" | "DOWN";
  signal: "BUY" | "SELL" | "HOLD";
  confidence: number;
  model: string;
  r2_score: number;
  mae: number;
  rmse: number;
}

export interface ChartData {
  dates: string[];
  open: number[];
  high: number[];
  low: number[];
  prices: number[];
  volume: number[];
}

export interface IndicatorData {
  RSI: number;
  MACD: number;
  Signal: number;
  Histogram: number;
  EMA20: number;
  EMA50: number;
  EMA200: number;
}

export interface MarketFactorItem {
  value: number;
  status?: string;
  change_pct?: number;
}

export interface MarketFactors {
  RSI: MarketFactorItem & { status: string };
  ATR: MarketFactorItem;
  Momentum: MarketFactorItem;
  Volume: MarketFactorItem & { change_pct: number };
}

export interface DashboardState {
  prediction: PredictionData | null;
  chartData: ChartData | null;
  indicators: IndicatorData | null;
  marketFactors: MarketFactors | null;
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}
