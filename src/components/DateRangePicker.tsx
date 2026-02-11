import React, { useState, useCallback } from 'react'
import type { DatePreset } from '../types.ts'
import {
  formatDate,
  daysBetween,
  isSameDay,
  isInRange,
  shiftRange,
  getPresetRange,
  getDaysInMonth,
  getFirstDayOfMonth,
  loadDatePref,
  saveDatePref,
  clearDatePref,
} from '../dateUtils.ts'

const presets: DatePreset[] = [
  '오늘', '어제', '이번 주', '지난 주',
  '최근 7일', '최근 30일', '이번 달', '지난 달',
]

interface Props {
  start: Date
  end: Date
  onChange: (start: Date, end: Date) => void
}

export default function DateRangePicker({ start, end, onChange }: Props): React.ReactElement {
  const [open, setOpen] = useState(false)
  const [tempStart, setTempStart] = useState<Date | null>(null)
  const [tempEnd, setTempEnd] = useState<Date | null>(null)
  const [activePreset, setActivePreset] = useState<DatePreset | null>(null)
  const [setAsDefault, setSetAsDefault] = useState(false)

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [leftMonth, setLeftMonth] = useState(() => {
    const d = new Date(start)
    return { year: d.getFullYear(), month: d.getMonth() }
  })

  const rightMonth = {
    year: leftMonth.month === 11 ? leftMonth.year + 1 : leftMonth.year,
    month: (leftMonth.month + 1) % 12,
  }

  const handleOpen = useCallback(() => {
    setTempStart(new Date(start))
    setTempEnd(new Date(end))
    setActivePreset(null)
    setSetAsDefault(false)
    const pref = loadDatePref()
    if (pref['성과관리']) {
      setSetAsDefault(true)
    }
    setLeftMonth({ year: start.getFullYear(), month: start.getMonth() })
    setOpen(true)
  }, [start, end])

  const handlePreset = (preset: DatePreset) => {
    const range = getPresetRange(preset)
    setTempStart(range.start)
    setTempEnd(range.end)
    setActivePreset(preset)
    setLeftMonth({ year: range.start.getFullYear(), month: range.start.getMonth() })
  }

  const handleDayClick = (d: Date) => {
    if (!tempStart || (tempStart && tempEnd)) {
      setTempStart(d)
      setTempEnd(null)
      setActivePreset(null)
    } else {
      if (d < tempStart) {
        setTempEnd(new Date(tempStart))
        setTempStart(d)
      } else {
        setTempEnd(d)
      }
      setActivePreset(null)
    }
  }

  const handleConfirm = () => {
    if (tempStart && tempEnd) {
      onChange(tempStart, tempEnd)
      if (setAsDefault && activePreset) {
        saveDatePref('성과관리', activePreset)
      } else if (!setAsDefault) {
        clearDatePref('성과관리')
      }
      setOpen(false)
    }
  }

  const handlePrev = () => {
    const shifted = shiftRange(start, end, 'prev')
    onChange(shifted.start, shifted.end)
  }

  const handleNext = () => {
    const shifted = shiftRange(start, end, 'next')
    onChange(shifted.start, shifted.end)
  }

  const navMonth = (dir: -1 | 1) => {
    setLeftMonth((prev) => {
      let m = prev.month + dir
      let y = prev.year
      if (m < 0) { m = 11; y-- }
      if (m > 11) { m = 0; y++ }
      return { year: y, month: m }
    })
  }

  const selStart = tempStart ?? start
  const selEnd = tempEnd ?? end

  const renderMonth = (year: number, month: number) => {
    const daysInMonth = getDaysInMonth(year, month)
    const firstDay = getFirstDayOfMonth(year, month)
    const weekdays = ['일', '월', '화', '수', '목', '금', '토']
    const cells: React.ReactElement[] = []

    for (let i = 0; i < firstDay; i++) {
      cells.push(<div key={`e-${i}`} className="calendar-day empty" />)
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d)
      const isToday = isSameDay(date, today)
      const isStart = selStart && isSameDay(date, selStart)
      const isEnd = selEnd && isSameDay(date, selEnd)
      const inRange = selStart && selEnd && isInRange(date, selStart, selEnd)

      const classes = [
        'calendar-day',
        isToday && 'today',
        isStart && 'selected-start',
        isEnd && 'selected-end',
        inRange && 'in-range',
      ].filter(Boolean).join(' ')

      cells.push(
        <button
          key={d}
          className={classes}
          onClick={() => handleDayClick(date)}
        >
          {d}
        </button>
      )
    }

    const monthNames = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월']

    return (
      <div className="calendar-month">
        <div className="calendar-month-header">
          <span className="calendar-month-title">
            {year}년 {monthNames[month]}
          </span>
        </div>
        <div className="calendar-weekdays">
          {weekdays.map((w) => (
            <div key={w} className="calendar-weekday">{w}</div>
          ))}
        </div>
        <div className="calendar-days">{cells}</div>
      </div>
    )
  }

  return (
    <div className="date-range-wrapper">
      <button className="date-nav-btn" onClick={handlePrev} title="이전 기간">
        ‹
      </button>
      <button className="date-range-bar" onClick={handleOpen}>
        <span className="icon">📅</span>
        <span>{formatDate(start)} ~ {formatDate(end)}</span>
        <span className="days">({daysBetween(start, end)}일)</span>
      </button>
      <button className="date-nav-btn" onClick={handleNext} title="다음 기간">
        ›
      </button>

      {open && (
        <div className="calendar-overlay" onClick={() => setOpen(false)}>
          <div className="calendar-popup" onClick={(e) => e.stopPropagation()}>
            <div className="calendar-presets">
              {presets.map((p) => (
                <button
                  key={p}
                  className={`preset-btn${activePreset === p ? ' active' : ''}`}
                  onClick={() => handlePreset(p)}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="calendar-main">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <button className="calendar-nav-btn" onClick={() => navMonth(-1)}>‹</button>
                <div style={{ flex: 1 }} />
                <button className="calendar-nav-btn" onClick={() => navMonth(1)}>›</button>
              </div>
              <div className="calendars-row">
                {renderMonth(leftMonth.year, leftMonth.month)}
                {renderMonth(rightMonth.year, rightMonth.month)}
              </div>
              <div className="calendar-footer">
                <div className="calendar-footer-info">
                  {selStart && selEnd ? (
                    <>
                      <strong>{formatDate(selStart)}</strong> ~ <strong>{formatDate(selEnd)}</strong>
                      {' '}({daysBetween(selStart, selEnd)}일)
                    </>
                  ) : selStart ? (
                    <>종료일을 선택하세요</>
                  ) : (
                    <>시작일을 선택하세요</>
                  )}
                </div>
                <div className="calendar-footer-actions">
                  <label className="default-check">
                    <input
                      type="checkbox"
                      checked={setAsDefault}
                      onChange={(e) => setSetAsDefault(e.target.checked)}
                    />
                    기본값으로 설정
                  </label>
                  <button
                    className="btn-confirm"
                    onClick={handleConfirm}
                    disabled={!tempStart || !tempEnd}
                  >
                    선택완료
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
