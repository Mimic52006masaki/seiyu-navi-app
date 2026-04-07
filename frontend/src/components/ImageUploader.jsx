import { useState, useRef } from 'react'
import {
  uploadVoiceActorImage,
  uploadCharacterImage,
  uploadWorkImage,
  updateVoiceActorPosition,
  updateCharacterPosition,
  updateWorkPosition,
} from '../api'
import ImagePositionEditor from './ImagePositionEditor'

const SHAPE = { 'voice-actor': 'circle', character: 'circle', work: 'rect' }

// 画像を最大1200pxに縮小し、JPEG 0.85 で圧縮して返す
function compressImage(file) {
  return new Promise((resolve) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      const MAX = 1200
      let { width, height } = img
      if (width > MAX || height > MAX) {
        if (width >= height) { height = Math.round(height * MAX / width); width = MAX }
        else { width = Math.round(width * MAX / height); height = MAX }
      }
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      canvas.getContext('2d').drawImage(img, 0, 0, width, height)
      URL.revokeObjectURL(url)
      canvas.toBlob(
        (blob) => resolve(new File([blob], file.name.replace(/\.\w+$/, '.jpg'), { type: 'image/jpeg' })),
        'image/jpeg', 0.85
      )
    }
    img.src = url
  })
}

export default function ImageUploader({ type, id, onSuccess, className = '' }) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [editorState, setEditorState] = useState(null) // { imageUrl, file, x, y }
  const inputRef = useRef(null)

  const handleFile = async (file) => {
    if (!file) return
    setError('')
    const compressed = await compressImage(file)
    const blobUrl = URL.createObjectURL(compressed)
    setEditorState({ imageUrl: blobUrl, file: compressed, x: 50, y: 50 })
  }

  const handleConfirmPosition = async (x, y) => {
    const { file, imageUrl: blobUrl } = editorState
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('image', file)
      if (type === 'voice-actor') {
        await uploadVoiceActorImage(id, formData)
        await updateVoiceActorPosition(id, x, y)
      } else if (type === 'work') {
        await uploadWorkImage(id, formData)
        await updateWorkPosition(id, x, y)
      } else {
        await uploadCharacterImage(id, formData)
        await updateCharacterPosition(id, x, y)
      }
    } catch {
      setError('アップロードに失敗しました')
    } finally {
      setUploading(false)
      URL.revokeObjectURL(blobUrl)
      setEditorState(null)
      onSuccess?.()
    }
  }

  const handleCancelEditor = () => {
    if (editorState?.imageUrl) URL.revokeObjectURL(editorState.imageUrl)
    setEditorState(null)
    // アップロードしていないので onSuccess は呼ばない
  }

  const handleDrop = (e) => {
    e.preventDefault()
    handleFile(e.dataTransfer.files[0])
  }

  return (
    <div className={className}>
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer text-center text-xs text-gray-400 border border-dashed border-gray-300 rounded-lg px-3 py-2 hover:border-indigo-400 hover:text-indigo-400 transition-colors"
      >
        {uploading ? 'アップロード中...' : '画像を変更'}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpg,image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}

      {editorState && (
        <ImagePositionEditor
          imageUrl={editorState.imageUrl}
          shape={SHAPE[type] ?? 'circle'}
          initialX={editorState.x}
          initialY={editorState.y}
          onConfirm={handleConfirmPosition}
          onCancel={handleCancelEditor}
        />
      )}
    </div>
  )
}
