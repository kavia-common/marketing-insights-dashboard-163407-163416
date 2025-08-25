import React, { useMemo } from 'react';

/**
 * PUBLIC_INTERFACE
 * LineChart renders a simple line chart with SVG.
 * props: { data: [{ x, y }], width, height }
 */
export default function LineChart({ data = [], width = '100%', height = 180 }) {
  const view = useMemo(() => {
    if (!data.length) return { path: '', minX: 0, maxX: 1, minY: 0, maxY: 1 };
    const xs = data.map(d => d.x);
    const ys = data.map(d => d.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const spanX = maxX - minX || 1;
    const spanY = maxY - minY || 1;
    const points = data.map(d => {
      const px = ((d.x - minX) / spanX) * 100;
      const py = 100 - ((d.y - minY) / spanY) * 100;
      return `${px},${py}`;
    }).join(' ');
    const path = `M ${points.replace(' ', ' L ')}`;
    return { path, minX, maxX, minY, maxY };
  }, [data]);

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <svg viewBox="0 0 100 100" width={width} height={height} preserveAspectRatio="none" style={{ display: 'block' }}>
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={view.path} fill="none" stroke="var(--color-primary)" strokeWidth="1.5" />
        <path d={`${view.path} L 100,100 L 0,100 Z`} fill="url(#lineGrad)" opacity="0.5" />
      </svg>
    </div>
  );
}
