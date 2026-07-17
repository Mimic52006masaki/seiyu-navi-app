import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getVoiceActor, updateVoiceActor } from '../api'
import ImageUploader from '../components/ImageUploader'
import AddCastModal from '../components/AddCastModal'

export default function VoiceActorPage() {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [editName, setEditName] = useState('')
  const [editKana, setEditKana] = useState('')
  const [saving, setSaving] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)

  const fetchData = () => {
    setLoading(true)
    getVoiceActor(id)
      .then((r) => setData(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchData() }, [id])

  const startEdit = () => {
    setEditName(data.name)
    setEditKana(data.name_kana || '')
    setEditing(true)
  }

  const cancelEdit = () => setEditing(false)

  const handleSave = async (e) => {
    e.preventDefault()
    if (!editName.trim()) return
    setSaving(true)
    try {
      await updateVoiceActor(id, { name: editName, name_kana: editKana })
      setEditing(false)
      fetchData()
    } catch {
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="text-center py-20 text-gray-400">読み込み中...</div>
  if (!data) return <div className="text-center py-20 text-red-400">見つかりませんでした</div>

  // APIに不整合データが混ざっても、画面全体を白画面にしない。
  const validWorks = (data.works || []).filter(({ work }) => work)

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      {/* プロフィール */}
      <section className="flex gap-6 mb-10 items-start">
        <div className="flex-shrink-0">
          <div className="w-32 h-32 rounded-full bg-gray-200 overflow-hidden">
            {data.image_url ? (
              <img src={data.image_url} alt={data.name} className="w-full h-full object-cover" style={{ objectPosition: `${data.image_position_x ?? 50}% ${data.image_position_y ?? 50}%` }} />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-5xl">👤</div>
            )}
          </div>
          <ImageUploader type="voice-actor" id={id} onSuccess={fetchData} className="mt-2" />
        </div>

        <div className="flex-1">
          {editing ? (
            <form onSubmit={handleSave} className="space-y-2">
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="名前"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xl font-bold focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="text"
                value={editKana}
                onChange={(e) => setEditKana(e.target.value)}
                placeholder="よみがな（ひらがな）"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-1.5 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                >
                  {saving ? '保存中...' : '保存'}
                </button>
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="px-4 py-1.5 text-gray-500 text-sm hover:text-gray-700"
                >
                  キャンセル
                </button>
              </div>
            </form>
          ) : (
            <div>
              <div className="flex items-start gap-3">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">{data.name}</h1>
                  {data.name_kana && <p className="text-gray-400">{data.name_kana}</p>}
                </div>
                <button
                  onClick={startEdit}
                  className="mt-1 text-xs text-gray-400 hover:text-indigo-600 border border-gray-200 rounded px-2 py-1 hover:border-indigo-400 transition-colors"
                >
                  編集
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 出演作品・キャラ */}
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-xl font-bold text-gray-700">出演作品</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="text-xs px-2 py-1 rounded border border-indigo-300 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-colors"
        >
          + キャラ追加
        </button>
      </div>
      {validWorks.length === 0 ? (
        <p className="text-gray-400">出演データがありません</p>
      ) : (
        validWorks.map(({ work, characters }) => (
          <section key={work.id} className="mb-8">
            <Link to={`/works/${work.id}`}>
              <h2 className="text-lg font-bold text-indigo-600 hover:underline mb-3">
                {work.title}
                {work.year && <span className="text-sm text-gray-400 ml-2">{work.year}年</span>}
              </h2>
            </Link>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {characters.map((c) => (
                <Link
                  key={c.id}
                  to={`/characters/${c.id}`}
                  className="flex flex-col items-center bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-4 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden mb-2">
                    {c.image_url ? (
                      <img src={c.image_url} alt={c.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-2xl">🎭</div>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-gray-800">{c.name}</p>
                </Link>
              ))}
            </div>
          </section>
        ))
      )}

      {showAddModal && (
        <AddCastModal
          fixedVoiceActor={{ id: data.id, name: data.name }}
          onClose={() => setShowAddModal(false)}
          onSuccess={fetchData}
        />
      )}
    </main>
  )
}
