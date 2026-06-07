interface DistrictRisk {
  name: string;
  level: 'HIGH' | 'CRITICAL' | 'MOD' | 'LOW' | 'NORMAL';
  className: string;
}

export function FloodRiskList({ districts }: { districts: DistrictRisk[] }) {
  return (
    <div className="flood-risk-list">
      {districts.map((d) => (
        <div key={d.name} className="flood-risk-item">
          <span className="flood-risk-item__name">{d.name}</span>
          <span className={`flood-risk-item__level ${d.className}`}>{d.level}</span>
        </div>
      ))}
    </div>
  )
}
