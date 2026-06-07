import { InteractiveMap } from './InteractiveMap'

export function InteractiveMapPreview() {
  return (
    <>
      <div className="interactive-map" style={{ height: '300px', borderRadius: '20px', overflow: 'hidden' }}>
        <InteractiveMap />
      </div>
      <div className="map-legend">
        <div className="map-legend__item">
          <div className="map-legend__color" style={{ background: '#E26D5C' }} />
          High Level
        </div>
        <div className="map-legend__item">
          <div className="map-legend__color" style={{ background: '#F4A460' }} />
          Moderate Level
        </div>
        <div className="map-legend__item">
          <div className="map-legend__color" style={{ background: '#B6E196' }} />
          Normal Level
        </div>
        <div className="map-legend__item">
          <span style={{ fontSize: '12px' }}>🏢</span>
          Evacuation Center
        </div>
      </div>
    </>
  )
}

