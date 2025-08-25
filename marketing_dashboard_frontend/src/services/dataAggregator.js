import { GoogleAnalyticsService } from './googleAnalytics';
import { HubSpotService } from './hubspot';
import { LinkedInService } from './linkedin';
import { YouTubeService } from './youtube';

/**
 * PUBLIC_INTERFACE
 * Aggregates metrics from connected services. Uses placeholder data.
 */
export async function getAggregatedOverview() {
  const [ga, hs, li, yt] = await Promise.all([
    GoogleAnalyticsService.getOverviewMetrics(),
    HubSpotService.getOverviewMetrics(),
    LinkedInService.getOverviewMetrics(),
    YouTubeService.getOverviewMetrics()
  ]);

  return {
    ga, hs, li, yt,
    kpis: [
      { label: 'Sessions', value: ga.sessions, delta: '+5.3%', up: true },
      { label: 'Leads', value: hs.contacts, delta: '-1.1%', up: false },
      { label: 'Engagement', value: `${li.engagementRate}%`, delta: '+0.4%', up: true },
      { label: 'Views', value: yt.views, delta: '+2.2%', up: true }
    ]
  };
}

/**
 * PUBLIC_INTERFACE
 * Demo timeseries combining GA and LinkedIn engagement for a composite line chart.
 */
export async function getCompositeTimeseries() {
  const [traffic, engagement] = await Promise.all([
    GoogleAnalyticsService.getTrafficTimeseries(),
    LinkedInService.getEngagementTimeseries()
  ]);
  return { traffic, engagement };
}
