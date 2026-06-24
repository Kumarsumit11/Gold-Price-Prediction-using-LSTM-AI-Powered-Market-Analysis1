import { useState, useEffect, useCallback } from "react";
import { api } from "../services/api";
import type { DashboardState } from "../types";

const REFRESH_INTERVAL = 30_000;

export function useGoldData(): DashboardState & { refresh: () => void } {
  const [state, setState] = useState<DashboardState>({
    prediction: null,
    chartData: null,
    indicators: null,
    marketFactors: null,
    loading: true,
    error: null,
    lastUpdated: null,
  });

  const fetchAll = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const [prediction, chartData, indicators, marketFactors] =
        await Promise.all([
          api.getPrediction(),
          api.getChartData(),
          api.getIndicators(),
          api.getMarketFactors(),
        ]);
      setState({
        prediction,
        chartData,
        indicators,
        marketFactors,
        loading: false,
        error: null,
        lastUpdated: new Date(),
      });
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : "Failed to fetch data",
      }));
    }
  }, []);

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchAll]);

  return { ...state, refresh: fetchAll };
}
