import { Link } from 'react-router-dom'

export default function CharacterCard({ character }) {
  return (
    <Link
      to={`/characters/${character.id}`}
      className="flex flex-col items-center bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-4 text-center"
    >
      <div className="w-20 h-20 rounded-full bg-gray-200 overflow-hidden mb-3">
        {character.image_url ? (
          <img src={character.image_url} alt={character.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-2xl">🎭</div>
        )}
      </div>
      <p className="font-semibold text-gray-800 text-sm">{character.name}</p>
      <p className="text-xs text-gray-400">{character.name_kana}</p>
      {character.work && (
        <p className="text-xs text-indigo-500 mt-1">{character.work.title}</p>
      )}
    </Link>
  )
}
