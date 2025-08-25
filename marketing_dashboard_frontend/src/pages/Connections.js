import React, { useState } from 'react';
import { GoogleAnalyticsService } from '../services/googleAnalytics';
import { HubSpotService } from '../services/hubspot';
import { LinkedInService } from '../services/linkedin';
import { YouTubeService } from '../services/youtube';

export default function Connections() {
  const [state, setState] = useState({
    google: GoogleAnalyticsService.isConnected(),
    hubspot: HubSpotService.isConnected(),
    linkedin: LinkedInService.isConnected(),
    youtube: YouTubeService.isConnected()
  });

  const map = {
    google: GoogleAnalyticsService,
    hubspot: HubSpotService,
    linkedin: LinkedInService,
    youtube: YouTubeService
  };

  const onToggle = async (k) => {
    if (state[k]) await map[k].disconnect();
    else await map[k].connect();
    setState(s => ({ ...s, [k]: !s[k] }));
  };

  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)', gap: 12 }}>
      <div style={{ gridColumn: 'span 12' }}>
        <div className="card">
          <strong>Connect your data sources</strong>
          <div style={{ color: 'var(--color-text-soft)', marginTop: 6 }}>
            Use these toggles to connect Google Analytics, HubSpot, LinkedIn Analytics, and YouTube Studio.
          </div>
        </div>
      </div>

      {[
        { k: 'google', title: 'Google Analytics', desc: 'Track sessions, users, conversions' },
        { k: 'hubspot', title: 'HubSpot', desc: 'Marketing & sales CRM data' },
        { k: 'linkedin', title: 'LinkedIn Analytics', desc: 'Page analytics and engagement' },
        { k: 'youtube', title: 'YouTube Studio', desc: 'Channel analytics and revenue' }
      ].map((card) => (
        <div className="card" key={card.k} style={{ gridColumn: 'span 6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700 }}>{card.title}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-soft)' }}>{card.desc}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="badge">{state[card.k] ? 'Connected' : 'Not connected'}</div>
              <button className={`btn ${state[card.k] ? 'secondary' : ''}`} onClick={() => onToggle(card.k)}>
                {state[card.k] ? 'Disconnect' : 'Connect'}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
