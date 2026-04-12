import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getCharacter, deleteCast, createCast, updateCharacter } from '../api'
import ImageUploader from '../components/ImageUploader'
import SearchableInput from '../components/SearchableInput'

export default function CharacterPage() {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  // 名前・かな 編集
  const [editingInfo, setEditingInfo] = useState(false)
  const [editName, setEditName] = useState('')
  const [editKana, setEditKana] = useState('')
  const [savingInfo, setSavingInfo] = useState(false)

  // 所属作品 変更
  const [editingWork, setEditingWork] = useState(false)
  const [newWorkTitle, setNewWorkTitle] = useState('')
  const [newWorkId, setNewWorkId] = useState(null)
  const [savingWork, setSavingWork] = useState(false)

  // 声優 入れ替え
  const [replacingVaId, setReplacingVaId] = useState(null)
  const [newVaName, setNewVaName] = useState('')
  const [newVaId, setNewVaId] = useState(null)
  const [savingVa, setSavingVa] = useState(false)

  const fetchData = () => {
    setLoading(true)
    getCharacter(id)
      .then((r) => setData(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchData() }, [id])

  // --- 名前・かな 保存 ---
  const startEditInfo = () => {
    setEditName(data.name)
    setEditKana(data.name_kana || '')
    setEditingInfo(true)
  }
  const handleSaveInfo = async (e) => {
    e.preventDefault()
    if (!editName.trim()) return
    setSavingInfo(true)
    try {
      await updateCharacter(id, { name: editName, name_kana: editKana })
      setEditingInfo(false)
      fetchData()
    } catch {
    } finally {
      setSavingInfo(false)
    }
  }

  // --- 所属作品 変更 ---
  const handleSaveWork = async (e) => {
    e.preventDefault()
    if (!newWorkId) return
    setSavingWork(true)
    try {
      await updateCharacter(id, { work_id: newWorkId })
      setEditingWork(false)
      setNewWorkTitle('')
      setNewWorkId(null)
      fetchData()
    } catch {
    } finally {
      setSavingWork(false)
    }
  }

  // --- 声優 削除 ---
  const handleDeleteCast = async (voiceActorId) => {
    await deleteCast(Number(id), voiceActorId)
    fetchData()
  }

  // --- 声優 入れ替え ---
  const startReplace = (vaId) => {
    setReplacingVaId(vaId)
    setNewVaName('')
    setNewVaId(null)
  }
  const cancelReplace = () => setReplacingVaId(null)

  const handleReplaceVa = async (e, oldVaId) => {
    e.preventDefault()
    if (!newVaId) return
    setSavingVa(true)
    try {
      await deleteCast(Number(id), oldVaId)
      await createCast({ character_id: Number(id), work_id: data.work?.id, voice_actor_id: newVaId })
      setReplacingVaId(null)
      fetchData()
    } catch {
    } finally {
      setSavingVa(false)
    }
  }

  if (loading) return <div className="text-center py-20 text-gray-400">読み込み中...</div>
  if (!data) return <div className="text-center py-20 text-red-400">見つかりませんでした</div>

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex gap-6 items-start">
        {/* キャラ画像 */}
        <div className="flex-shrink-0">
          <div className="w-32 h-32 rounded-full bg-gray-200 overflow-hidden">
            {data.image_url ? (
              <img
                src={data.image_url}
                alt={data.name}
                className="w-full h-full object-cover"
                style={{ objectPosition: `${data.image_position_x ?? 50}% ${data.image_position_y ?? 50}%` }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-5xl">🎭</div>
            )}
          </div>
          <ImageUploader type="character" id={id} onSuccess={fetchData} className="mt-2" />
        </div>

        {/* 情報 */}
        <div className="flex-1">
          {/* 名前・かな */}
          {editingInfo ? (
            <form onSubmit={handleSaveInfo} className="space-y-2 mb-3">
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="キャラクター名"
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
                <button type="submit" disabled={savingInfo} className="px-4 py-1.5 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors">
                  {savingInfo ? '保存中...' : '保存'}
                </button>
                <button type="button" onClick={() => setEditingInfo(false)} className="px-4 py-1.5 text-gray-500 text-sm hover:text-gray-700">
                  キャンセル
                </button>
              </div>
            </form>
          ) : (
            <div className="flex items-start gap-3 mb-3">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">{data.name}</h1>
                {data.name_kana && <p className="text-gray-400">{data.name_kana}</p>}
              </div>
              <button onClick={startEditInfo} className="mt-1 text-xs text-gray-400 hover:text-indigo-600 border border-gray-200 rounded px-2 py-1 hover:border-indigo-400 transition-colors">
                編集
              </button>
            </div>
          )}

          {/* 所属作品 */}
          {editingWork ? (
            <form onSubmit={handleSaveWork} className="flex items-center gap-2 mb-3">
              <div className="flex-1 max-w-xs">
                <SearchableInput
                  placeholder="作品名を入力..."
                  entityType="works"
                  value={newWorkTitle}
                  onChange={setNewWorkTitle}
                  onSelect={setNewWorkId}
                />
              </div>
              <button type="submit" disabled={savingWork || !newWorkId} className="px-3 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors">
                {savingWork ? '保存中...' : '変更'}
              </button>
              <button type="button" onClick={() => { setEditingWork(false); setNewWorkTitle(''); setNewWorkId(null) }} className="px-3 py-2 text-gray-500 text-sm hover:text-gray-700">
                キャンセル
              </button>
            </form>
          ) : data.work ? (
            <div className="flex items-center gap-2 mb-3">
              <Link to={`/works/${data.work.id}`} className="text-indigo-600 hover:underline text-sm">
                作品：{data.work.title}
                {data.work.year && <span className="text-gray-400 ml-1">({data.work.year}年)</span>}
              </Link>
              <button onClick={() => setEditingWork(true)} className="text-xs text-gray-400 hover:text-indigo-600 border border-gray-200 rounded px-2 py-1 hover:border-indigo-400 transition-colors">
                変更
              </button>
            </div>
          ) : null}

          {/* 声優リスト */}
          <div className="mt-2">
            <p className="text-sm text-gray-500 mb-2">声優</p>
            <div className="space-y-2">
              {data.voice_actors.map((va) => (
                <div key={va.id}>
                  {replacingVaId === va.id ? (
                    <div className="bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-3">
                      <p className="text-xs text-indigo-500 mb-2 font-medium">
                        「{va.name}」を別の声優に変更
                      </p>
                      <form onSubmit={(e) => handleReplaceVa(e, va.id)} className="flex items-center gap-2">
                        <div className="flex-1 max-w-xs">
                          <SearchableInput
                            placeholder="声優名を検索して選択..."
                            entityType="voice_actors"
                            value={newVaName}
                            onChange={(v) => { setNewVaName(v); setNewVaId(null) }}
                            onSelect={setNewVaId}
                          />
                        </div>
                        <button type="submit" disabled={savingVa || !newVaId} className="px-3 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors">
                          {savingVa ? '保存中...' : '変更する'}
                        </button>
                        <button type="button" onClick={cancelReplace} className="px-2 py-2 text-gray-400 hover:text-gray-600 transition-colors" title="キャンセル">
                          ✕
                        </button>
                      </form>
                      {!newVaId && newVaName.trim() && (
                        <p className="text-xs text-amber-500 mt-1">候補から声優を選択してください</p>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Link to={`/voice-actors/${va.id}`} className="flex items-center gap-2 bg-white rounded-full px-3 py-2 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                          {va.image_url ? (
                            <img src={va.image_url} alt={va.name} className="w-full h-full object-cover" style={{ objectPosition: `${va.image_position_x ?? 50}% ${va.image_position_y ?? 50}%` }} />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">👤</div>
                          )}
                        </div>
                        <span className="text-sm font-medium text-gray-700">{va.name}</span>
                      </Link>
                      <button onClick={() => startReplace(va.id)} className="text-gray-400 hover:text-indigo-600 transition-colors" title="声優を変更">
                        ✏️
                      </button>
                      <button onClick={() => handleDeleteCast(va.id)} className="text-gray-300 hover:text-red-400 transition-colors text-sm" title="削除">
                        ×
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
