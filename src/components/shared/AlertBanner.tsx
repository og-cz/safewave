export function AlertBanner() {
  return (
    <div className="alert-banner" aria-label="Alert Banner">
      <div className="alert-banner__content">
        <div className="alert-banner__icon">!</div>
        <span>RED ALERT — Marikina River +1.2m in 3hrs</span>
      </div>
      <button className="alert-banner__close" aria-label="Close Alert">×</button>
    </div>
  )
}
