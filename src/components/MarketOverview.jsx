import React from "react";

export default function MarketOverview() {
  return (
    <section className="card">
      <h2 className="section-title">Market Overview</h2>

      {/* chart placeholder */}
      <div className="chart-placeholder">
        Chart placeholder (indices, adv/dec, mini trend)
      </div>

      {/* quick stats placeholder */}
      <div className="stats-row">
        <div className="stat">
          <div className="stat-label">Advancers</div>
          <div className="stat-value">—</div>
        </div>
        <div className="stat">
          <div className="stat-label">Decliners</div>
          <div className="stat-value">—</div>
        </div>
        <div className="stat">
          <div className="stat-label">Volume</div>
          <div className="stat-value">—</div>
        </div>
      </div>
    </section>
  );
}
