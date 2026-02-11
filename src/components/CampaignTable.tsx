import React, { useState } from 'react'
import type { Campaign } from '../types.ts'
import { mediumIcons } from '../mockData.ts'

interface Props {
  campaigns: Campaign[]
}

function formatNum(v: number): string {
  return v.toLocaleString('ko-KR')
}

export default function CampaignTable({ campaigns }: Props): React.ReactElement {
  const [search, setSearch] = useState('')

  const filtered = campaigns.filter((c) =>
    !search || c.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="table-section">
      <div className="table-header">
        <span style={{ fontSize: 14, fontWeight: 600 }}>
          캠페인 ({filtered.length})
        </span>
        <input
          className="table-search"
          placeholder="캠페인 검색..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <table className="campaign-table">
        <thead>
          <tr>
            <th style={{ width: '40%' }}>캠페인</th>
            <th>상태</th>
            <th className="num-right">지출액</th>
            <th className="num-right">전환단가</th>
            <th className="num-right">전환수</th>
            <th className="num-right">수익</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((c) => (
            <tr key={c.id} className={c.status === 'stopped' ? 'stopped' : ''}>
              <td>
                <div className="campaign-name">
                  <span className="medium-icon">{mediumIcons[c.medium] ?? '⬜'}</span>
                  <div>
                    <div className="campaign-name-text">{c.name}</div>
                    <div className="campaign-setting">{c.internalSetting}</div>
                  </div>
                </div>
              </td>
              <td>
                <div className={`status-badge ${c.status === 'live' ? 'live' : 'stopped-badge'}`}>
                  {c.status === 'live' && <span className="pulse-dot" />}
                  {c.status === 'live' ? '라이브' : '중단'}
                </div>
                <div className={`api-status${c.apiStatus === 'ON' ? ' on' : ''}`}>
                  매체 API: {c.apiStatus}
                </div>
              </td>
              <td className="num-right">{c.spend > 0 ? `${formatNum(c.spend)}원` : '-'}</td>
              <td className="num-right">{c.conversionCost > 0 ? `${formatNum(c.conversionCost)}원` : '-'}</td>
              <td className="num-right">{c.conversions > 0 ? `${formatNum(c.conversions)}건` : '-'}</td>
              <td className="num-right">{c.revenue > 0 ? `${formatNum(c.revenue)}원` : '-'}</td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan={6} style={{ textAlign: 'center', padding: 32, color: '#94a3b8' }}>
                검색 결과가 없습니다
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
