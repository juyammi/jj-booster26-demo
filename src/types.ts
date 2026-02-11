export interface Campaign {
  id: string
  name: string
  advertiser: string
  product: string
  medium: string
  category: string[]
  status: 'live' | 'stopped'
  apiStatus: 'ON' | 'OFF'
  internalSetting: string
  spend: number
  conversionCost: number
  conversions: number
  revenue: number
}

export interface FilterState {
  dateRange: { start: Date; end: Date }
  savedFilters: SavedFilter[]
  campaignStatus: 'all' | 'live' | 'stopped'
  advertisers: string[]
  products: string[]
  media: string[]
  categories: string[]
  searchKeyword: string
}

export interface SavedFilter {
  id: string
  name: string
  dateRange: { start: Date; end: Date }
  isDefault?: boolean
}

export type DatePreset =
  | '오늘'
  | '어제'
  | '이번 주'
  | '지난 주'
  | '최근 7일'
  | '최근 30일'
  | '이번 달'
  | '지난 달'

export interface DatePref {
  [page: string]: string
}
