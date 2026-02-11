import React, { useState, useMemo } from 'react'
import { advertisers, products, media, advertiserCategories } from '../mockData.ts'

interface Props {
  selectedAdvertisers: string[]
  selectedProducts: string[]
  selectedMedia: string[]
  selectedCategories: string[]
  onAdvertisersChange: (v: string[]) => void
  onProductsChange: (v: string[]) => void
  onMediaChange: (v: string[]) => void
  onCategoriesChange: (v: string[]) => void
  onToast: (msg: string) => void
}

export default function FilterGrid({
  selectedAdvertisers,
  selectedProducts,
  selectedMedia,
  selectedCategories,
  onAdvertisersChange,
  onProductsChange,
  onMediaChange,
  onCategoriesChange,
  onToast,
}: Props): React.ReactElement {
  const [advSearch, setAdvSearch] = useState('')
  const [catSearch, setCatSearch] = useState('')

  const filteredAdvertisers = useMemo(() => {
    if (!advSearch) return advertisers
    return advertisers.filter((a) => a.includes(advSearch))
  }, [advSearch])

  const categoryData = useMemo(() => {
    if (selectedAdvertisers.length === 0) {
      const all: { advertiser: string; category: string }[] = []
      for (const [adv, cats] of Object.entries(advertiserCategories)) {
        for (const cat of cats) {
          all.push({ advertiser: adv, category: cat })
        }
      }
      return all
    }
    const result: { advertiser: string; category: string }[] = []
    for (const adv of selectedAdvertisers) {
      const cats = advertiserCategories[adv] ?? []
      for (const cat of cats) {
        result.push({ advertiser: adv, category: cat })
      }
    }
    return result
  }, [selectedAdvertisers])

  const filteredCategories = useMemo(() => {
    if (!catSearch) return categoryData
    return categoryData.filter((c) => c.category.includes(catSearch))
  }, [categoryData, catSearch])

  const groupedCategories = useMemo(() => {
    const groups: Record<string, string[]> = {}
    for (const { advertiser, category } of filteredCategories) {
      if (!groups[advertiser]) groups[advertiser] = []
      groups[advertiser].push(category)
    }
    return groups
  }, [filteredCategories])

  const handleAdvertiserToggle = (adv: string) => {
    if (selectedAdvertisers.includes(adv)) {
      const removedCats = advertiserCategories[adv] ?? []
      const newCats = selectedCategories.filter((c) => !removedCats.includes(c))
      if (newCats.length < selectedCategories.length) {
        onToast(`${adv}의 구분값이 자동 해제되었습니다.`)
      }
      onCategoriesChange(newCats)
      onAdvertisersChange(selectedAdvertisers.filter((a) => a !== adv))
    } else {
      onAdvertisersChange([...selectedAdvertisers, adv])
    }
  }

  const handleProductToggle = (p: string) => {
    if (selectedProducts.includes(p)) {
      onProductsChange(selectedProducts.filter((x) => x !== p))
    } else {
      onProductsChange([...selectedProducts, p])
    }
  }

  const handleMediaToggle = (m: string) => {
    if (selectedMedia.includes(m)) {
      onMediaChange(selectedMedia.filter((x) => x !== m))
    } else {
      onMediaChange([...selectedMedia, m])
    }
  }

  const handleCategoryToggle = (c: string) => {
    if (selectedCategories.includes(c)) {
      onCategoriesChange(selectedCategories.filter((x) => x !== c))
    } else {
      onCategoriesChange([...selectedCategories, c])
    }
  }

  return (
    <div className="filter-grid">
      {/* 광고주 */}
      <div className="filter-box">
        <div className="filter-box-title">
          광고주
          <span className="count">{selectedAdvertisers.length}/{advertisers.length}</span>
        </div>
        <input
          className="filter-search"
          placeholder="검색..."
          value={advSearch}
          onChange={(e) => setAdvSearch(e.target.value)}
        />
        <div className="filter-list">
          {filteredAdvertisers.map((adv) => (
            <label key={adv} className="filter-item">
              <input
                type="checkbox"
                checked={selectedAdvertisers.includes(adv)}
                onChange={() => handleAdvertiserToggle(adv)}
              />
              <span className="filter-item-label">{adv}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 상품 */}
      <div className="filter-box">
        <div className="filter-box-title">
          상품
          <span className="count">{selectedProducts.length}/{products.length}</span>
        </div>
        <div className="filter-list">
          {products.map((p) => (
            <label key={p.name} className="filter-item">
              <input
                type="checkbox"
                checked={selectedProducts.includes(p.name)}
                onChange={() => handleProductToggle(p.name)}
              />
              <span className="filter-item-label">{p.name}</span>
              <span className="filter-item-count">{p.count}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 매체 */}
      <div className="filter-box">
        <div className="filter-box-title">
          매체
          <span className="count">{selectedMedia.length}/{media.length}</span>
        </div>
        <div className="filter-list">
          {media.map((m) => (
            <label key={m.name} className="filter-item">
              <input
                type="checkbox"
                checked={selectedMedia.includes(m.name)}
                onChange={() => handleMediaToggle(m.name)}
              />
              <span className="filter-item-label">{m.name}</span>
              <span className="filter-item-count">{m.count}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 구분 */}
      <div className="filter-box">
        <div className="filter-box-title">
          구분
          <span className="count">{selectedCategories.length}</span>
        </div>
        <input
          className="filter-search"
          placeholder="검색..."
          value={catSearch}
          onChange={(e) => setCatSearch(e.target.value)}
        />
        <div className="filter-list">
          {Object.entries(groupedCategories).map(([adv, cats]) => (
            <React.Fragment key={adv}>
              <div className="filter-group-header">{adv}</div>
              {cats.map((cat) => (
                <label key={`${adv}-${cat}`} className="filter-item">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategoryToggle(cat)}
                  />
                  <span className="filter-item-label">{cat}</span>
                </label>
              ))}
            </React.Fragment>
          ))}
          {Object.keys(groupedCategories).length === 0 && (
            <div style={{ padding: '12px 8px', color: '#94a3b8', fontSize: 12 }}>
              구분값이 없습니다
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
