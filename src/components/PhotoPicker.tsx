import { useRef, useState, type ChangeEvent } from 'react'
import { WebcamCapture } from './WebcamCapture'

/**
 * Browsers only expose the camera API on secure pages (https or localhost).
 * Elsewhere, e.g. http://192.168.x.x on a phone, this is false and the
 * native file picker is the way to take a photo.
 */
const isWebcamSupported =
  typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia

const secondaryButton =
  'w-full rounded-full border border-neutral-300 bg-white px-6 py-3 font-medium text-neutral-800 active:bg-neutral-100 sm:w-auto'

type PhotoPickerProps = {
  /** The current photo's blob: URL, or null if none has been picked yet. */
  photoUrl: string | null
  onPhotoChange: (photo: Blob) => void
}

/**
 * Lets the user pick a selfie with the native file input or, where the browser
 * allows it, take one with the webcam, then previews it.
 * The photo itself is owned by the parent and held only in memory.
 */
export function PhotoPicker({ photoUrl, onPhotoChange: setPhoto }: PhotoPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isWebcamOpen, setIsWebcamOpen] = useState(false)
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

  function handleWebcamCapture(photo: Blob) {
    setError(null)
    setPhoto(photo)
    setIsWebcamOpen(false)
  }

  function openPicker() {
    inputRef.current?.click()
  }

  function openWebcam() {
    setError(null)
    setIsWebcamOpen(true)
  }

  const webcamButton = isWebcamSupported && (
    <button type="button" onClick={openWebcam} className={secondaryButton}>
      {photoUrl ? 'Retake with webcam' : 'Use webcam'}
    </button>
  )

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

      {isWebcamOpen ? (
        <WebcamCapture onCapture={handleWebcamCapture} onCancel={() => setIsWebcamOpen(false)} />
      ) : photoUrl ? (
        <>
          {/*
            The wrapper shrinks to exactly the photo's size (w-fit), so
            anything positioned inside it with percentages lines up with the
            photo's pixels at every screen size.
            The photo keeps its own shape: w-auto/h-auto with both maximums
            means it scales down to fit, never stretched and never padded.
            `block` removes the small gap browsers leave under inline images.
          */}
          <div className="relative mx-auto w-fit">
            <img
              src={photoUrl}
              alt="Your selected photo"
              className="block h-auto max-h-[65vh] w-auto max-w-full rounded-2xl shadow-sm"
              onError={() =>
                setError('This photo format can’t be shown in this browser. Try a JPEG or PNG.')
              }
            />
            {/* Face debug dots will be positioned here (plan step 6b). */}
          </div>
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
            <button type="button" onClick={openPicker} className={secondaryButton}>
              Choose another photo
            </button>
            {webcamButton}
          </div>
        </>
      ) : (
        <>
          <label
            htmlFor="photo-input"
            className="flex aspect-[3/4] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-6 text-center text-neutral-600 active:bg-neutral-100"
          >
            <span className="text-lg font-medium text-neutral-800">Take or choose a selfie</span>
            <span className="text-sm">Face the light, no filters. Your photo stays on this device.</span>
          </label>
          {webcamButton}
        </>
      )}

      {error && (
        <p role="alert" className="text-center text-sm text-red-700">
          {error}
        </p>
      )}
    </section>
  )
}
