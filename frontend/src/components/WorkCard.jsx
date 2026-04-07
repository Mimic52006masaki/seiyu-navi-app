import { Link } from 'react-router-dom'

export default function WorkCard({ work }) {
  return (
    <Link
      to={`/works/${work.id}`}
      className="flex flex-col bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden text-left"
    >
      <div className="w-full h-32 bg-gray-200">
        {work.image_url ? (
          <img src={work.image_url} alt={work.title} className="w-full h-full object-cover" style={{ objectPosition: `${work.image_position_x ?? 50}% ${work.image_position_y ?? 50}%` }} />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-4xl">🎬</div>
        )}
      </div>
      <div className="p-3">
        <p className="font-semibold text-gray-800 text-sm leading-tight">{work.title}</p>
        {work.year && <p className="text-xs text-gray-400 mt-1">{work.year}年</p>}
      </div>
    </Link>
  )
}
