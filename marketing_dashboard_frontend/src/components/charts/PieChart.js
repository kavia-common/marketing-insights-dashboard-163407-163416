import React, { useMemo } from 'react';

/**
 * PUBLIC_INTERFACE
 * PieChart renders a simple pie using conic-gradient. props: { data: [{ label, value, color? }], size }
 */
export default function PieChart({ data = [], size = 160 }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const gradient = useMemo(() => {
    let acc = 0;
    return data.map((d, i) => {
      const start = acc / total * 360;
      acc += d.value;
      const end = acc / total * 360;
      const color = d.color || ['#1976D2', '#FF7043', '#4CAF50', '#9C27B0', '#FFC107'][i % 5];
      return `${color} ${start}deg ${end}deg`;
    }).join(', ');
  }, [data, total]);

  return (
    <div className="card" style={{ display: 'grid', placeItems: 'center' }}>
      <div style={{
        width: size, height: size, borderRadius: '50%',
        background: `conic-gradient(${gradient})`,
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute', inset: '18%', background: '#fff', borderRadius: '50%',
          display: 'grid', placeItems: 'center', color: 'var(--color-text-soft)', fontSize: 12
        }}>
          {total}
        </div>
      </div>
      <div style={{ marginTop: 10, display: 'grid', gap: 6, width: '100%' }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: d.color || ['#1976D2', '#FF7043', '#4CAF50', '#9C27B0', '#FFC107'][i % 5] }} />
            <span style={{ fontSize: 12, color: 'var(--color-text-soft)' }}>{d.label}: <strong style={{ color: 'var(--color-text)' }}>{d.value}</strong></span>
          </div>
        ))}
      </div>
    </div>
  );
}
