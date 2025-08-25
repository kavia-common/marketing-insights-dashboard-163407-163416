import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, loading } = useAuth();
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onLogin = async () => {
    setError('');
    try {
      await login('demo');
      navigate('/', { replace: true });
    } catch (e) {
      setError('Login failed. Please try again.');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'var(--color-bg-soft)' }}>
      <div className="card" style={{ width: 360, padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{ width: 36, height: 36, background: 'var(--color-primary)', borderRadius: 8, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800 }}>M</div>
          <div>
            <div style={{ fontWeight: 800 }}>Marketing Dashboard</div>
            <div style={{ fontSize: 12, color: 'var(--color-text-soft)' }}>Sign in to continue</div>
          </div>
        </div>
        <button className="btn" onClick={onLogin} disabled={loading} style={{ width: '100%' }}>
          {loading ? 'Signing in...' : 'Continue (Demo)'}
        </button>
        <div style={{ fontSize: 12, color: 'var(--color-text-soft)', marginTop: 10 }}>
          This is a placeholder login. Replace with OAuth provider (Google, LinkedIn, etc.) in future steps.
        </div>
        {error && <div className="badge" style={{ color: 'var(--color-accent)', marginTop: 8 }}>{error}</div>}
      </div>
    </div>
  );
}
