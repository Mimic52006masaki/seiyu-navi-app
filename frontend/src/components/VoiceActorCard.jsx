import { Link } from 'react-router-dom'

export default function VoiceActorCard({ voiceActor }) {
  return (
    <Link
      to={`/voice-actors/${voiceActor.id}`}
      className="flex flex-col items-center bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-4 text-center"
    >
      <div className="w-20 h-20 rounded-full bg-gray-200 overflow-hidden mb-3">
        {voiceActor.image_url ? (
          <img src={voiceActor.image_url} alt={voiceActor.name} className="w-full h-full object-cover" style={{ objectPosition: `${voiceActor.image_position_x ?? 50}% ${voiceActor.image_position_y ?? 50}%` }} />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-3xl">👤</div>
        )}
      </div>
      <p className="font-semibold text-gray-800 text-sm">{voiceActor.name}</p>
      {voiceActor.name_kana && (
        <p className="text-xs text-gray-400">{voiceActor.name_kana}</p>
      )}
    </Link>
  )
}
