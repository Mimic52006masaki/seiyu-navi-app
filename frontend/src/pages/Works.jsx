import { useEffect, useState } from 'react'
import { getWorks } from '../api'
import WorkCard from '../components/WorkCard'
import KanaIndex from '../components/KanaIndex'

export default function Works() {
  const [works, setWorks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getWorks()
      .then(setWorks)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="text-center py-20 text-gray-400">読み込み中...</div>

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">作品一覧</h1>
      <KanaIndex
        items={works}
        kanaKey="title_kana"
        renderItem={(w) => <WorkCard key={w.id} work={w} />}
        gridClass="grid grid-cols-2 sm:grid-cols-5 gap-3"
      />
    </main>
  )
}
