import { useState, useCallback, useRef, useEffect } from 'react'
import { search } from '../api'

function debounce(fn, delay) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

export default function SearchableInput({ placeholder, entityType, onSelect, value, onChange }) {
  const [suggestions, setSuggestions] = useState([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const wrapperRef = useRef(null)

  const debouncedSearch = useCallback(
    debounce(async (q) => {
      if (!q.trim() || selectedId) {
        setSuggestions([])
        return
      }
      try {
        const res = await search(q)
        setSuggestions(res.data[entityType] || [])
        setShowDropdown(true)
      } catch {
        setSuggestions([])
      }
    }, 300),
    [entityType, selectedId]
  )

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleChange = (e) => {
    const v = e.target.value
    onChange(v)
    setSelectedId(null)
    onSelect(null)
    debouncedSearch(v)
  }

  const handleSelect = (item) => {
    const name = item.name || item.title
    onChange(name)
    setSelectedId(item.id)
    onSelect(item.id)
    setSuggestions([])
    setShowDropdown(false)
  }

  const labelKey = entityType === 'works' ? 'title' : 'name'
  const kanaKey = entityType === 'works' ? 'title_kana' : 'name_kana'

  return (
    <div className="relative" ref={wrapperRef}>
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={handleChange}
          onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
          placeholder={placeholder}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 pr-8"
        />
        {selectedId && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500 text-sm">✓</span>
        )}
      </div>
      {showDropdown && suggestions.length > 0 && (
        <ul className="absolute z-50 w-full bg-white border border-gray-200 rounded-lg shadow-lg mt-1 max-h-48 overflow-y-auto">
          {suggestions.map((item) => (
            <li
              key={item.id}
              onMouseDown={() => handleSelect(item)}
              className="px-4 py-2 cursor-pointer hover:bg-indigo-50 flex flex-col"
            >
              <span className="text-sm font-medium text-gray-800">{item[labelKey]}</span>
              <span className="text-xs text-gray-400">{item[kanaKey]}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
