import React from "react";
import { useParams, Link } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi";


/** TEMP mock lookup (you can replace with a real API later) */
const DATA = {
  AAPL: {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: "$196.20",
    change: "+1.1%",
    s1: "192", s2: "189", r1: "198", r2: "201",
    momentumSummary: "Short-term uptrend intact; pullback to S1 likely to find buyers.",
  },
  TSLA: {
    symbol: "TSLA",
    name: "Tesla Inc.",
    price: "$238.40",
    change: "-0.7%",
    s1: "230", s2: "221", r1: "246", r2: "255",
    momentumSummary: "Range-bound; watch break over R1 for momentum continuation.",
  },
  NVDA: {
    symbol: "NVDA",
    name: "NVIDIA Corp.",
    price: "$475.90",
    change: "+0.4%",
    s1: "462", s2: "450", r1: "485", r2: "498",
    momentumSummary: "Higher lows; buyers defending S1; momentum moderate.",
  },
};

export default function StockDetail() {
  const { symbol = "" } = useParams();
  const key = symbol.toUpperCase();
  const s = DATA[key];

  if (!s) {
    return (
      <div className="container">
        <Link to="/home" className="muted">← Back</Link>


        <div className="card" style={{ marginTop: 12 }}>
          <div className="section-title">Not found</div>
          <p className="muted">No data for “{symbol}”. Try AAPL, TSLA, or NVDA.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Link
        to="/home"
        className="back-btn"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          padding: "6px 12px",
          borderRadius: 8,
          color: "black",
          textDecoration: "none",
          fontSize: 14,
          background: "white",
          border: "1px  #2a2d33",
        }}
      >
        <HiArrowLeft size={16} />
        Back
      </Link>

      {/* Header */}
      <div className="card" style={{ marginTop: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div>
            <h1 style={{ margin: 0 }}>{s.symbol}</h1>
            <div className="muted">{s.name}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontWeight: 700 }}>{s.price}</div>
            <div className="muted">{s.change}</div>
          </div>
        </div>
      </div>

      {/* Levels */}
      <div className="card" style={{ marginTop: 12 }}>
        <div className="section-title">Support / Resistance</div>
        <div className="stats-row">
          <div className="stat"><div className="stat-label">S1</div><div className="stat-value">{s.s1}</div></div>
          <div className="stat"><div className="stat-label">S2</div><div className="stat-value">{s.s2}</div></div>
          <div className="stat"><div className="stat-label">R1</div><div className="stat-value">{s.r1}</div></div>
          <div className="stat"><div className="stat-label">R2</div><div className="stat-value">{s.r2}</div></div>
        </div>
      </div>

      {/* Momentum */}
      <div className="card" style={{ marginTop: 12 }}>
        <div className="section-title">Momentum</div>
        <p className="muted" style={{ margin: 0 }}>{s.momentumSummary}</p>
      </div>

      {/* Chart placeholder */}
      <div className="card" style={{ marginTop: 12 }}>
        <div className="section-title">Price Chart</div>
        <div className="chart-placeholder">Chart placeholder (plug Recharts / Lightweight Charts)</div>
      </div>
    </div>
  );
}
