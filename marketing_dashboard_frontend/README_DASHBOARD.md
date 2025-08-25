# Marketing Insights Dashboard (Frontend)

This React app scaffolds a marketing dashboard with a modern light theme, responsive layout, charts, automated insights, and placeholder integrations for:
- Google Analytics
- HubSpot
- LinkedIn Analytics
- YouTube Studio

Key features:
- OAuth-ready AuthContext (demo login placeholder)
- Sidebar + Topbar layout
- Dashboard overview with KPIs and charts (bar, line, pie) using placeholder data, no external chart libs
- Source connection management via modal and dedicated page
- Insights and Settings pages
- Clean, dependency-light implementation ready to extend

Structure:
- src/context/AuthContext.js — auth state and PUBLIC_INTERFACE methods (login/logout)
- src/components/layout/* — Sidebar, Topbar, Layout
- src/components/charts/* — simple BarChart, LineChart, PieChart (placeholder visuals)
- src/components/common/KPI.js — KPI cards
- src/components/modals/ConnectionsModal.js — manage connections
- src/pages/* — Dashboard, Connections, Insights, Settings, Login
- src/services/* — provider stubs (googleAnalytics, hubspot, linkedin, youtube) and aggregator
- src/theme.js — colors, shadows, radius tokens
- src/AppRouter.js — routing
- src/App.js — app entry with theme variables + providers

How to integrate real OAuth and APIs:
1. Replace AuthContext.login with redirect to your backend or provider auth URL; store tokens on return.
2. Implement connect/disconnect within each service file; persist tokens securely (not localStorage in production).
3. Replace getOverviewMetrics and other data methods with real API calls.
4. Wire your backend REST endpoints and pass base URLs via environment variables (e.g., REACT_APP_API_URL).
5. For provider-specific redirects, use REACT_APP_SITE_URL for return URLs in hosted environments.

Environment:
- You can optionally create a .env.local with:
  - REACT_APP_API_URL
  - REACT_APP_SITE_URL
These are not required for the demo placeholders.

Run:
- npm start
- npm run build
