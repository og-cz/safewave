import { useState, useEffect } from 'react';
import { AppLayout } from '../components/mobile/MobileLayout'
import { SafeWaveHeader } from '../components/shared/SafeWaveHeader'
import { api, type EvacCenter } from '../utils/api'
import './styles/evac.css'
import './styles/dashboard-shared.css'
import './styles/dashboard-extended.css'

const hotlines = [
  { org: 'NDRRMC', number: '(02) 8911-1406' },
  { org: 'National Emergency Hotline', number: '911' },
  { org: 'Red Cross', number: '143' },
  { org: 'Philippine National Police', number: '117' },
  { org: 'Bureau of Fire Protection', number: '(02) 8426-0219' },
  { org: 'Philippine Coast Guard', number: '(02) 8527-3877' },
];

const evacCoords: Record<string, { lat: number; lng: number }> = {
  'Sto. Cristo': { lat: 14.6565, lng: 121.0264 },
  'Malaya': { lat: 14.6853, lng: 121.0967 },
  'Lourdes': { lat: 14.6310, lng: 121.0315 },
  'Marikina Sports Center': { lat: 14.6303, lng: 121.0974 }
};

export function EvacPage() {
  const [activeTab, setActiveTab] = useState<'centers' | 'hotlines'>('centers');
  const [centers, setCenters] = useState<EvacCenter[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    api.getEvacCenters()
      .then((data) => {
        setCenters(data);
      })
      .catch((err) => {
        console.error('Failed to fetch evacuation centers:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredCenters = centers.filter((c) => {
    const term = searchQuery.toLowerCase();
    return c.name.toLowerCase().includes(term) || c.barangay.toLowerCase().includes(term);
  });

  const openCentersCount = centers.filter(c => c.capacity_current < c.capacity_max).length;
  const fullCentersCount = centers.filter(c => c.capacity_current >= c.capacity_max).length;

  return (
    <AppLayout embeddedHeader scroll>
      <SafeWaveHeader showSubtitle={false} />
      <div className="evac-page">
        <nav className="evac-tabs" aria-label="Evacuation sections">
          <button 
            type="button" 
            className={activeTab === 'centers' ? 'evac-tabs__active' : ''} 
            onClick={() => setActiveTab('centers')}
          >
            Centers
          </button>
          <button 
            type="button" 
            className={activeTab === 'hotlines' ? 'evac-tabs__active' : ''} 
            onClick={() => setActiveTab('hotlines')}
          >
            Hotlines
          </button>
        </nav>

        {activeTab === 'centers' && (
          <div className="centers-tab-content">
            <div className="centers-summary-row">
              <div className="summary-card card--open">
                <span className="sum-icon" aria-hidden>🏢</span>
                <h2 className="sum-value">{loading ? '...' : openCentersCount}</h2>
                <p className="sum-label">Open Centers</p>
              </div>
              <div className="summary-card card--full">
                <span className="sum-icon" aria-hidden>⚠️</span>
                <h2 className="sum-value">{loading ? '...' : fullCentersCount}</h2>
                <p className="sum-label">Full Centers</p>
              </div>
            </div>

            <div className="search-filter-row">
              <div className="search-input-wrapper">
                <input 
                  type="text" 
                  placeholder="Search evacuation centers" 
                  className="search-input" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <span className="search-icon">🔍</span>
              </div>
              <button 
                type="button" 
                className="filter-btn" 
                onClick={() => setSearchQuery('')}
                title="Reset search"
              >
                ⚙️
              </button>
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '24px', color: '#718096' }}>Loading evacuation centers...</div>
            ) : filteredCenters.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '24px', color: '#718096' }}>No evacuation centers found.</div>
            ) : (
              <div className="evac-list-card">
                {filteredCenters.map((center, index) => {
                  const percent = Math.min(100, Math.round((center.capacity_current / center.capacity_max) * 100));
                  
                  let fillClass = 'progress-fill--green';
                  if (percent >= 90) {
                    fillClass = 'progress-fill--red';
                  } else if (percent >= 50) {
                    fillClass = 'progress-fill--orange';
                  }

                  return (
                    <div key={center.id} className={`evac-item ${index > 0 ? 'border-top' : ''}`} style={{ margin: 0, borderTop: index > 0 ? '1.5px solid #D2E7F5' : 'none' }}>
                      <div className="evac-item-header">
                        <h4 className="evac-title" style={{ margin: 0 }}>{center.name}</h4>
                        {center.status === 'recommended' || center.is_recommended ? (
                          <span className="evac-badge badge--recommended">Most Recommended</span>
                        ) : center.capacity_current >= center.capacity_max ? (
                          <span className="evac-badge badge--full-tag">FULL</span>
                        ) : (
                          <span className="evac-badge badge--open">OPEN</span>
                        )}
                      </div>
                      <p className="evac-subtitle" style={{ margin: '6px 0 12px 0' }}>📍 {center.barangay} • 🧭 {center.distance} away</p>
                      <div className="evac-progress-row">
                        <div className="progress-bar-container">
                          <div className={`progress-fill ${fillClass}`} style={{ width: `${percent}%` }}></div>
                        </div>
                        <span className="progress-stats">👥 {center.capacity_current} / {center.capacity_max}</span>
                      </div>
                      <button 
                        type="button"
                        className="directions-btn"
                        onClick={() => {
                          const coords = evacCoords[center.name] || { lat: 14.6150, lng: 121.0500 };
                          window.open(`https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lng}`, '_blank');
                        }}
                      >
                        <span className="nav-arrow">↗</span> Directions
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'hotlines' && (
          <div className="hotlines-tab-content">
            <h1 className="evac-title evac-title--spaced">Emergency Contact Numbers</h1>
            <ul className="evac-hotline-list">
              {hotlines.map((h) => (
                <li key={h.org} className="evac-hotline-item">
                  <div className="evac-hotline-item__icon" aria-hidden>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 3h12v14H4V3zm2 2v2h8V5H6zm0 4v6h8V9H6z"
                        fill="#00A0FF"
                      />
                    </svg>
                  </div>
                  <div className="evac-hotline-item__body">
                    <span className="evac-hotline-item__org">{h.org}</span>
                    <span className="evac-hotline-item__num">{h.number}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
