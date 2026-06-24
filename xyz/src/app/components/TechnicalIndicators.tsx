import type { IndicatorData } from "../../types";
import { SkeletonCard } from "./SkeletonCard";

interface TechnicalIndicatorsProps {
  data: IndicatorData | null;
  loading: boolean;
}

function getRSIStatus(rsi: number): { label: string; color: string } {
  if (rsi >= 70) return { label: "OVERBOUGHT", color: "#e74c3c" };
  if (rsi <= 30) return { label: "OVERSOLD", color: "#3498db" };
  return { label: "NEUTRAL", color: "#d4af37" };
}

function getMACDStatus(hist: number): { label: string; color: string } {
  if (hist > 0) return { label: "BULLISH", color: "#27ae60" };
  if (hist < 0) return { label: "BEARISH", color: "#e74c3c" };
  return { label: "NEUTRAL", color: "#d4af37" };
}

function IndicatorCard({
  title,
  value,
  sub,
  statusLabel,
  statusColor,
  bar,
  barColor,
  barMax,
}: {
  title: string;
  value: string;
  sub?: string;
  statusLabel?: string;
  statusColor?: string;
  bar?: number;
  barColor?: string;
  barMax?: number;
}) {
  return (
    <div
      className="rounded p-4 space-y-3"
      style={{ background: "#111113", border: "1px solid rgba(212,175,55,0.18)" }}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em" }}>
          {title}
        </span>
        {statusLabel && (
          <span
            className="text-xs px-2 py-0.5 rounded"
            style={{
              color: statusColor,
              background: `${statusColor}1a`,
              border: `1px solid ${statusColor}33`,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {statusLabel}
          </span>
        )}
      </div>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "1.4rem", fontWeight: 700, color: "#e8e6e0" }}>
        {value}
      </div>
      {sub && (
        <p className="text-xs" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace" }}>{sub}</p>
      )}
      {bar !== undefined && barMax !== undefined && (
        <div>
          <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.min(100, (Math.abs(bar) / barMax) * 100)}%`,
                background: barColor ?? "#d4af37",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function TechnicalIndicators({ data, loading }: TechnicalIndicatorsProps) {
  if (loading || !data) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  const rsiStatus = getRSIStatus(data.RSI);
  const macdStatus = getMACDStatus(data.Histogram);

  return (
    <div>
      <h2 className="text-xs font-semibold mb-3" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em" }}>
        TECHNICAL INDICATORS
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <IndicatorCard
          title="RSI (14)"
          value={data.RSI.toFixed(2)}
          statusLabel={rsiStatus.label}
          statusColor={rsiStatus.color}
          bar={data.RSI}
          barColor={rsiStatus.color}
          barMax={100}
        />
        <IndicatorCard
          title="MACD"
          value={data.MACD.toFixed(4)}
          sub={`Signal: ${data.Signal.toFixed(4)}`}
          statusLabel={macdStatus.label}
          statusColor={macdStatus.color}
          bar={Math.abs(data.Histogram)}
          barColor={macdStatus.color}
          barMax={0.1}
        />
        <IndicatorCard
          title="EMA 20"
          value={`$${data.EMA20.toFixed(2)}`}
          sub="Short-term trend"
        />
        <IndicatorCard
          title="EMA 50"
          value={`$${data.EMA50.toFixed(2)}`}
          sub="Mid-term trend"
        />
        <IndicatorCard
          title="EMA 200"
          value={`$${data.EMA200.toFixed(2)}`}
          sub="Long-term trend"
        />
      </div>
    </div>
  );
}
