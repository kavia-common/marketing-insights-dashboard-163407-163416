import React from 'react';

/**
 * PUBLIC_INTERFACE
 * BarChart renders a simple responsive bar chart using plain divs.
 * props: { data: [{ label, value }], height }
 */
export default function BarChart({ data = [], height = 160 }) {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height }}>
        {data.map((d, i) => {
          const h = Math.round((d.value / max) * (height - 24));
          return (
            <div key={i} style={{ flex: 1 }}>
              <div
                title={`${d.label}: ${d.value}`}
                style={{
                  height: h,
                  background: 'linear-gradient(180deg, var(--color-primary), #5fa8e8)',
                  borderTopLeftRadius: 6,
                  borderTopRightRadius: 6,
                  boxShadow: 'var(--shadow-sm)'
                }}
              />
              <div style={{ fontSize: 11, color: 'var(--color-text-soft)', marginTop: 6, textAlign: 'center' }}>{d.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
