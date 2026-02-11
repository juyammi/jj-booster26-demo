import React, { useState, useMemo, useEffect, useCallback } from 'react'
import type { SavedFilter } from './types.ts'
import { getPresetRange, loadDatePref } from './dateUtils.ts'
import type { DatePreset } from './types.ts'
import { campaigns as allCampaigns } from './mockData.ts'
import Sidebar from './components/Sidebar.tsx'
import DateRangePicker from './components/DateRangePicker.tsx'
import SavedPresets from './components/SavedPresets.tsx'
import StatusTabs from './components/StatusTabs.tsx'
import FilterGrid from './components/FilterGrid.tsx'
import ChipsBar from './components/ChipsBar.tsx'
import SummaryMetrics from './components/SummaryMetrics.tsx'
import CampaignTable from './components/CampaignTable.tsx'

function getInitialDateRange(): { start: Date; end: Date } {
  const pref = loadDatePref()
  const saved = pref['성과관리'] as DatePreset | undefined
  if (saved) {
    return getPresetRange(saved)
  }
  return getPresetRange('최근 7일')
}

const defaultPresets: SavedFilter[] = [
  { id: 'p1', name: '최근 7일', dateRange: getPresetRange('최근 7일'), isDefault: true },
  { id: 'p2', name: '최근 1개월', dateRange: getPresetRange('최근 30일'), isDefault: true },
  { id: 'p3', name: '최근 3개월', dateRange: { start: (() => { const d = new Date(); d.setMonth(d.getMonth() - 3); return d })(), end: new Date() }, isDefault: true },
]

export default function App(): React.ReactElement {
  const [dateRange, setDateRange] = useState(getInitialDateRange)
  const [presets, setPresets] = useState<SavedFilter[]>(defaultPresets)
  const [activePresetId, setActivePresetId] = useState<string | null>(null)
  const [campaignStatus, setCampaignStatus] = useState<'all' | 'live' | 'stopped'>('all')
  const [selectedAdvertisers, setSelectedAdvertisers] = useState<string[]>([])
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])
  const [selectedMedia, setSelectedMedia] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const handleDateChange = useCallback((start: Date, end: Date) => {
    setDateRange({ start, end })
    setActivePresetId(null)
  }, [])

  const handlePresetSelect = useCallback((preset: SavedFilter) => {
    setDateRange({ start: new Date(preset.dateRange.start), end: new Date(preset.dateRange.end) })
    setActivePresetId(preset.id)
  }, [])

  const handlePresetDelete = useCallback((id: string) => {
    setPresets((prev) => prev.filter((p) => p.id !== id))
    if (activePresetId === id) setActivePresetId(null)
  }, [activePresetId])

  const handlePresetAdd = useCallback((name: string) => {
    const newPreset: SavedFilter = {
      id: `p-${Date.now()}`,
      name,
      dateRange: { ...dateRange },
    }
    setPresets((prev) => [...prev, newPreset])
  }, [dateRange])

  const filteredCampaigns = useMemo(() => {
    return allCampaigns.filter((c) => {
      if (campaignStatus === 'live' && c.status !== 'live') return false
      if (campaignStatus === 'stopped' && c.status !== 'stopped') return false
      if (selectedAdvertisers.length > 0 && !selectedAdvertisers.includes(c.advertiser)) return false
      if (selectedProducts.length > 0 && !selectedProducts.includes(c.product)) return false
      if (selectedMedia.length > 0 && !selectedMedia.includes(c.medium)) return false
      if (selectedCategories.length > 0 && !c.category.some((cat) => selectedCategories.includes(cat))) return false
      return true
    })
  }, [campaignStatus, selectedAdvertisers, selectedProducts, selectedMedia, selectedCategories])

  const statusCounts = useMemo(() => ({
    all: allCampaigns.length,
    live: allCampaigns.filter((c) => c.status === 'live').length,
    stopped: allCampaigns.filter((c) => c.status === 'stopped').length,
  }), [])

  const metrics = useMemo(() => {
    const spend = filteredCampaigns.reduce((sum, c) => sum + c.spend, 0)
    const conversions = filteredCampaigns.reduce((sum, c) => sum + c.conversions, 0)
    const revenue = filteredCampaigns.reduce((sum, c) => sum + c.revenue, 0)
    const conversionCost = conversions > 0 ? Math.round(spend / conversions) : 0
    return { spend, conversionCost, conversions, revenue }
  }, [filteredCampaigns])

  const chips = useMemo(() => {
    const result: { type: string; label: string; value: string }[] = []
    for (const a of selectedAdvertisers) result.push({ type: 'advertiser', label: '광고주', value: a })
    for (const p of selectedProducts) result.push({ type: 'product', label: '상품', value: p })
    for (const m of selectedMedia) result.push({ type: 'medium', label: '매체', value: m })
    for (const c of selectedCategories) result.push({ type: 'category', label: '구분', value: c })
    return result
  }, [selectedAdvertisers, selectedProducts, selectedMedia, selectedCategories])

  const handleChipRemove = useCallback((type: string, value: string) => {
    switch (type) {
      case 'advertiser':
        setSelectedAdvertisers((prev) => prev.filter((v) => v !== value))
        break
      case 'product':
        setSelectedProducts((prev) => prev.filter((v) => v !== value))
        break
      case 'medium':
        setSelectedMedia((prev) => prev.filter((v) => v !== value))
        break
      case 'category':
        setSelectedCategories((prev) => prev.filter((v) => v !== value))
        break
    }
  }, [])

  const handleReset = useCallback(() => {
    setSelectedAdvertisers([])
    setSelectedProducts([])
    setSelectedMedia([])
    setSelectedCategories([])
    setCampaignStatus('all')
  }, [])

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="top-bar" />
        <div className="page-header">
          <h1 className="page-title">성과관리</h1>
        </div>

        <div className="filter-section">
          <DateRangePicker
            start={dateRange.start}
            end={dateRange.end}
            onChange={handleDateChange}
          />

          <SavedPresets
            presets={presets}
            activeId={activePresetId}
            onSelect={handlePresetSelect}
            onDelete={handlePresetDelete}
            onAdd={handlePresetAdd}
          />

          <StatusTabs
            status={campaignStatus}
            counts={statusCounts}
            onChange={setCampaignStatus}
          />

          <FilterGrid
            selectedAdvertisers={selectedAdvertisers}
            selectedProducts={selectedProducts}
            selectedMedia={selectedMedia}
            selectedCategories={selectedCategories}
            onAdvertisersChange={setSelectedAdvertisers}
            onProductsChange={setSelectedProducts}
            onMediaChange={setSelectedMedia}
            onCategoriesChange={setSelectedCategories}
            onToast={setToast}
          />
        </div>

        <ChipsBar
          chips={chips}
          onRemove={handleChipRemove}
          onReset={handleReset}
        />

        <SummaryMetrics {...metrics} />

        <CampaignTable campaigns={filteredCampaigns} />
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
