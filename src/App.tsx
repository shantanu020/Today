import { Route, Routes, useLocation } from 'react-router-dom'
import { Today } from './pages/Today'
import { Focus } from './pages/Focus'
import { Stats } from './pages/Stats'
import { Settings } from './pages/Settings'
import { BottomNavigation } from './components/BottomNavigation'
import { useSettings } from './hooks/useSettings'

export function App() {
  const location = useLocation()
  // Applying settings here (rather than per-page) keeps theme resolution a
  // single source of truth for the whole app's lifetime.
  useSettings()
  const isFocusMode = location.pathname === '/focus'

  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-bg">
      <Routes>
        <Route path="/" element={<Today />} />
        <Route path="/focus" element={<Focus />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
      {!isFocusMode && <BottomNavigation />}
    </div>
  )
}
