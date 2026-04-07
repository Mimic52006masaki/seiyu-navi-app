import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { search } from '../api'
import VoiceActorCard from '../components/VoiceActorCard'
import CharacterCard from '../components/CharacterCard'
import WorkCard from '../components/WorkCard'

export default function Search() {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const [results, setResults] = useState({ voice_actors: [], works: [], characters: [] })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!q.trim()) return
    setLoading(true)
    search(q)
      .then((r) => setResults(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [q])

  if (!q.trim()) {
    return <div className="text-center py-20 text-gray-400">検索ワードを入力してください</div>
  }

  const total = results.voice_actors.length + results.works.length + results.characters.length

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-xl font-bold text-gray-700 mb-6">
        「{q}」の検索結果 {!loading && <span className="text-gray-400 font-normal text-base">({total}件)</span>}
      </h1>

      {loading && <div className="text-center py-20 text-gray-400">検索中...</div>}

      {!loading && total === 0 && (
        <div className="text-center py-20 text-gray-400">該当する結果が見つかりませんでした</div>
      )}

      {results.voice_actors.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-gray-600 mb-4 border-b pb-2">
            声優 ({results.voice_actors.length}件)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {results.voice_actors.map((va) => (
              <VoiceActorCard key={va.id} voiceActor={va} />
            ))}
          </div>
        </section>
      )}

      {results.characters.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-gray-600 mb-4 border-b pb-2">
            キャラクター ({results.characters.length}件)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {results.characters.map((c) => (
              <CharacterCard key={c.id} character={c} />
            ))}
          </div>
        </section>
      )}

      {results.works.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-gray-600 mb-4 border-b pb-2">
            作品 ({results.works.length}件)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {results.works.map((w) => (
              <WorkCard key={w.id} work={w} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
