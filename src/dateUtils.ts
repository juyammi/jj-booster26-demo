import type { DatePreset, DatePref } from './types.ts'

export function getPresetRange(preset: DatePreset): { start: Date; end: Date } {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const end = new Date(today)
  const start = new Date(today)

  switch (preset) {
    case '오늘':
      break
    case '어제':
      start.setDate(start.getDate() - 1)
      end.setDate(end.getDate() - 1)
      break
    case '이번 주': {
      const day = today.getDay()
      const diff = day === 0 ? 6 : day - 1
      start.setDate(today.getDate() - diff)
      break
    }
    case '지난 주': {
      const day = today.getDay()
      const diff = day === 0 ? 6 : day - 1
      start.setDate(today.getDate() - diff - 7)
      end.setDate(today.getDate() - diff - 1)
      break
    }
    case '최근 7일':
      start.setDate(today.getDate() - 6)
      break
    case '최근 30일':
      start.setDate(today.getDate() - 29)
      break
    case '이번 달':
      start.setDate(1)
      break
    case '지난 달':
      start.setDate(1)
      start.setMonth(start.getMonth() - 1)
      end.setDate(0)
      break
  }
  return { start, end }
}

export function formatDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}.${m}.${day}`
}

export function daysBetween(a: Date, b: Date): number {
  return Math.round(Math.abs(b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24)) + 1
}

export function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
}

export function isInRange(d: Date, start: Date, end: Date): boolean {
  const t = d.getTime()
  return t >= start.getTime() && t <= end.getTime()
}

export function shiftRange(
  start: Date,
  end: Date,
  direction: 'prev' | 'next'
): { start: Date; end: Date } {
  const days = daysBetween(start, end)
  const mult = direction === 'prev' ? -1 : 1
  const newStart = new Date(start)
  newStart.setDate(newStart.getDate() + days * mult)
  const newEnd = new Date(end)
  newEnd.setDate(newEnd.getDate() + days * mult)
  return { start: newStart, end: newEnd }
}

const STORAGE_KEY = 'wepick_date_pref'

export function loadDatePref(): DatePref {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) as DatePref : {}
  } catch {
    return {}
  }
}

export function saveDatePref(page: string, preset: string): void {
  const pref = loadDatePref()
  pref[page] = preset
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pref))
}

export function clearDatePref(page: string): void {
  const pref = loadDatePref()
  delete pref[page]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pref))
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

export function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay()
}
