import React from 'react'

const menuItems = [
  { icon: '📊', label: '대시보드', active: false },
  { icon: '📈', label: '성과관리', active: true },
  { icon: '📋', label: '캠페인 관리', active: false },
  { icon: '👥', label: '광고주 관리', active: false },
  { icon: '💰', label: '정산 관리', active: false },
  { icon: '⚙️', label: '설정', active: false },
]

export default function Sidebar(): React.ReactElement {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">위픽부스터</div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <a
            key={item.label}
            className={`sidebar-item${item.active ? ' active' : ''}`}
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            <span className="sidebar-item-icon">{item.icon}</span>
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  )
}
