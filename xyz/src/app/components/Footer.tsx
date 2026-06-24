interface FooterProps {
  lastUpdated: Date | null;
  model: string;
}

export function Footer({ lastUpdated, model }: FooterProps) {
  return (
    <footer
      className="mt-8 py-5 border-t"
      style={{ borderColor: "rgba(212,175,55,0.1)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <span className="text-xs" style={{ color: "#4a4845", fontFamily: "'JetBrains Mono', monospace" }}>
              © 2026 GOLD AI PREDICTOR
            </span>
            <span className="text-xs" style={{ color: "rgba(212,175,55,0.3)", fontFamily: "'JetBrains Mono', monospace" }}>|</span>
            <span className="text-xs" style={{ color: "#4a4845", fontFamily: "'JetBrains Mono', monospace" }}>
              MODEL: <span style={{ color: "#d4af37" }}>{model || "LSTM"}</span>
            </span>
          </div>
          {lastUpdated && (
            <div className="text-xs" style={{ color: "#4a4845", fontFamily: "'JetBrains Mono', monospace" }}>
              LAST UPDATED:{" "}
              <span style={{ color: "#7a7870" }}>
                {lastUpdated.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })}
                {" "}
                {lastUpdated.toLocaleTimeString()}
              </span>
            </div>
          )}
        </div>
        <p className="text-xs mt-2 text-center sm:text-left" style={{ color: "#2a2a2e", fontFamily: "'JetBrains Mono', monospace" }}>
          FOR INFORMATIONAL PURPOSES ONLY. NOT FINANCIAL ADVICE.
        </p>
      </div>
    </footer>
  );
}
