import { useEffect, useState } from 'react'
import { getVoiceActors } from '../api'
import VoiceActorCard from '../components/VoiceActorCard'
import KanaIndex from '../components/KanaIndex'

export default function VoiceActors() {
  const [voiceActors, setVoiceActors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getVoiceActors()
      .then(setVoiceActors)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="text-center py-20 text-gray-400">読み込み中...</div>

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">声優一覧</h1>
      <KanaIndex
        items={voiceActors}
        kanaKey="name_kana"
        renderItem={(va) => <VoiceActorCard key={va.id} voiceActor={va} />}
        gridClass="grid grid-cols-2 sm:grid-cols-4 gap-4"
      />
    </main>
  )
}
