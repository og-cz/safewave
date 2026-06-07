import type { ReactNode } from 'react'
import { AppLayout } from '../../components/mobile/MobileLayout'
import { SafeWaveHeader } from '../../components/shared/SafeWaveHeader'
import '../styles/preparation.css'

const beforeItems = [
  {
    text: (
      <>
        <strong>Prepare GO-Bag:</strong> Documents, Meds, 3-Day Supply
      </>
    ),
    tag: 'SUPPLIES',
    cls: 'tag-supplies',
  },
  { text: "Know your Barangay's flood zone level", tag: 'COMMUNITY', cls: 'tag-community' },
  { text: 'Save emergency hotline: 911 / 8911-1406', tag: 'COMMUNICATION', cls: 'tag-comm' },
  { text: 'Identify 3 nearest evacuation centers', tag: 'PLANNING', cls: 'tag-planning' },
]

const duringItems = [
  { text: 'Enable iConnect push notifications', tag: 'APP SETUP', cls: 'tag-app' },
  { text: 'Charge all devices, power bank', tag: 'COMUNICATION', cls: 'tag-comm' },
  { text: 'Move valuables to higher floors', tag: 'PROPERTY', cls: 'tag-property' },
]

export function PreparationPage() {
  return (
    <AppLayout embeddedHeader scroll>
      <SafeWaveHeader showSubtitle={false} />
      <div className="prep-page">
        <h2 className="prep-title">Preparation and Readiness Checklist</h2>
        <div className="prep-readiness">
          <h4>Your Readiness</h4>
          <p>10 of 12 complete • 80 %</p>
        </div>
        <div className="prep-progress">
          <div className="prep-progress__bar" />
        </div>
        <div className="prep-columns">
          <div className="prep-col">
            <h3>BEFORE</h3>
            <h4>Flood Season</h4>
            {beforeItems.map((item) => (
              <CheckItem key={item.tag} {...item} />
            ))}
          </div>
          <div className="prep-col">
            <h3>DURING</h3>
            <h4>Flood Season</h4>
            {duringItems.map((item) => (
              <CheckItem key={item.tag} {...item} />
            ))}
          </div>
        </div>
        <div className="prep-custom">Create your own personal checklist</div>
      </div>
    </AppLayout>
  )
}

function CheckItem({
  text,
  tag,
  cls,
}: {
  text: ReactNode
  tag: string
  cls: string
}) {
  return (
    <div className="prep-item">
      <span className="prep-item__check" aria-hidden />
      <div>
        <div className="prep-item__text">{text}</div>
        <span className={`prep-tag ${cls}`}>{tag}</span>
      </div>
    </div>
  )
}
