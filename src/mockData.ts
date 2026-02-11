import type { Campaign } from './types.ts'

export const advertiserCategories: Record<string, string[]> = {
  '원셀의원': ['올쎄라', '코성형', '써마지'],
  '(주)다보성': ['가슴성형', '남성', '21'],
  '(주)고리치': ['1층 5만원', '국내병원'],
  '(주)셀리디': ['전적문의(AI제외)'],
  '(주)코드플레이스': [],
  '(주)프로그레스미디어': [],
}

export const advertisers = Object.keys(advertiserCategories)

export const products = [
  { name: 'CPR+', count: 113 },
  { name: 'CPA+', count: 377 },
  { name: 'CPA', count: 2100 },
]

export const media = [
  { name: '기타', count: 10 },
  { name: '네이버GFA', count: 7 },
  { name: '당근마켓', count: 167 },
  { name: '메타', count: 846 },
  { name: '유튜브', count: 273 },
  { name: '카카오', count: 613 },
]

export const campaigns: Campaign[] = [
  {
    id: 'c1',
    name: '[메타] 원셀의원_올쎄라_서울_2530여_CPA+',
    advertiser: '원셀의원',
    product: 'CPA+',
    medium: '메타',
    category: ['올쎄라'],
    status: 'live',
    apiStatus: 'ON',
    internalSetting: '캠페인 정상 운영',
    spend: 1_250_000,
    conversionCost: 25_000,
    conversions: 50,
    revenue: 3_750_000,
  },
  {
    id: 'c2',
    name: '[틱톡] (주)고리치_국내병원_전국_CPA',
    advertiser: '(주)고리치',
    product: 'CPA',
    medium: '기타',
    category: ['국내병원'],
    status: 'live',
    apiStatus: 'ON',
    internalSetting: '주간 스케줄 적용',
    spend: 870_000,
    conversionCost: 14_500,
    conversions: 60,
    revenue: 2_100_000,
  },
  {
    id: 'c3',
    name: '[메타] (주)다보성_가슴성형_서울_CPR+',
    advertiser: '(주)다보성',
    product: 'CPR+',
    medium: '메타',
    category: ['가슴성형'],
    status: 'stopped',
    apiStatus: 'OFF',
    internalSetting: '캠페인 중단',
    spend: 0,
    conversionCost: 0,
    conversions: 0,
    revenue: 0,
  },
  {
    id: 'c4',
    name: '[카카오] (주)셀리디_전적문의_전국_CPA+',
    advertiser: '(주)셀리디',
    product: 'CPA+',
    medium: '카카오',
    category: ['전적문의(AI제외)'],
    status: 'stopped',
    apiStatus: 'OFF',
    internalSetting: '캠페인 중단',
    spend: 0,
    conversionCost: 0,
    conversions: 0,
    revenue: 0,
  },
  {
    id: 'c5',
    name: '[유튜브] (주)코드플레이스_앱설치_전국_CPA',
    advertiser: '(주)코드플레이스',
    product: 'CPA',
    medium: '유튜브',
    category: [],
    status: 'live',
    apiStatus: 'ON',
    internalSetting: '캠페인 정상 운영',
    spend: 320_000,
    conversionCost: 0,
    conversions: 0,
    revenue: 0,
  },
]

export const mediumIcons: Record<string, string> = {
  '메타': '🟦',
  '카카오': '🟡',
  '유튜브': '🔴',
  '기타': '⬛',
  '네이버GFA': '🟢',
  '당근마켓': '🥕',
}
