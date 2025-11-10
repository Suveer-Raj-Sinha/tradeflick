import React from "react";
import { Link } from "react-router-dom";

const PICKS = [
  { symbol: "AAPL", name: "Apple Inc.", note: "Likely to Rise", prob: "68%" },
  { symbol: "TSLA", name: "Tesla Inc.", note: "Range-bound",  prob: "54%" },
  { symbol: "NVDA", name: "NVIDIA Corp.", note: "Uptrend",     prob: "61%" },
];

export default function TodaysPicks() {
  return (
    <section className="card">
      <h2 className="section-title">Today’s Picks</h2>

      <div className="picks-grid">
        {PICKS.map((s) => (
          <Link
            key={s.symbol}
            to={`/stock/${s.symbol}`}
            className="stock-card"
            style={{ textDecoration: "none", color: "inherit", display: "block" }}
          >
            <div className="stock-row">
              <div className="stock-title">
                <div className="stock-symbol">{s.symbol}</div>
                <div className="stock-name">{s.name}</div>
              </div>
              <div className="stock-prob">{s.prob}</div>
            </div>
            <div className="stock-note">{s.note}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
