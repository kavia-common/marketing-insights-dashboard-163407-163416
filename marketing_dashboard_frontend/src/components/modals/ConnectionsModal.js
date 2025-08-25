import React, { useState } from 'react';
import { GoogleAnalyticsService } from '../../services/googleAnalytics';
import { HubSpotService } from '../../services/hubspot';
import { LinkedInService } from '../../services/linkedin';
import { YouTubeService } from '../../services/youtube';

/**
 * PUBLIC_INTERFACE
 * ConnectionsModal allows users to connect/disconnect marketing sources.
 * This is a placeholder; integrate OAuth/real flows inside respective services later.
 */
export default function ConnectionsModal({ onClose }) {
  const [state, setState] = useState({
    google: GoogleAnalyticsService.isConnected(),
    hubspot: HubSpotService.isConnected(),
    linkedin: LinkedInService.isConnected(),
    youtube: YouTubeService.isConnected()
  });

  const toggle = async (key) => {
    const current = state[key];
    if (current) {
      await disconnect(key);
    } else {
      await connect(key);
    }
  };

  const connect = async (key) => {
    const map = {
      google: GoogleAnalyticsService,
      hubspot: HubSpotService,
      linkedin: LinkedInService,
      youtube: YouTubeService
    };
    await map[key].connect();
    setState(s => ({ ...s, [key]: true }));
  };

  const disconnect = async (key) => {
    const map = {
      google: GoogleAnalyticsService,
      hubspot: HubSpotService,
      linkedin: LinkedInService,
      youtube: YouTubeService
    };
    await map[key].disconnect();
    setState(s => ({ ...s, [key]: false }));
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <div style={{ fontWeight: 800 }}>Manage Connections</div>
          <button className="btn secondary" onClick={onClose}>Close</button>
        </div>
        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {[
            { key: 'google', label: 'Google Analytics', desc: 'Web traffic, sessions, conversions' },
            { key: 'hubspot', label: 'HubSpot', desc: 'Leads, deals, lifecycle, emails' },
            { key: 'linkedin', label: 'LinkedIn Analytics', desc: 'Impressions, clicks, engagement' },
            { key: 'youtube', label: 'YouTube Studio', desc: 'Views, watch time, subscribers' }
          ].map(item => (
            <div key={item.key} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontWeight: 700 }}>{item.label}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-soft)' }}>{item.desc}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="badge">{state[item.key] ? 'Connected' : 'Not connected'}</div>
                <button className={`btn ${state[item.key] ? 'secondary' : ''}`} onClick={() => toggle(item.key)}>
                  {state[item.key] ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Done</button>
        </div>
      </div>
    </div>
  );
}
