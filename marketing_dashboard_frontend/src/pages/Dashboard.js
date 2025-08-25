import React, { useEffect, useState } from 'react';
import KPI from '../components/common/KPI';
import BarChart from '../components/charts/BarChart';
import LineChart from '../components/charts/LineChart';
import PieChart from '../components/charts/PieChart';
import { getAggregatedOverview, getCompositeTimeseries } from '../services/dataAggregator';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [kpis, setKpis] = useState([]);
  const [barData, setBarData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [lineData, setLineData] = useState([]);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const overview = await getAggregatedOverview();
      setKpis(overview.kpis);
      const bar = [
        { label: 'Jan', value: 1200 },
        { label: 'Feb', value: 980 },
        { label: 'Mar', value: 1400 },
        { label: 'Apr', value: 1600 },
        { label: 'May', value: 1800 },
        { label: 'Jun', value: 1500 }
      ];
      setBarData(bar);
      const pie = [
        { label: 'Organic', value: 520 },
        { label: 'Paid', value: 340 },
        { label: 'Referral', value: 180 },
        { label: 'Email', value: 240 }
      ];
      setPieData(pie);

      const composite = await getCompositeTimeseries();
      setLineData(composite.traffic.map((p, i) => ({ x: i + 1, y: p.y })));
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
      <div className="grid" style={{ gridColumn: 'span 12', gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {kpis.map((k, i) => (
          <KPI key={i} label={k.label} value={k.value} delta={k.delta} up={k.up} />
        ))}
      </div>

      <div style={{ gridColumn: 'span 8' }}>
        <div className="card" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <strong>Traffic Trend</strong>
            <div className="badge">Google Analytics</div>
          </div>
          <LineChart data={lineData} height={220} />
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <strong>Monthly Performance</strong>
            <div className="badge">Composite</div>
          </div>
          <BarChart data={barData} height={200} />
        </div>
      </div>

      <div style={{ gridColumn: 'span 4' }}>
        <div className="card">
          <div style={{ marginBottom: 8 }}>
            <strong>Leads by Source</strong>
          </div>
          <PieChart data={pieData} size={160} />
        </div>
        <div className="card" style={{ marginTop: 12 }}>
          <strong>Automated Insights</strong>
          <ul style={{ marginTop: 10, color: 'var(--color-text-soft)' }}>
            <li>Traffic up 5% vs last 30 days.</li>
            <li>Paid leads down 3% — consider reallocating budget.</li>
            <li>LinkedIn engagement trending upward.</li>
            <li>Video "Product Demo" drives 13% of YT views.</li>
          </ul>
        </div>
      </div>

      {loading && (
        <div style={{ position: 'fixed', bottom: 16, right: 16 }} className="badge">
          Loading data...
        </div>
      )}
    </div>
  );
}
