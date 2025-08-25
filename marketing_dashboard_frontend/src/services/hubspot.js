const KEY = 'conn_hubspot';

// PUBLIC_INTERFACE
export const HubSpotService = {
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
      contacts: 2150,
      deals: 320,
      emailOpenRate: 28.4,
      mqls: 120
    };
  },
  async getLeadsBySource() {
    const sample = [
      { label: 'Organic', value: 520 },
      { label: 'Paid', value: 340 },
      { label: 'Referral', value: 180 },
      { label: 'Email', value: 240 }
    ];
    return sample;
  }
};
