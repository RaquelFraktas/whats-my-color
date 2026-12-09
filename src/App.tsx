import { NavLink, Navigate, Route, Routes } from 'react-router'
import { PhotoPicker } from './components/PhotoPicker'
import { useObjectUrl } from './hooks/useObjectUrl'
import { PalettesPage } from './pages/PalettesPage'

const tabs = [
  { to: '/', label: 'Photo' },
  { to: '/palettes', label: 'Palettes' },
]

function App() {
  // The photo lives here, above the routes, so it survives switching tabs.
  // It's still only in memory: a page reload clears it.
  const { url: photoUrl, setBlob: setPhoto } = useObjectUrl()

  return (
    <div className="min-h-dvh text-neutral-900">
      <header className="sticky top-0 z-10 border-b border-neutral-200 bg-white/90 px-4 backdrop-blur">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 py-3">
          <h1 className="text-lg font-semibold">What’s My Color</h1>
          <nav aria-label="Main" className="flex rounded-full bg-neutral-100 p-1 text-sm">
            {tabs.map((tab) => (
              <NavLink
                key={tab.to}
                to={tab.to}
                // `end` stops "/" from also matching "/palettes".
                end
                className={({ isActive }) =>
                  `rounded-full px-4 py-1.5 font-medium ${
                    isActive ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-600'
                  }`
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Each page sets its own max width: narrow for the photo, wider for palettes. */}
      <main className="px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={
              <div className="mx-auto flex w-full max-w-md flex-col gap-6">
                <p className="text-center text-sm text-neutral-600">
                  Start with a selfie in natural light.
                </p>
                <PhotoPicker photoUrl={photoUrl} onPhotoChange={setPhoto} />
              </div>
            }
          />
          <Route path="/palettes" element={<PalettesPage />} />
          {/* Any unknown address goes back to the photo page. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
