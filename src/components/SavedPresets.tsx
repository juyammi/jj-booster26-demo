import React, { useState } from 'react'
import type { SavedFilter } from '../types.ts'

interface Props {
  presets: SavedFilter[]
  activeId: string | null
  onSelect: (preset: SavedFilter) => void
  onDelete: (id: string) => void
  onAdd: (name: string) => void
}

export default function SavedPresets({
  presets,
  activeId,
  onSelect,
  onDelete,
  onAdd,
}: Props): React.ReactElement {
  const [showModal, setShowModal] = useState(false)
  const [name, setName] = useState('')

  const handleAdd = () => {
    if (name.trim()) {
      onAdd(name.trim())
      setName('')
      setShowModal(false)
    }
  }

  return (
    <>
      <div className="saved-presets">
        {presets.map((p) => (
          <button
            key={p.id}
            className={`preset-chip${activeId === p.id ? ' active' : ''}`}
            onClick={() => onSelect(p)}
          >
            {p.name}
            {!p.isDefault && (
              <span
                className="chip-close"
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete(p.id)
                }}
              >
                ✕
              </span>
            )}
          </button>
        ))}
        <button className="add-preset-btn" onClick={() => setShowModal(true)}>
          + 현재 필터 저장
        </button>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>필터 프리셋 저장</h3>
            <input
              type="text"
              placeholder="프리셋 이름을 입력하세요"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              autoFocus
            />
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowModal(false)}>
                취소
              </button>
              <button className="btn-primary" onClick={handleAdd}>
                저장
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
