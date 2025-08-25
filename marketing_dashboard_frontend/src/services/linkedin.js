const KEY = 'conn_linkedin';

// PUBLIC_INTERFACE
export const LinkedInService = {
  async connect() {
    // TODO: Implement OAuth login and token storage
    localStorage.setItem(KEY, '1');
    return true;
  },
  async disconnect() {
    localStorage.removeItem(KEY);
    return true;
  },
  isConnected() {
    return !!localStorage.getItem(KEY);
  },
  async getOverviewMetrics() {
    return {
      followers: 10500,
      impressions: 84500,
      clicks: 3250,
      engagementRate: 3.2
    };
  },
  async getEngagementTimeseries() {
    return Array.from({ length: 10 }).map((_, i) => ({ x: i + 1, y: 50 + Math.round(Math.random() * 120) }));
  }
};
