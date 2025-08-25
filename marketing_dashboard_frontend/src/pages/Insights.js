import React from 'react';

export default function Insights() {
  const tips = [
    { title: 'Improve Landing Page Speed', impact: 'High', detail: 'Reducing load time by 1s can increase conversions by 3-5%.' },
    { title: 'Re-allocate Paid Budget', impact: 'Medium', detail: 'Shift 10% from low-ROAS campaigns to high-performing channels.' },
    { title: 'Post More Video Content', impact: 'Medium', detail: 'LinkedIn engagement trending upward; consider weekly video posts.' },
    { title: 'Optimize Email Subject Lines', impact: 'Low', detail: 'A/B test subject lines to increase open rate by 1-3%.' }
  ];

  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
      <div style={{ gridColumn: 'span 8' }}>
        <div className="card">
          <strong>Automated Insights</strong>
          <ul style={{ marginTop: 10, color: 'var(--color-text-soft)' }}>
            {tips.map((t, i) => (
              <li key={i}>
                <strong style={{ color: 'var(--color-text)' }}>{t.title}</strong> — {t.detail}
                <span className="badge" style={{ marginLeft: 8 }}>Impact: {t.impact}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div style={{ gridColumn: 'span 4' }}>
        <div className="card">
          <strong>Recommendations</strong>
          <ol style={{ marginTop: 12, color: 'var(--color-text-soft)' }}>
            <li>Increase spend on campaigns with ROAS > 3.0</li>
            <li>Publish 2 new how-to videos this month</li>
            <li>Set up remarketing for users with 2+ sessions</li>
            <li>Enable lead scoring in CRM</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
