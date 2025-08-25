const KEY = 'conn_google';

// PUBLIC_INTERFACE
export const GoogleAnalyticsService = {
  /**
   * Placeholder connect method. Integrate real OAuth here.
   */
  async connect() {
    // TODO: Implement OAuth login and token storage
    localStorage.setItem(KEY, '1');
    return true;
  },
  /**
   * Disconnect and revoke tokens if applicable.
   */
  async disconnect() {
    localStorage.removeItem(KEY);
    return true;
  },
  isConnected() {
    return !!localStorage.getItem(KEY);
  },
  /**
   * Fetch sample metrics - replace with real API calls.
   */
  async getOverviewMetrics() {
    return {
      sessions: 12450,
      users: 8760,
      conversions: 540,
      conversionRate: 4.3
    };
  },
  /**
   * Demo timeseries for charts
   */
  async getTrafficTimeseries() {
    return Array.from({ length: 12 }).map((_, i) => ({ x: i + 1, y: 500 + Math.round(Math.random() * 800) }));
  }
};
