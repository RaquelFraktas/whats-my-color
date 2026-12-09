import { PhotoPicker } from './components/PhotoPicker'

function App() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-6 px-4 py-8 text-neutral-900">
      <header className="text-center">
        <h1 className="text-2xl font-semibold">What’s My Color</h1>
        <p className="mt-1 text-sm text-neutral-600">Start with a selfie in natural light.</p>
      </header>

      <PhotoPicker />
    </main>
  )
}

export default App
