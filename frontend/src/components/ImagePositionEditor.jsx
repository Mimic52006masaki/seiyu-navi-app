import { useRef, useState, useEffect, useCallback } from 'react'

const clamp = (v, min, max) => Math.min(Math.max(v, min), max)

export default function ImagePositionEditor({ imageUrl, shape, initialX = 50, initialY = 50, onConfirm, onCancel }) {
  const [pos, setPos] = useState({ x: initialX, y: initialY })
  const containerRef = useRef(null)
  const dragging = useRef(false)
  const dragStart = useRef({ x: 0, y: 0 })
  const posStart = useRef({ x: initialX, y: initialY })

  const isCircle = shape === 'circle'
  const containerW = isCircle ? 240 : 160
  const containerH = 240

  const onMouseDown = (e) => {
    e.preventDefault()
    dragging.current = true
    dragStart.current = { x: e.clientX, y: e.clientY }
    posStart.current = { x: pos.x, y: pos.y }
  }

  const onMouseMove = useCallback((e) => {
    if (!dragging.current) return
    const dx = e.clientX - dragStart.current.x
    const dy = e.clientY - dragStart.current.y
    setPos({
      x: clamp(posStart.current.x - (dx / containerW * 100), 0, 100),
      y: clamp(posStart.current.y - (dy / containerH * 100), 0, 100),
    })
  }, [containerW, containerH])

  const onMouseUp = useCallback(() => { dragging.current = false }, [])

  const onTouchStart = useCallback((e) => {
    e.preventDefault()
    const t = e.touches[0]
    dragging.current = true
    dragStart.current = { x: t.clientX, y: t.clientY }
    posStart.current = { ...posStart.current }
    // posStart を最新の pos に同期するため ref で管理
  }, [])

  const onTouchMove = useCallback((e) => {
    if (!dragging.current) return
    e.preventDefault()
    const t = e.touches[0]
    const dx = t.clientX - dragStart.current.x
    const dy = t.clientY - dragStart.current.y
    setPos((prev) => ({
      x: clamp(posStart.current.x - (dx / containerW * 100), 0, 100),
      y: clamp(posStart.current.y - (dy / containerH * 100), 0, 100),
    }))
  }, [containerW, containerH])

  // マウスイベント（グローバル）
  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [onMouseMove, onMouseUp])

  // タッチイベント（passive:false でコンテナに登録）
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.addEventListener('touchstart', onTouchStart, { passive: false })
    el.addEventListener('touchmove', onTouchMove, { passive: false })
    el.addEventListener('touchend', onMouseUp)
    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchmove', onTouchMove)
      el.removeEventListener('touchend', onMouseUp)
    }
  }, [onTouchStart, onTouchMove, onMouseUp])

  // マウスダウン時に posStart を最新 pos で更新
  const handleMouseDown = (e) => {
    posStart.current = { x: pos.x, y: pos.y }
    onMouseDown(e)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="bg-white rounded-2xl p-6 shadow-xl flex flex-col items-center gap-4 max-w-xs w-full mx-4">
        <h3 className="font-semibold text-gray-800">表示位置を合わせる</h3>
        <p className="text-xs text-gray-400 text-center">ドラッグして表示したい部分を枠に合わせてください</p>

        <div
          ref={containerRef}
          className={`overflow-hidden bg-gray-200 cursor-grab active:cursor-grabbing select-none border-2 border-indigo-400 ${isCircle ? 'rounded-full' : 'rounded-lg'}`}
          style={{ width: containerW, height: containerH }}
          onMouseDown={handleMouseDown}
        >
          <img
            src={imageUrl}
            alt="preview"
            className="w-full h-full object-cover pointer-events-none"
            style={{ objectPosition: `${pos.x}% ${pos.y}%` }}
            draggable={false}
          />
        </div>

        <div className="flex gap-3 w-full">
          <button
            onClick={onCancel}
            className="flex-1 py-2 rounded-lg border border-gray-300 text-gray-600 text-sm hover:bg-gray-50 transition-colors"
          >
            キャンセル
          </button>
          <button
            onClick={() => onConfirm(pos.x, pos.y)}
            className="flex-1 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors"
          >
            確定
          </button>
        </div>
      </div>
    </div>
  )
}
