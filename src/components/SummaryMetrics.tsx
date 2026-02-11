import React from 'react'

interface Props {
  spend: number
  conversionCost: number
  conversions: number
  revenue: number
}

function formatKRW(v: number): string {
  if (v >= 1_000_000) {
    return `${(v / 10_000).toLocaleString('ko-KR')}만원`
  }
  return `${v.toLocaleString('ko-KR')}원`
}

export default function SummaryMetrics({ spend, conversionCost, conversions, revenue }: Props): React.ReactElement {
  return (
    <div className="summary-metrics">
      <div className="metric-card">
        <div className="metric-label">지출액</div>
        <div className="metric-value">{formatKRW(spend)}</div>
      </div>
      <div className="metric-card">
        <div className="metric-label">전환단가</div>
        <div className="metric-value">{conversions > 0 ? formatKRW(conversionCost) : '-'}</div>
      </div>
      <div className="metric-card">
        <div className="metric-label">전환수</div>
        <div className="metric-value">{conversions.toLocaleString('ko-KR')}건</div>
      </div>
      <div className="metric-card">
        <div className="metric-label">수익</div>
        <div className={`metric-value${revenue > 0 ? ' positive' : ''}`}>
          {formatKRW(revenue)}
        </div>
      </div>
    </div>
  )
}
