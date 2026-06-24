import axios from "axios";
import type {
  PredictionData,
  ChartData,
  IndicatorData,
  MarketFactors,
} from "../types";

const BASE_URL = "http://82.180.147.76:5173/";

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Mock fallbacks so the dashboard works without a running backend
const mockPrediction: PredictionData = {
  current_price: 3162.07,
  predicted_price: 3180.54,
  change: 18.47,
  change_percent: 0.58,
  direction: "UP",
  signal: "BUY",
  confidence: 82.5,
  model: "LSTM",
  r2_score: 0.82,
  mae: 12.4,
  rmse: 18.6,
};

const generateMockChartData = (): ChartData => {
  const dates: string[] = [];
  const prices: number[] = [];
  const open: number[] = [];
  const high: number[] = [];
  const low: number[] = [];
  const volume: number[] = [];

  let price = 3050;
  const now = new Date();

  for (let i = 89; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    dates.push(d.toISOString().split("T")[0]);

    const change = (Math.random() - 0.48) * 20;
    price = Math.max(2900, Math.min(3300, price + change));

    const o = price + (Math.random() - 0.5) * 10;
    const h = Math.max(o, price) + Math.random() * 8;
    const l = Math.min(o, price) - Math.random() * 8;

    open.push(parseFloat(o.toFixed(2)));
    high.push(parseFloat(h.toFixed(2)));
    low.push(parseFloat(l.toFixed(2)));
    prices.push(parseFloat(price.toFixed(2)));
    volume.push(Math.floor(1000 + Math.random() * 2000));
  }

  return { dates, open, high, low, prices, volume };
};

const mockChartData = generateMockChartData();

const mockIndicators: IndicatorData = {
  RSI: 61.23,
  MACD: 0.4231,
  Signal: 0.3814,
  Histogram: 0.0417,
  EMA20: 3158.22,
  EMA50: 3149.11,
  EMA200: 3082.64,
};

const mockMarketFactors: MarketFactors = {
  RSI: { value: 61.23, status: "Neutral" },
  ATR: { value: 4.22 },
  Momentum: { value: 8.43 },
  Volume: { value: 1589, change_pct: 12.5 },
};

async function fetchWithFallback<T>(endpoint: string, fallback: T): Promise<T> {
  try {
    const { data } = await client.get<T>(endpoint);
    return data;
  } catch {
    return fallback;
  }
}

export const api = {
  getPrediction: () =>
    fetchWithFallback<PredictionData>("/api/prediction", mockPrediction),

  getChartData: () =>
    fetchWithFallback<ChartData>("/api/chart-data", mockChartData),

  getIndicators: () =>
    fetchWithFallback<IndicatorData>("/api/indicators", mockIndicators),

  getMarketFactors: () =>
    fetchWithFallback<MarketFactors>("/api/market-factors", mockMarketFactors),
};
