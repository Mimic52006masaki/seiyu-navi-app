import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getWork, deleteCast, deleteCharacter } from '../api'
import ImageUploader from '../components/ImageUploader'
import AddCastModal from '../components/AddCastModal'

export default function WorkPage() {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)

  const reload = () => getWork(id).then((r) => setData(r.data))

  useEffect(() => {
    setLoading(true)
    reload().catch(() => {}).finally(() => setLoading(false))
  }, [id])

  const handleDeleteCast = async (characterId, voiceActorId) => {
    await deleteCast(characterId, voiceActorId)
    reload()
  }

  const handleDeleteCharacter = async (characterId, characterName) => {
    if (!window.confirm(`「${characterName}」をこの作品から削除しますか？\nキャスト情報も一緒に削除されます。`)) return
    await deleteCharacter(characterId)
    reload()
  }

  if (loading) return <div className="text-center py-20 text-gray-400">読み込み中...</div>
  if (!data) return <div className="text-center py-20 text-red-400">見つかりませんでした</div>

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      {/* 作品ヘッダー */}
      <section className="flex gap-6 mb-10 items-start">
        <div className="flex-shrink-0">
          <div className="w-24 h-36 bg-gray-200 rounded-lg overflow-hidden mb-2">
            {data.image_url ? (
              <img src={data.image_url} alt={data.title} className="w-full h-full object-cover" style={{ objectPosition: `${data.image_position_x ?? 50}% ${data.image_position_y ?? 50}%` }} />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-4xl">🎬</div>
            )}
          </div>
          <ImageUploader type="work" id={data.id} onSuccess={reload} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">{data.title}</h1>
          <p className="text-gray-400">{data.title_kana}</p>
          {data.year && <p className="text-gray-500 mt-1">{data.year}年</p>}
          <p className="text-sm text-gray-400 mt-1">{data.characters.length}キャラクター</p>
        </div>
      </section>

      {/* キャスト一覧 */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-xl font-bold text-gray-700">キャスト一覧</h2>
          <button
            onClick={() => setShowAddModal(true)}
            className="text-xs px-2 py-1 rounded border border-indigo-300 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-colors"
          >
            + キャラ追加
          </button>
          <button
            onClick={() => setEditing((e) => !e)}
            className={`text-xs px-2 py-1 rounded border transition-colors ${editing ? 'bg-indigo-600 text-white border-indigo-600' : 'text-gray-400 border-gray-200 hover:border-indigo-400 hover:text-indigo-600'}`}
          >
            {editing ? '完了' : '編集'}
          </button>
        </div>
        {data.characters.length === 0 ? (
          <p className="text-gray-400">キャストデータがありません</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {data.characters.map((character) => (
              <div key={character.id} className="relative bg-white rounded-xl shadow-sm p-4">
                {editing && (
                  <button
                    onClick={() => handleDeleteCharacter(character.id, character.name)}
                    className="absolute top-2 right-2 w-5 h-5 flex items-center justify-center rounded-full bg-red-100 text-red-400 hover:bg-red-400 hover:text-white transition-colors text-xs font-bold"
                    title="キャラクターを削除"
                  >×</button>
                )}
                <Link to={`/characters/${character.id}`} className="flex flex-col items-center mb-3">
                  <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden mb-2">
                    {character.image_url ? (
                      <img src={character.image_url} alt={character.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-2xl">🎭</div>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-gray-800 text-center">{character.name}</p>
                </Link>
                {character.voice_actors.length > 0 && (
                  <div className="border-t pt-2 space-y-1">
                    {character.voice_actors.map((va) => (
                      <div key={va.id} className="flex items-center gap-1">
                        <Link
                          to={`/voice-actors/${va.id}`}
                          className="flex items-center gap-2 hover:text-indigo-600 transition-colors flex-1 min-w-0"
                        >
                          <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                            {va.image_url ? (
                              <img src={va.image_url} alt={va.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">👤</div>
                            )}
                          </div>
                          <span className="text-xs text-gray-600 truncate">{va.name}</span>
                        </Link>
                        <button
                          onClick={() => handleDeleteCast(character.id, va.id)}
                          className="flex-shrink-0 w-4 h-4 flex items-center justify-center text-gray-300 hover:text-red-400 transition-colors text-xs"
                          title="削除"
                        >×</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {showAddModal && (
        <AddCastModal
          fixedWork={{ id: data.id, title: data.title }}
          onClose={() => setShowAddModal(false)}
          onSuccess={reload}
        />
      )}
    </main>
  )
}
