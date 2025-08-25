import React, { useEffect } from 'react';
import './App.css';
import AppRouter from './AppRouter';
import { AuthProvider } from './context/AuthContext';
import { theme } from './theme';

// PUBLIC_INTERFACE
function App() {
  // Initialize CSS variables for theme colors
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-bg', theme.colors.bg);
    root.style.setProperty('--color-bg-soft', theme.colors.bgSoft);
    root.style.setProperty('--color-text', theme.colors.text);
    root.style.setProperty('--color-text-soft', theme.colors.textSoft);
    root.style.setProperty('--color-border', theme.colors.border);
    root.style.setProperty('--radius-sm', theme.radius.sm);
    root.style.setProperty('--radius-md', theme.radius.md);
    root.style.setProperty('--radius-lg', theme.radius.lg);
    root.style.setProperty('--shadow-sm', theme.shadow.sm);
    root.style.setProperty('--shadow-md', theme.shadow.md);
    root.style.setProperty('--shadow-lg', theme.shadow.lg);
  }, []);

  return (
    <div className="App">
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </div>
  );
}

export default App;
