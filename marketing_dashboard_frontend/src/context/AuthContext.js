import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

// PUBLIC_INTERFACE
export const AuthContext = createContext(null);

/**
 * PUBLIC_INTERFACE
 * useAuth provides access to authentication state and actions.
 * Returns user, isAuthenticated, loading, login, logout.
 */
export const useAuth = () => useContext(AuthContext);

/**
 * PUBLIC_INTERFACE
 * AuthProvider wraps the app and manages auth state.
 * Placeholder for OAuth login flows. Integrate with your backend or providers later.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [tokens, setTokens] = useState(null); // { accessToken, refreshToken } per real integration
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load persisted auth state (demo only)
    const saved = localStorage.getItem('demo_auth_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setUser(parsed.user);
        setTokens(parsed.tokens);
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const persist = (u, t) => {
    localStorage.setItem('demo_auth_user', JSON.stringify({ user: u, tokens: t }));
  };

  // PUBLIC_INTERFACE
  const login = async (provider = 'demo') => {
    // Placeholder OAuth flow:
    // 1) Redirect to provider auth URL
    // 2) Receive code
    // 3) Exchange code for tokens via backend
    // 4) Save tokens and fetch user profile
    setLoading(true);
    try {
      const demoUser = { id: 'u_123', name: 'Alex Marketer', email: 'alex@example.com', avatar: '' };
      const demoTokens = { accessToken: 'demo_access', refreshToken: 'demo_refresh' };
      setUser(demoUser);
      setTokens(demoTokens);
      persist(demoUser, demoTokens);
      return demoUser;
    } finally {
      setLoading(false);
    }
  };

  // PUBLIC_INTERFACE
  const logout = () => {
    setUser(null);
    setTokens(null);
    localStorage.removeItem('demo_auth_user');
  };

  const value = useMemo(() => ({
    user,
    tokens,
    isAuthenticated: !!user,
    loading,
    login,
    logout
  }), [user, tokens, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
