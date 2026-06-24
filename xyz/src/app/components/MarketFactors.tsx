import { Activity, BarChart2, TrendingUp, Volume2 } from "lucide-react";
import type { MarketFactors as MarketFactorsType } from "../../types";
import { SkeletonCard } from "./SkeletonCard";

interface MarketFactorsProps {
  data: MarketFactorsType | null;
  loading: boolean;
}

function FactorCard({
  icon,
  title,
  value,
  unit,
  sub,
  statusLabel,
  statusColor,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  unit?: string;
  sub?: string;
  statusLabel?: string;
  statusColor?: string;
}) {
  return (
    <div
      className="rounded p-4"
      style={{ background: "#111113", border: "1px solid rgba(212,175,55,0.18)" }}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="flex items-center justify-center w-8 h-8 rounded"
          style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.18)" }}
        >
          {icon}
        </div>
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
      <p className="text-xs mb-1" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em" }}>
        {title}
      </p>
      <div className="flex items-baseline gap-1">
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "1.35rem", fontWeight: 700, color: "#e8e6e0" }}>
          {value}
        </span>
        {unit && (
          <span className="text-xs" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace" }}>{unit}</span>
        )}
      </div>
      {sub && (
        <p className="text-xs mt-1" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace" }}>{sub}</p>
      )}
    </div>
  );
}

function getRSIColor(status: string): string {
  const map: Record<string, string> = {
    Overbought: "#e74c3c",
    Oversold: "#3498db",
    Neutral: "#d4af37",
  };
  return map[status] ?? "#d4af37";
}

export function MarketFactors({ data, loading }: MarketFactorsProps) {
  if (loading || !data) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  const volumeChangePositive = data.Volume.change_pct >= 0;

  return (
    <div>
      <h2 className="text-xs font-semibold mb-3" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em" }}>
        MARKET FACTORS
      </h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <FactorCard
          icon={<Activity size={14} style={{ color: "#d4af37" }} />}
          title="RSI STATUS"
          value={data.RSI.value.toFixed(2)}
          statusLabel={data.RSI.status.toUpperCase()}
          statusColor={getRSIColor(data.RSI.status)}
        />
        <FactorCard
          icon={<BarChart2 size={14} style={{ color: "#d4af37" }} />}
          title="ATR (VOLATILITY)"
          value={data.ATR.value.toFixed(2)}
          unit="pts"
          sub="Average True Range"
        />
        <FactorCard
          icon={<TrendingUp size={14} style={{ color: "#d4af37" }} />}
          title="MOMENTUM"
          value={data.Momentum.value.toFixed(2)}
          statusLabel={data.Momentum.value >= 0 ? "POSITIVE" : "NEGATIVE"}
          statusColor={data.Momentum.value >= 0 ? "#27ae60" : "#e74c3c"}
        />
        <FactorCard
          icon={<Volume2 size={14} style={{ color: "#d4af37" }} />}
          title="VOLUME"
          value={data.Volume.value.toLocaleString()}
          sub={`${volumeChangePositive ? "+" : ""}${data.Volume.change_pct.toFixed(1)}% vs avg`}
          statusLabel={volumeChangePositive ? "HIGH" : "LOW"}
          statusColor={volumeChangePositive ? "#27ae60" : "#e74c3c"}
        />
      </div>
    </div>
  );
}
