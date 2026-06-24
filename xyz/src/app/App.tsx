import { useGoldData } from "../hooks/useGoldData";
import { Header } from "./components/Header";
import { HeroPrediction } from "./components/HeroPrediction";
import { PriceChart } from "./components/PriceChart";
import { TechnicalIndicators } from "./components/TechnicalIndicators";
import { MarketFactors } from "./components/MarketFactors";
import { AIAnalysis } from "./components/AIAnalysis";
import { Footer } from "./components/Footer";
import { AlertTriangle } from "lucide-react";

export default function App() {
  const {
    prediction,
    chartData,
    indicators,
    marketFactors,
    loading,
    error,
    lastUpdated,
    refresh,
  } = useGoldData();

  return (
    <div
      className="min-h-screen"
      style={{
        background: "#0a0a0b",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <Header lastUpdated={lastUpdated} loading={loading} onRefresh={refresh} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Error banner */}
        {error && (
          <div
            className="flex items-center gap-3 rounded p-3"
            style={{ background: "rgba(231,76,60,0.08)", border: "1px solid rgba(231,76,60,0.2)" }}
          >
            <AlertTriangle size={14} style={{ color: "#e74c3c", flexShrink: 0 }} />
            <p className="text-xs" style={{ color: "#e74c3c", fontFamily: "'JetBrains Mono', monospace" }}>
              Backend unreachable — showing demo data. Error: {error}
            </p>
          </div>
        )}

        {/* Hero Prediction */}
        <HeroPrediction data={prediction} loading={loading} />

        {/* Price Chart */}
        <PriceChart
          data={chartData}
          currentPrice={prediction?.current_price}
          loading={loading}
        />

        {/* Two-column lower sections */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          <div className="xl:col-span-3 space-y-6">
            <TechnicalIndicators data={indicators} loading={loading} />
            <MarketFactors data={marketFactors} loading={loading} />
          </div>
          <div className="xl:col-span-2">
            <AIAnalysis
              prediction={prediction}
              indicators={indicators}
              marketFactors={marketFactors}
              loading={loading}
            />
          </div>
        </div>
      </main>

      <Footer
        lastUpdated={lastUpdated}
        model={prediction?.model ?? "LSTM"}
      />
    </div>
  );
}
