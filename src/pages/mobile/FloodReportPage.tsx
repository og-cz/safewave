import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../../components/mobile/MobileLayout'
import { SafeWaveHeader } from '../../components/shared/SafeWaveHeader'
import { api, type FloodReport } from '../../utils/api'
import '../styles/rivers.css'
import '../styles/dashboard-shared.css'
import '../styles/dashboard-extended.css'

export function FloodReportPage() {
  const navigate = useNavigate()
  const [reports, setReports] = useState<FloodReport[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDistrict, setSelectedDistrict] = useState('All')
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [district, setDistrict] = useState('District 1')
  const [waterLevel, setWaterLevel] = useState('')
  const [residenceAffected, setResidenceAffected] = useState('')
  const [homesAffected, setHomesAffected] = useState('')
  const [modalError, setModalError] = useState('')
  const [modalLoading, setModalLoading] = useState(false)

  // Fetch reports on mount
  useEffect(() => {
    api.getFloodReports()
      .then((data) => {
        setReports(data)
      })
      .catch((err) => {
        console.error('Failed to load flood reports:', err)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  const handleSubmitReport = async () => {
    if (!title || !waterLevel) {
      setModalError('Location Title and Water Level are required.')
      return
    }
    if (isNaN(Number(waterLevel)) || Number(waterLevel) < 0) {
      setModalError('Water level must be a positive number.')
      return
    }
    setModalError('')
    setModalLoading(true)

    try {
      await api.createFloodReport({
        title,
        district,
        water_level: Number(waterLevel),
        residence_affected: residenceAffected ? Number(residenceAffected) : 0,
        homes_affected: homesAffected ? Number(homesAffected) : 0
      })
      
      // Refresh list
      const fresh = await api.getFloodReports()
      setReports(fresh)
      
      // Clear inputs & close modal
      setTitle('')
      setDistrict('District 1')
      setWaterLevel('')
      setResidenceAffected('')
      setHomesAffected('')
      setIsModalOpen(false)
    } catch (err: any) {
      setModalError(err.message || 'Failed to submit report.')
    } finally {
      setModalLoading(false)
    }
  }

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr)
      if (isNaN(d.getTime())) return dateStr
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
      })
    } catch {
      return dateStr
    }
  }

  const getLatestReportTime = () => {
    if (reports.length === 0) return 'No reports'
    const latestDate = new Date(Math.max(...reports.map(r => new Date(r.created_at).getTime())))
    if (isNaN(latestDate.getTime())) return 'as of 11:00 pm'
    return latestDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    })
  }

  const filteredReports = reports.filter((r) => {
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          r.district.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDistrict = selectedDistrict === 'All' || r.district === selectedDistrict
    return matchesSearch && matchesDistrict
  })

  // Calculations
  const reportsCount = reports.length
  const uniqueAffectedAreas = new Set(
    reports.filter((r) => r.water_level > 0).map((r) => r.title.trim().toLowerCase())
  ).size

  return (
    <AppLayout embeddedHeader scroll>
      <SafeWaveHeader showSubtitle={false} />
      <div className="rivers-page">
        <nav className="rivers-tabs" aria-label="Monitoring type">
          <button type="button" onClick={() => navigate('/rivers')}>Rivers</button>
          <button type="button" className="rivers-tabs__active">Flood</button>
          <button type="button" onClick={() => navigate('/rainfall')}>Rainfall</button>
        </nav>

        <div className="report-trigger-card" style={{ cursor: 'pointer' }} onClick={() => setIsModalOpen(true)}>
          <button type="button" className="plus-btn">+</button>
          <p className="report-trigger-text">Report your own flood</p>
        </div>

        <div className="flood-summary-row">
          <div className="summary-card card--reports">
            <span className="sum-icon" aria-hidden>🌊</span>
            <h2 className="sum-value">{reportsCount}</h2>
            <p className="sum-label">Flood Reports</p>
          </div>
          <div className="summary-card card--affected">
            <span className="sum-icon" aria-hidden>🏠</span>
            <h2 className="sum-value">{uniqueAffectedAreas}</h2>
            <p className="sum-label">Affected Areas</p>
          </div>
        </div>

        <div className="flood-reports-container">
          <div className="reports-header-bar">
            <h3 className="reports-header-title">Flood Reports</h3>
            <span className="reports-header-badge">Latest: {getLatestReportTime()}</span>
          </div>
          <div className="reports-content-body">
            <div className="search-filter-row">
              <div className="search-input-wrapper">
                <input 
                  type="text" 
                  placeholder="Search location or district..." 
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <span className="search-icon">🔍</span>
              </div>
              <button 
                type="button" 
                className="filter-btn" 
                onClick={() => {
                  setSearchQuery('')
                  setSelectedDistrict('All')
                }}
                title="Reset Filters"
              >
                ⚙️
              </button>
            </div>
            
            <div className="tags-row" style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '16px' }}>
              {['All', 'District 1', 'District 2', 'District 3', 'District 4'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDistrict(d)}
                  style={{
                    border: 'none',
                    background: selectedDistrict === d ? '#0A3C60' : '#E2E8F0',
                    color: selectedDistrict === d ? '#ffffff' : '#4A5568',
                    borderRadius: '12px',
                    padding: '6px 12px',
                    fontSize: '11px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {selectedDistrict === d ? '✓ ' : ''}{d === 'All' ? 'All Districts' : d}
                </button>
              ))}
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '24px', color: '#718096' }}>Loading flood reports...</div>
            ) : filteredReports.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '24px', color: '#718096' }}>No reports found.</div>
            ) : (
              filteredReports.map((report) => (
                <div key={report.id} className="report-item" style={{ margin: '0 0 16px 0' }}>
                  <h4 className="report-item-title">{report.title}</h4>
                  <div className="report-badges-row">
                    <span className="item-badge badge--district">{report.district}</span>
                    <span className="item-badge badge--water-level">💧 Water Level: {report.water_level}m</span>
                  </div>
                  <div className="report-details-box">
                    <div className="details-row">
                      <span className="details-icon" aria-hidden>👥</span>
                      <span className="details-label">Residences Affected</span>
                      <span className="details-number">{report.residence_affected}</span>
                    </div>
                    <div className="details-row">
                      <span className="details-icon" aria-hidden>🏠</span>
                      <span className="details-label">Homes Affected</span>
                      <span className="details-number">{report.homes_affected}</span>
                    </div>
                    <div style={{ fontSize: '10px', color: '#a0aec0', marginTop: '6px', textAlign: 'right' }}>
                      Reported: {formatDate(report.created_at)}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Report Flood Modal Dialog */}
      {isModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0, 0, 0, 0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px',
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '24px',
            width: '100%',
            maxWidth: '400px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, color: '#0B2B5C', fontSize: '18px', fontWeight: 700 }}>Report Flood</h3>
              <button 
                type="button"
                onClick={() => setIsModalOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#888' }}
              >
                ✕
              </button>
            </div>
            
            {modalError && (
              <div style={{ background: '#FFF5F5', color: '#C92A2A', border: '1px solid #FFA8A8', borderRadius: '12px', padding: '10px', fontSize: '12px', textAlign: 'center', fontWeight: 600 }}>
                {modalError}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#4A5568' }}>Area / Location Title</label>
              <input 
                type="text" 
                placeholder="e.g. Riverside Park, Brgy. Sta. Cruz" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E0', outline: 'none', fontSize: '13px' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#4A5568' }}>District</label>
              <select 
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E0', outline: 'none', fontSize: '13px', background: '#fff' }}
              >
                <option value="District 1">District 1</option>
                <option value="District 2">District 2</option>
                <option value="District 3">District 3</option>
                <option value="District 4">District 4</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#4A5568' }}>Water Level (meters)</label>
              <input 
                type="number" 
                step="0.1"
                placeholder="e.g. 2.5" 
                value={waterLevel}
                onChange={(e) => setWaterLevel(e.target.value)}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E0', outline: 'none', fontSize: '13px' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '11px', fontWeight: 600, color: '#4A5568' }}>Residences Affected</label>
                <input 
                  type="number" 
                  placeholder="e.g. 500" 
                  value={residenceAffected}
                  onChange={(e) => setResidenceAffected(e.target.value)}
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E0', outline: 'none', fontSize: '13px', width: '100%' }}
                />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '11px', fontWeight: 600, color: '#4A5568' }}>Homes Affected</label>
                <input 
                  type="number" 
                  placeholder="e.g. 150" 
                  value={homesAffected}
                  onChange={(e) => setHomesAffected(e.target.value)}
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E0', outline: 'none', fontSize: '13px', width: '100%' }}
                />
              </div>
            </div>

            <button 
              type="button"
              onClick={handleSubmitReport}
              disabled={modalLoading}
              style={{
                background: '#0B2B5C',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                padding: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                marginTop: '8px',
                fontSize: '14px',
                opacity: modalLoading ? 0.7 : 1
              }}
            >
              {modalLoading ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </div>
      )}
    </AppLayout>
  )
}
