import { useState, useEffect, useCallback } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

function debounce(fn, delay) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

export default function SearchBar() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [value, setValue] = useState(searchParams.get('q') || '')

  const debouncedNavigate = useCallback(
    debounce((q) => {
      if (q.trim()) {
        navigate(`/search?q=${encodeURIComponent(q.trim())}`)
      }
    }, 300),
    [navigate]
  )

  useEffect(() => {
    setValue(searchParams.get('q') || '')
  }, [searchParams])

  const handleChange = (e) => {
    setValue(e.target.value)
    debouncedNavigate(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim()) {
      navigate(`/search?q=${encodeURIComponent(value.trim())}`)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex-1 max-w-xl">
      <input
        type="search"
        value={value}
        onChange={handleChange}
        placeholder="声優・キャラ・作品を検索..."
        className="w-full px-4 py-2 rounded-full border border-indigo-400 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/15 text-white placeholder:text-indigo-200"
      />
    </form>
  )
}
