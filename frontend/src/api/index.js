import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Accept': 'application/json' },
})

export const search = (q) => api.get('/search', { params: { q } })
export const getVoiceActor = (id) => api.get(`/voice-actors/${id}`)
export const getWork = (id) => api.get(`/works/${id}`)
export const getCharacter = (id) => api.get(`/characters/${id}`)
export const updateVoiceActor = (id, data) => api.patch(`/voice-actors/${id}`, data)
export const updateCharacter  = (id, data) => api.patch(`/characters/${id}`, data)
export const deleteCharacter  = (id) => api.delete(`/characters/${id}`)
export const createCast = (data) => api.post('/casts', data)
export const deleteCast = (characterId, voiceActorId) =>
  api.delete('/casts', { data: { character_id: characterId, voice_actor_id: voiceActorId } })
export const uploadVoiceActorImage = (id, formData) =>
  api.post(`/voice-actors/${id}/image`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
export const uploadCharacterImage = (id, formData) =>
  api.post(`/characters/${id}/image`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
export const uploadWorkImage = (id, formData) =>
  api.post(`/works/${id}/image`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })

export const updateVoiceActorPosition = (id, x, y) =>
  api.patch(`/voice-actors/${id}/position`, { image_position_x: Math.round(x), image_position_y: Math.round(y) })
export const updateCharacterPosition = (id, x, y) =>
  api.patch(`/characters/${id}/position`, { image_position_x: Math.round(x), image_position_y: Math.round(y) })
export const updateWorkPosition = (id, x, y) =>
  api.patch(`/works/${id}/position`, { image_position_x: Math.round(x), image_position_y: Math.round(y) })

export const getWorks = () => api.get('/works').then(r => r.data)
export const getVoiceActors = () => api.get('/voice-actors').then(r => r.data)
export const getStats = () => api.get('/stats').then(r => r.data)

export default api
