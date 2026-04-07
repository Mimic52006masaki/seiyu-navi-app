import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import Header from './components/Header'
import Home from './pages/Home'
import Search from './pages/Search'
import VoiceActor from './pages/VoiceActor'
import VoiceActors from './pages/VoiceActors'
import Work from './pages/Work'
import Works from './pages/Works'
import Character from './pages/Character'
import Create from './pages/Create'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/voice-actors" element={<VoiceActors />} />
            <Route path="/voice-actors/:id" element={<VoiceActor />} />
            <Route path="/works" element={<Works />} />
            <Route path="/works/:id" element={<Work />} />
            <Route path="/characters/:id" element={<Character />} />
            <Route path="/create" element={<Create />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  )
}
