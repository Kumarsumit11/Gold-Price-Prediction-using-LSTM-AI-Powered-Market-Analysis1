import { useMemo, useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Brush,
} from "recharts";
import type { ChartData } from "../../types";
import { SkeletonChart } from "./SkeletonCard";

interface PriceChartProps {
  data: ChartData | null;
  currentPrice?: number;
  loading: boolean;
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;

  return (
    <div
      className="rounded p-3"
      style={{
        background: "#1a1a1d",
        border: "1px solid rgba(212,175,55,0.25)",
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      <p className="text-xs mb-1" style={{ color: "#7a7870" }}>
        {label}
      </p>

      <p className="text-sm font-semibold" style={{ color: "#f5c842" }}>
        ${Number(payload[0].value).toLocaleString("en-US", {
          minimumFractionDigits: 2,
        })}
      </p>
    </div>
  );
}

export function PriceChart({ data, currentPrice, loading }: PriceChartProps) {
  if (loading || !data) return <SkeletonChart />;

  const fullChartData = useMemo(() => {
    return data.dates.map((date, i) => {
      const d = new Date(date);

      return {
        rawDate: d,
        date,
        price: data.prices[i],
      };
    });
  }, [data]);

  const [startIndex, setStartIndex] = useState(0);
  const [endIndex, setEndIndex] = useState(fullChartData.length - 1);

  useEffect(() => {
    setStartIndex(0);
    setEndIndex(fullChartData.length - 1);
  }, [fullChartData.length]);

  const visibleData = fullChartData.slice(startIndex, endIndex + 1);

  const allPrices = visibleData.map((d) => d.price);
  const minP = Math.min(...allPrices);
  const maxP = Math.max(...allPrices);
  const padding = (maxP - minP) * 0.05 || 1;

  const visibleCount = visibleData.length;

  function formatXAxis(value: string) {
    const d = new Date(value);

    if (visibleCount <= 40) {
      return d.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
    }

    if (visibleCount <= 120) {
      return d.toLocaleTimeString("en-US", {
        hour: "2-digit",
      });
    }

    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  }

  function handleWheel(e: React.WheelEvent<HTMLDivElement>) {
    e.preventDefault();

    const total = fullChartData.length;
    const range = endIndex - startIndex;

    if (total <= 20) return;

    const zoomStep = Math.max(5, Math.floor(range * 0.15));

    if (e.deltaY < 0) {
      // Zoom in
      if (range <= 20) return;

      const newStart = Math.min(startIndex + zoomStep, endIndex - 20);
      const newEnd = Math.max(endIndex - zoomStep, newStart + 20);

      setStartIndex(newStart);
      setEndIndex(newEnd);
    } else {
      // Zoom out
      const newStart = Math.max(0, startIndex - zoomStep);
      const newEnd = Math.min(total - 1, endIndex + zoomStep);

      setStartIndex(newStart);
      setEndIndex(newEnd);
    }
  }

  function resetZoom() {
    setStartIndex(0);
    setEndIndex(fullChartData.length - 1);
  }

  return (
    <div
      className="rounded p-5"
      style={{
        background: "#111113",
        border: "1px solid rgba(212,175,55,0.18)",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2
            className="text-sm font-semibold"
            style={{
              color: "#e8e6e0",
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: "0.08em",
            }}
          >
            GOLD PRICE HISTORY
          </h2>

          <p
            className="text-xs mt-0.5"
            style={{
              color: "#7a7870",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            Scroll to zoom • Drag bottom bar to select range • XAU/USD
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={resetZoom}
            className="px-3 py-1 rounded text-xs"
            style={{
              background: "rgba(212,175,55,0.12)",
              color: "#f5c842",
              border: "1px solid rgba(212,175,55,0.25)",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            RESET
          </button>

          <div className="flex items-center gap-1.5">
            <div
              className="w-3 h-0.5 rounded"
              style={{ background: "#d4af37" }}
            />
            <span
              className="text-xs"
              style={{
                color: "#7a7870",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              PRICE
            </span>
          </div>

          {currentPrice && (
            <div className="flex items-center gap-1.5">
              <div
                className="w-3 h-0.5 rounded border-dashed border-t"
                style={{ borderColor: "#3498db" }}
              />
              <span
                className="text-xs"
                style={{
                  color: "#7a7870",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                CURRENT
              </span>
            </div>
          )}
        </div>
      </div>

      <div onWheel={handleWheel}>
        <ResponsiveContainer width="100%" height={310}>
          <LineChart
            data={visibleData}
            margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(212,175,55,0.06)"
            />

            <XAxis
              dataKey="date"
              tickFormatter={formatXAxis}
              tick={{
                fill: "#7a7870",
                fontSize: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
              tickLine={false}
              axisLine={{ stroke: "rgba(212,175,55,0.1)" }}
              interval={Math.max(1, Math.floor(visibleData.length / 8))}
            />

            <YAxis
              tick={{
                fill: "#7a7870",
                fontSize: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
              tickLine={false}
              axisLine={false}
              domain={[minP - padding, maxP + padding]}
              tickFormatter={(v) => `$${v.toFixed(0)}`}
              width={65}
            />

            <Tooltip content={<CustomTooltip />} />

            {currentPrice && (
              <ReferenceLine
                y={currentPrice}
                stroke="#3498db"
                strokeDasharray="4 3"
                strokeOpacity={0.7}
                strokeWidth={1}
              />
            )}

            <Line
              type="monotone"
              dataKey="price"
              stroke="#d4af37"
              strokeWidth={2}
              dot={false}
              activeDot={{
                r: 4,
                fill: "#f5c842",
                stroke: "#0a0a0b",
                strokeWidth: 2,
              }}
            />

            <Brush
              dataKey="date"
              height={25}
              stroke="#d4af37"
              travellerWidth={10}
              startIndex={startIndex}
              endIndex={endIndex}
              onChange={(range: any) => {
                if (
                  typeof range?.startIndex === "number" &&
                  typeof range?.endIndex === "number"
                ) {
                  setStartIndex(range.startIndex);
                  setEndIndex(range.endIndex);
                }
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}