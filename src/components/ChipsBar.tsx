import React from 'react'

interface ChipData {
  type: string
  label: string
  value: string
}

interface Props {
  chips: ChipData[]
  onRemove: (type: string, value: string) => void
  onReset: () => void
}

export default function ChipsBar({ chips, onRemove, onReset }: Props): React.ReactElement | null {
  if (chips.length === 0) return null

  return (
    <div className="chips-bar">
      <span className="chips-bar-label">적용 필터</span>
      {chips.map((chip, i) => (
        <span key={`${chip.type}-${chip.value}-${i}`} className="filter-chip">
          <span style={{ color: '#64748b', fontSize: 11 }}>{chip.label}:</span>
          {chip.value}
          <span className="chip-x" onClick={() => onRemove(chip.type, chip.value)}>
            ✕
          </span>
        </span>
      ))}
      <button className="reset-all-btn" onClick={onReset}>
        전체 초기화
      </button>
    </div>
  )
}
