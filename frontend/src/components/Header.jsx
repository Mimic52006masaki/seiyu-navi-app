import { Link, NavLink } from 'react-router-dom'
import SearchBar from './SearchBar'

export default function Header() {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? 'py-2 border-b-2 border-indigo-600 text-indigo-600 font-medium text-sm'
      : 'py-2 text-gray-500 hover:text-gray-800 text-sm transition-colors'

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* メインヘッダー */}
      <div className="bg-indigo-600">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-4">
          <Link to="/" className="text-white font-bold text-xl whitespace-nowrap">
            声優ナビ
          </Link>
          <SearchBar />
          <Link
            to="/create"
            className="text-white text-sm whitespace-nowrap hover:text-indigo-200 transition-colors"
          >
            ＋ 追加
          </Link>
        </div>
      </div>
      {/* サブナビバー */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 flex gap-6">
          <NavLink to="/" end className={navLinkClass}>ホーム</NavLink>
          <NavLink to="/works" className={navLinkClass}>作品一覧</NavLink>
          <NavLink to="/voice-actors" className={navLinkClass}>声優一覧</NavLink>
        </div>
      </nav>
    </header>
  )
}
