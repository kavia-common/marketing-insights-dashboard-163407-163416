import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const nav = [
    { to: '/', label: 'Dashboard', icon: '📊' },
    { to: '/connections', label: 'Connections', icon: '🔗' },
    { to: '/insights', label: 'Insights', icon: '💡' },
    { to: '/settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <aside className="sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', marginBottom: 12 }}>
        <div style={{ width: 36, height: 36, background: 'var(--color-primary)', borderRadius: 8, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800 }}>M</div>
        <div>
          <div style={{ fontWeight: 800 }}>Marketing</div>
          <div style={{ fontSize: 12, color: 'var(--color-text-soft)' }}>Insights Dashboard</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {nav.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>

      <div style={{ marginTop: 16 }}>
        <div className="card" style={{ padding: 12 }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>Status</div>
          <div className="badge">Light theme • Responsive</div>
        </div>
      </div>
    </aside>
  );
}
