import { TrendingUp, RefreshCw, Wifi } from "lucide-react";

interface HeaderProps {
  lastUpdated: Date | null;
  loading: boolean;
  onRefresh: () => void;
}

export function Header({ lastUpdated, loading, onRefresh }: HeaderProps) {
  return (
    <header className="border-b sticky top-0 z-50" style={{ borderColor: "rgba(212,175,55,0.18)", background: "rgba(10,10,11,0.95)", backdropFilter: "blur(12px)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo + Name */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-9 h-9 rounded" style={{ background: "linear-gradient(135deg, #d4af37 0%, #f5c842 100%)" }}>
              <TrendingUp size={18} className="text-black" />
            </div>
            <div>
              <span className="text-white tracking-wider" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.95rem", fontWeight: 600 }}>
                GOLD AI <span style={{ color: "#d4af37" }}>PREDICTOR</span>
              </span>
              <div className="text-xs" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace", marginTop: "-2px" }}>
                LSTM Neural Engine v2.4
              </div>
            </div>
          </div>

          {/* Status + Refresh */}
          <div className="flex items-center gap-4">
            {lastUpdated && (
              <div className="hidden sm:flex items-center gap-2 text-xs" style={{ color: "#7a7870", fontFamily: "'JetBrains Mono', monospace" }}>
                <span>UPDATED</span>
                <span style={{ color: "#c8c4b8" }}>
                  {lastUpdated.toLocaleTimeString()}
                </span>
              </div>
            )}

            {/* Live indicator */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded" style={{ background: "rgba(39,174,96,0.1)", border: "1px solid rgba(39,174,96,0.25)" }}>
              <div className="relative flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <div className="absolute w-2 h-2 rounded-full bg-green-500 animate-ping opacity-75" />
              </div>
              <span className="text-xs font-medium" style={{ color: "#27ae60", fontFamily: "'JetBrains Mono', monospace" }}>LIVE</span>
              <Wifi size={12} style={{ color: "#27ae60" }} />
            </div>

            <button
              onClick={onRefresh}
              disabled={loading}
              className="flex items-center justify-center w-8 h-8 rounded transition-all duration-200 hover:opacity-80 disabled:opacity-40"
              style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.2)" }}
              title="Refresh data"
            >
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} style={{ color: "#d4af37" }} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
