import React from 'react';

/**
 * PUBLIC_INTERFACE
 * KPI: shows a label, value and delta.
 * props: { label, value, delta, up? }
 */
export default function KPI({ label, value, delta, up = true }) {
  return (
    <div className="card kpi">
      <div className="label">{label}</div>
      <div className="value">{value}</div>
      <div className={`delta ${up ? 'up' : 'down'}`}>{up ? '▲' : '▼'} {delta}</div>
    </div>
  );
}
