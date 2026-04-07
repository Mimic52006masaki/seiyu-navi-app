import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createCast } from '../api'
import SearchableInput from '../components/SearchableInput'

export default function Create() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    voice_actor_name: '',
    voice_actor_kana: '',
    character_name: '',
    character_kana: '',
    work_title: '',
    work_kana: '',
    work_year: '',
  })
  const [ids, setIds] = useState({
    voice_actor_id: null,
    work_id: null,
    character_id: null,
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const setField = (key) => (val) => setForm((f) => ({ ...f, [key]: val }))
  const setId = (key) => (val) => setIds((d) => ({ ...d, [key]: val }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const payload = {}

    // 声優
    if (ids.voice_actor_id) {
      payload.voice_actor_id = ids.voice_actor_id
    } else {
      payload.voice_actor_name = form.voice_actor_name
      payload.voice_actor_kana = form.voice_actor_kana || form.voice_actor_name
    }

    // 作品
    if (ids.work_id) {
      payload.work_id = ids.work_id
    } else {
      payload.work_title = form.work_title
      payload.work_kana = form.work_kana || form.work_title
      if (form.work_year) payload.work_year = parseInt(form.work_year)
    }

    // キャラクター
    if (ids.character_id) {
      payload.character_id = ids.character_id
    } else {
      payload.character_name = form.character_name
      payload.character_kana = form.character_kana || form.character_name
    }

    try {
      const res = await createCast(payload)
      navigate(`/works/${res.data.work.id}`)
    } catch (err) {
      const msg = err.response?.data?.message || '登録に失敗しました'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  const textField = (label, key, placeholder, required = false) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type="text"
        value={form[key]}
        onChange={(e) => setField(key)(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
    </div>
  )

  return (
    <main className="max-w-lg mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">データを追加</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 声優 */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-lg font-semibold text-gray-700 mb-1">声優</h2>
          <p className="text-xs text-gray-400 mb-3">既存の声優名を入力すると候補が表示されます</p>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                名前<span className="text-red-400 ml-1">*</span>
              </label>
              <SearchableInput
                placeholder="例：神谷浩史"
                entityType="voice_actors"
                value={form.voice_actor_name}
                onChange={setField('voice_actor_name')}
                onSelect={setId('voice_actor_id')}
              />
            </div>
            {!ids.voice_actor_id && textField('読み（ひらがな）', 'voice_actor_kana', '例：かみやひろし')}
          </div>
        </div>

        {/* 作品 */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-lg font-semibold text-gray-700 mb-1">作品</h2>
          <p className="text-xs text-gray-400 mb-3">既存の作品名を入力すると候補が表示されます</p>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                タイトル<span className="text-red-400 ml-1">*</span>
              </label>
              <SearchableInput
                placeholder="例：進撃の巨人"
                entityType="works"
                value={form.work_title}
                onChange={setField('work_title')}
                onSelect={setId('work_id')}
              />
            </div>
            {!ids.work_id && (
              <>
                {textField('読み（ひらがな）', 'work_kana', '例：しんげきのきょじん')}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">放送年</label>
                  <input
                    type="number"
                    value={form.work_year}
                    onChange={(e) => setField('work_year')(e.target.value)}
                    placeholder="例：2013"
                    min="1950"
                    max="2100"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* キャラクター */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-lg font-semibold text-gray-700 mb-1">キャラクター</h2>
          <p className="text-xs text-gray-400 mb-3">既存のキャラ名を入力すると候補が表示されます</p>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                名前<span className="text-red-400 ml-1">*</span>
              </label>
              <SearchableInput
                placeholder="例：リヴァイ"
                entityType="characters"
                value={form.character_name}
                onChange={setField('character_name')}
                onSelect={setId('character_id')}
              />
            </div>
            {!ids.character_id && textField('読み（ひらがな）', 'character_kana', '例：りう゛ぁい')}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-colors"
        >
          {loading ? '登録中...' : '登録する'}
        </button>
      </form>
    </main>
  )
}
