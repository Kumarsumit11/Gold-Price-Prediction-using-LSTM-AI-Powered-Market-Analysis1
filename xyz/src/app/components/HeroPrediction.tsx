import { ArrowUp, ArrowDown, Zap } from "lucide-react";
import type { PredictionData } from "../../types";
import { SkeletonCard } from "./SkeletonCard";

interface HeroPredictionProps {
  data: PredictionData | null;
  loading: boolean;
}

function SignalBadge({ signal }: { signal: "BUY" | "SELL" | "HOLD" }) {
  const styles = {
    BUY: { bg: "rgba(39,174,96,0.15)", border: "rgba(39,174,96,0.4)", color: "#27ae60" },
    SELL: { bg: "rgba(231,76,60,0.15)", border: "rgba(231,76,60,0.4)", color: "#e74c3c" },
    HOLD: { bg: "rgba(212,175,55,0.15)", border: "rgba(212,175,55,0.4)", color: "#d4af37" },
  };
  const s = styles[signal];
  return (
    <div
      className="flex items-center gap-2 px-4 py-2 rounded"
      style={{ background: s.bg, border: `1px solid ${s.border}` }}
    >
      <Zap size={14} style={{ color: s.color }} />
      <span style={{ color: s.color, fontFamily: "'JetBrains Mono', monospace", fontSize: "0.9rem", fontWeight: 700, letterSpacing: "0.12em" }}>
        {signal}
      </span>
    </div>
  );
}

function ConfidenceMeter({ value }: { value: number }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-xs" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace" }}>CONFIDENCE</span>
        <span className="text-xs font-semibold" style={{ color: "#d4af37", fontFamily: "'JetBrains Mono', monospace" }}>{value.toFixed(1)}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(212,175,55,0.1)" }}>
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${value}%`,
            background: "linear-gradient(90deg, #d4af37 0%, #f5c842 100%)",
          }}
        />
      </div>
    </div>
  );
}

export function HeroPrediction({ data, loading }: HeroPredictionProps) {
  if (loading || !data) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SkeletonCard className="md:col-span-2" />
        <SkeletonCard />
      </div>
    );
  }

  const isUp = data.direction === "UP";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Main prediction block */}
      <div
        className="md:col-span-2 rounded p-6 relative overflow-hidden"
        style={{ background: "#111113", border: "1px solid rgba(212,175,55,0.18)" }}
      >
        {/* Subtle gold glow behind */}
        <div className="absolute top-0 right-0 w-64 h-64 pointer-events-none" style={{ background: "radial-gradient(circle at 80% 20%, rgba(212,175,55,0.06) 0%, transparent 70%)" }} />

        <div className="relative z-10">
          <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
            <div>
              <p className="text-xs mb-1" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em" }}>
                CURRENT GOLD PRICE (XAU/USD)
              </p>
              <div className="flex items-end gap-3">
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "2.5rem", fontWeight: 700, color: "#f5c842", lineHeight: 1 }}>
                  ${data.current_price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
            <SignalBadge signal={data.signal} />
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-xs mb-1" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em" }}>
                PREDICTED PRICE
              </p>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "1.6rem", fontWeight: 600, color: "#e8e6e0", lineHeight: 1 }}>
                ${data.predicted_price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <div>
              <p className="text-xs mb-1" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em" }}>
                PRICE CHANGE
              </p>
              <div className="flex items-center gap-2">
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "1.6rem", fontWeight: 600, color: isUp ? "#27ae60" : "#e74c3c", lineHeight: 1 }}>
                  {isUp ? "+" : ""}{data.change.toFixed(2)}
                </span>
                <div
                  className="flex items-center gap-1 px-2 py-0.5 rounded"
                  style={{ background: isUp ? "rgba(39,174,96,0.12)" : "rgba(231,76,60,0.12)" }}
                >
                  {isUp ? <ArrowUp size={12} style={{ color: "#27ae60" }} /> : <ArrowDown size={12} style={{ color: "#e74c3c" }} />}
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", fontWeight: 600, color: isUp ? "#27ae60" : "#e74c3c" }}>
                    {data.change_percent.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          <ConfidenceMeter value={data.confidence} />
        </div>
      </div>

      {/* Model metrics */}
      <div
        className="rounded p-6 flex flex-col gap-4"
        style={{ background: "#111113", border: "1px solid rgba(212,175,55,0.18)" }}
      >
        <p className="text-xs" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em" }}>
          MODEL PERFORMANCE
        </p>

        {[
          { label: "MODEL", value: data.model, mono: true },
          { label: "R² SCORE", value: data.r2_score.toFixed(3), mono: true },
          { label: "MAE", value: `$${data.mae.toFixed(1)}`, mono: true },
          { label: "RMSE", value: `$${data.rmse.toFixed(1)}`, mono: true },
        ].map(({ label, value, mono }) => (
          <div key={label} className="flex justify-between items-center py-2" style={{ borderBottom: "1px solid rgba(212,175,55,0.07)" }}>
            <span className="text-xs" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace" }}>{label}</span>
            <span
              className="text-sm font-semibold"
              style={{ color: "#d4af37", fontFamily: mono ? "'JetBrains Mono', monospace" : "inherit" }}
            >
              {value}
            </span>
          </div>
        ))}

        <div className="mt-auto pt-2">
          <div className="flex items-center gap-2">
            {isUp ? <ArrowUp size={18} style={{ color: "#27ae60" }} /> : <ArrowDown size={18} style={{ color: "#e74c3c" }} />}
            <span
              className="text-sm font-bold tracking-widest"
              style={{ color: isUp ? "#27ae60" : "#e74c3c", fontFamily: "'JetBrains Mono', monospace" }}
            >
              {data.direction} TREND
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
