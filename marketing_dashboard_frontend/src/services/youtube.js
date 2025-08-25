const KEY = 'conn_youtube';

// PUBLIC_INTERFACE
export const YouTubeService = {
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
      views: 90450,
      watchTime: 4250, // minutes
      subscribers: 1800,
      rpm: 3.6
    };
  },
  async getViewsByVideo() {
    return [
      { label: 'Product Demo', value: 12500 },
      { label: 'Tutorial 101', value: 9800 },
      { label: 'Webinar Highlights', value: 7600 },
      { label: 'Customer Story', value: 5400 }
    ];
  }
};
