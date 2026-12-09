import { useRef, useState, type ChangeEvent } from 'react'
import { useObjectUrl } from '../hooks/useObjectUrl'

/**
 * Lets the user pick a selfie with the native file input and previews it.
 * The photo is held only in React state, never uploaded or saved.
 */
export function PhotoPicker() {
  const inputRef = useRef<HTMLInputElement>(null)
  const { url: photoUrl, setBlob: setPhoto } = useObjectUrl()
  const [error, setError] = useState<string | null>(null)

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]

    // Clear the input so picking the same file again still fires `change`.
    event.target.value = ''

    // The user cancelled the picker: keep the current photo.
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('That file isn’t an image. Please choose a photo.')
      return
    }

    setError(null)
    setPhoto(file)
  }

  function openPicker() {
    inputRef.current?.click()
  }

  return (
    <section className="flex w-full flex-col items-center gap-4">
      {/*
        No `capture` attribute: phones then offer both the camera and the
        photo library. The input is visually hidden but stays accessible,
        and the label/button below open it.
      */}
      <input
        ref={inputRef}
        id="photo-input"
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={handleFileChange}
      />

      {photoUrl ? (
        <>
          <img
            src={photoUrl}
            alt="Your selected photo"
            className="max-h-[65vh] w-full rounded-2xl bg-neutral-100 object-contain shadow-sm"
            onError={() =>
              setError('This photo format can’t be shown in this browser. Try a JPEG or PNG.')
            }
          />
          <button
            type="button"
            onClick={openPicker}
            className="w-full rounded-full border border-neutral-300 bg-white px-6 py-3 font-medium text-neutral-800 active:bg-neutral-100 sm:w-auto"
          >
            Choose another photo
          </button>
        </>
      ) : (
        <label
          htmlFor="photo-input"
          className="flex aspect-[3/4] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-6 text-center text-neutral-600 active:bg-neutral-100"
        >
          <span className="text-lg font-medium text-neutral-800">Take or choose a selfie</span>
          <span className="text-sm">Face the light, no filters. Your photo stays on this device.</span>
        </label>
      )}

      {error && (
        <p role="alert" className="text-center text-sm text-red-700">
          {error}
        </p>
      )}
    </section>
  )
}
