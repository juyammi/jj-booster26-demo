import React from 'react'

interface Props {
  status: 'all' | 'live' | 'stopped'
  counts: { all: number; live: number; stopped: number }
  onChange: (status: 'all' | 'live' | 'stopped') => void
}

export default function StatusTabs({ status, counts, onChange }: Props): React.ReactElement {
  const tabs: { key: 'all' | 'live' | 'stopped'; label: string }[] = [
    { key: 'all', label: '전체' },
    { key: 'live', label: '라이브 중' },
    { key: 'stopped', label: '중단' },
  ]

  return (
    <div className="status-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          className={`status-tab${status === tab.key ? ' active' : ''}`}
          onClick={() => onChange(tab.key)}
        >
          {tab.label}
          <span className="tab-count">{counts[tab.key]}</span>
        </button>
      ))}
    </div>
  )
}
