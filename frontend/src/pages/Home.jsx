import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getWorks, getVoiceActors, getStats } from '../api'
import VoiceActorCard from '../components/VoiceActorCard'
import WorkCard from '../components/WorkCard'

export default function Home() {
  const [works, setWorks] = useState([])
  const [voiceActors, setVoiceActors] = useState([])
  const [stats, setStats] = useState(null)

  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5)

  useEffect(() => {
    Promise.all([getWorks(), getVoiceActors(), getStats()]).then(([ws, vas, st]) => {
      setWorks(shuffle(ws))
      setVoiceActors(shuffle(vas))
      setStats(st)
    })
  }, [])

  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 py-10 px-4 text-center">
        <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">声優ナビ</h1>
        <p className="text-indigo-200 mb-4">声優・キャラクター・作品の関係を検索・閲覧</p>
        {stats && (
          <p className="text-indigo-200 text-sm">
            {stats.works}作品　·　{stats.voice_actors}声優　·　{stats.characters}キャラクター
          </p>
        )}
      </section>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* 作品 */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-700">作品一覧</h2>
            <Link to="/works" className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
              全件 →
            </Link>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {works.slice(0, 5).map((w) => (
              <WorkCard key={w.id} work={w} />
            ))}
          </div>
        </section>

        {/* 声優 */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-700">声優一覧</h2>
            <Link to="/voice-actors" className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
              全件 →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {voiceActors.slice(0, 5).map((va) => (
              <VoiceActorCard key={va.id} voiceActor={va} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
