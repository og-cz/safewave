export function WeatherWidget() {
  return (
    <div className="weather-widget">
      <div className="weather-widget__header">
        <div className="weather-widget__icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.5 19c2.5 0 4.5-2 4.5-4.5S20 10 17.5 10c-.3 0-.6 0-.9.1A7.5 7.5 0 1 0 4.2 14c.2.5.5.9.8 1.3"></path>
            <path d="M8 18h.01M12 20h.01M16 18h.01"></path>
          </svg>
        </div>
        <div>
          <div className="weather-widget__location">Metro Manila</div>
          <div className="weather-widget__warning">Heavy Rain Warning</div>
        </div>
      </div>
      <div className="weather-widget__stats">
        <div className="weather-widget__stat">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path></svg>
          26°C
        </div>
        <div className="weather-widget__stat">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"></path></svg>
          18km/h
        </div>
        <div className="weather-widget__stat">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 19v2M12 19v2M16 19v2M8 13v2M12 13v2M16 13v2M4 8h16a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4z"></path></svg>
          42mm
        </div>
      </div>
    </div>
  )
}
