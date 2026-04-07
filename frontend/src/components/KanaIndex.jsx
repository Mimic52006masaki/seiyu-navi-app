import { useState } from 'react'

const KANA_ROWS = [
  { label: 'あ行', chars: 'あいうえお' },
  { label: 'か行', chars: 'かきくけこがぎぐげご' },
  { label: 'さ行', chars: 'さしすせそざじずぜぞ' },
  { label: 'た行', chars: 'たちつてとだぢづでど' },
  { label: 'な行', chars: 'なにぬねの' },
  { label: 'は行', chars: 'はひふへほばびぶべぼぱぴぷぺぽ' },
  { label: 'ま行', chars: 'まみむめも' },
  { label: 'や行', chars: 'やゆよ' },
  { label: 'ら行', chars: 'らりるれろ' },
  { label: 'わ行', chars: 'わをん' },
]

function groupByKana(items, kanaKey) {
  const groups = KANA_ROWS.map(({ label, chars }) => ({
    label,
    chars,
    items: [],
  }))
  const others = { label: 'その他', items: [] }

  for (const item of items) {
    const first = (item[kanaKey] || '').charAt(0)
    const row = groups.find((g) => g.chars.includes(first))
    if (row) {
      row.items.push(item)
    } else {
      others.items.push(item)
    }
  }

  for (const group of groups) {
    group.items.sort((a, b) => (a[kanaKey] || '').localeCompare(b[kanaKey] || '', 'ja'))
  }
  others.items.sort((a, b) => (a[kanaKey] || '').localeCompare(b[kanaKey] || '', 'ja'))

  const result = groups.filter((g) => g.items.length > 0)
  if (others.items.length > 0) result.push(others)
  return result
}

function KanaGroup({ label, items, open, onToggle, gridClass, renderItem }) {
  return (
    <div className="mb-6">
      <button
        onClick={onToggle}
        className="flex items-center gap-2 w-full text-left mb-3"
      >
        <span className="text-indigo-600 text-sm font-bold w-4">
          {open ? '▼' : '▶'}
        </span>
        <span className="font-semibold text-gray-700">{label}</span>
        <span className="text-xs text-gray-400 ml-1">({items.length}件)</span>
        <span className="flex-1 border-b border-gray-200 ml-2" />
      </button>
      {open && <div className={gridClass}>{items.map(renderItem)}</div>}
    </div>
  )
}

export default function KanaIndex({ items, kanaKey, renderItem, gridClass }) {
  const groups = groupByKana(items, kanaKey)
  const [openMap, setOpenMap] = useState(() =>
    Object.fromEntries(groups.map((g) => [g.label, false]))
  )

  const toggle = (label) =>
    setOpenMap((m) => ({ ...m, [label]: !m[label] }))

  return (
    <div>
      {groups.map((g) => (
        <KanaGroup
          key={g.label}
          label={g.label}
          items={g.items}
          open={openMap[g.label] ?? true}
          onToggle={() => toggle(g.label)}
          gridClass={gridClass}
          renderItem={renderItem}
        />
      ))}
    </div>
  )
}
