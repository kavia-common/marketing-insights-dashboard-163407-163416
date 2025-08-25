import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [timezone, setTimezone] = useState('UTC');
  const [notif, setNotif] = useState(true);

  const onSave = () => {
    // Placeholder: persist to backend later
    alert('Saved settings (demo).');
  };

  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
      <div style={{ gridColumn: 'span 8' }}>
        <div className="card">
          <strong>User Profile</strong>
          <div style={{ display: 'grid', gap: 10, marginTop: 12 }}>
            <label>
              <div style={{ fontSize: 12, color: 'var(--color-text-soft)' }}>Name</div>
              <input className="input" value={name} onChange={e => setName(e.target.value)} />
            </label>
            <label>
              <div style={{ fontSize: 12, color: 'var(--color-text-soft)' }}>Email</div>
              <input className="input" value={email} onChange={e => setEmail(e.target.value)} />
            </label>
            <label>
              <div style={{ fontSize: 12, color: 'var(--color-text-soft)' }}>Timezone</div>
              <select value={timezone} onChange={e => setTimezone(e.target.value)}>
                <option>UTC</option>
                <option>America/New_York</option>
                <option>Europe/London</option>
                <option>Asia/Singapore</option>
              </select>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" checked={notif} onChange={e => setNotif(e.target.checked)} />
              Receive email summaries
            </label>
            <div>
              <button className="btn" onClick={onSave}>Save</button>
            </div>
          </div>
        </div>
      </div>
      <div style={{ gridColumn: 'span 4' }}>
        <div className="card">
          <strong>Account</strong>
          <div style={{ marginTop: 8, color: 'var(--color-text-soft)' }}>
            Manage password, 2FA, and connected apps (coming soon).
          </div>
        </div>
      </div>
    </div>
  );
}
