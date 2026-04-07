import { useState } from 'react'
import { createCast } from '../api'
import SearchableInput from './SearchableInput'

export default function AddCastModal({ fixedWork, fixedVoiceActor, onClose, onSuccess }) {
  const [vaName, setVaName] = useState('')
  const [vaKana, setVaKana] = useState('')
  const [vaId, setVaId] = useState(null)
  const [workTitle, setWorkTitle] = useState('')
  const [workKana, setWorkKana] = useState('')
  const [workYear, setWorkYear] = useState('')
  const [workId, setWorkId] = useState(null)
  const [charName, setCharName] = useState('')
  const [charKana, setCharKana] = useState('')
  const [charId, setCharId] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const payload = {}

    if (fixedVoiceActor) {
      payload.voice_actor_id = fixedVoiceActor.id
    } else if (vaId) {
      payload.voice_actor_id = vaId
    } else {
      payload.voice_actor_name = vaName
      payload.voice_actor_kana = vaKana || vaName
    }

    if (fixedWork) {
      payload.work_id = fixedWork.id
    } else if (workId) {
      payload.work_id = workId
    } else {
      payload.work_title = workTitle
      payload.work_kana = workKana || workTitle
      if (workYear) payload.work_year = parseInt(workYear)
    }

    if (charId) {
      payload.character_id = charId
    } else {
      payload.character_name = charName
      payload.character_kana = charKana || charName
    }

    try {
      await createCast(payload)
      onSuccess()
      onClose()
    } catch (err) {
      setError(err.response?.data?.message || '登録に失敗しました')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-5">キャラクターを追加</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* 声優 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              声優<span className="text-red-400 ml-1">*</span>
            </label>
            {fixedVoiceActor ? (
              <div className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-50 border border-indigo-200 rounded-lg text-sm text-indigo-700 font-medium">
                {fixedVoiceActor.name}
              </div>
            ) : (
              <div className="space-y-2">
                <SearchableInput
                  placeholder="例：神谷浩史"
                  entityType="voice_actors"
                  value={vaName}
                  onChange={(v) => { setVaName(v); setVaId(null) }}
                  onSelect={setVaId}
                />
                {!vaId && vaName && (
                  <input
                    type="text"
                    value={vaKana}
                    onChange={(e) => setVaKana(e.target.value)}
                    placeholder="読み（ひらがな）"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                )}
              </div>
            )}
          </div>

          {/* 作品 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              作品<span className="text-red-400 ml-1">*</span>
            </label>
            {fixedWork ? (
              <div className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-50 border border-indigo-200 rounded-lg text-sm text-indigo-700 font-medium">
                {fixedWork.title}
              </div>
            ) : (
              <div className="space-y-2">
                <SearchableInput
                  placeholder="例：進撃の巨人"
                  entityType="works"
                  value={workTitle}
                  onChange={(v) => { setWorkTitle(v); setWorkId(null) }}
                  onSelect={setWorkId}
                />
                {!workId && workTitle && (
                  <>
                    <input
                      type="text"
                      value={workKana}
                      onChange={(e) => setWorkKana(e.target.value)}
                      placeholder="読み（ひらがな）"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                    <input
                      type="number"
                      value={workYear}
                      onChange={(e) => setWorkYear(e.target.value)}
                      placeholder="放送年（例：2013）"
                      min="1950"
                      max="2100"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                  </>
                )}
              </div>
            )}
          </div>

          {/* キャラクター */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              キャラクター<span className="text-red-400 ml-1">*</span>
            </label>
            <div className="space-y-2">
              <SearchableInput
                placeholder="例：リヴァイ"
                entityType="characters"
                value={charName}
                onChange={(v) => { setCharName(v); setCharId(null) }}
                onSelect={setCharId}
              />
              {!charId && charName && (
                <input
                  type="text"
                  value={charKana}
                  onChange={(e) => setCharKana(e.target.value)}
                  placeholder="読み（ひらがな）"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              )}
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-2 text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-2 pt-1">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-colors text-sm"
            >
              {loading ? '登録中...' : '登録する'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-500 hover:text-gray-700 text-sm"
            >
              キャンセル
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
