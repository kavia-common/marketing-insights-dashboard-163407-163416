import React from 'react';
import { useAuth } from '../../context/AuthContext';

export default function Topbar({ onOpenConnections }) {
  const { user, logout } = useAuth();

  return (
    <div className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <strong>Overview</strong>
        <span className="badge">Last 30 days</span>
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button className="btn secondary" onClick={onOpenConnections}>Manage Connections</button>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--color-bg-soft)', border: '1px solid var(--color-border)', display: 'grid', placeItems: 'center', color: 'var(--color-primary)', fontWeight: 700 }}>
          {user?.name?.[0] || 'U'}
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 12, color: 'var(--color-text-soft)' }}>{user?.email}</div>
          <button className="btn" style={{ padding: '4px 8px', fontSize: 12 }} onClick={logout}>Logout</button>
        </div>
      </div>
    </div>
  );
}
