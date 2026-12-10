import { useFaceDetection, type FaceStatus } from '../hooks/useFaceDetection'

type PhotoPreviewProps = {
  /** The photo's blob: URL. */
  src: string
  onError: () => void
}

/**
 * Shows the selected photo and runs face detection on it once it has loaded.
 */
export function PhotoPreview({ src, onError }: PhotoPreviewProps) {
  const { status, detect } = useFaceDetection()

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <div className="relative mx-auto w-fit">
        <img
          src={src}
          alt="Your selected photo"
          className="block h-auto max-h-[65vh] w-auto max-w-full rounded-2xl shadow-sm"
          // onLoad fires once the pixels are decoded, so detection can read them.
          onLoad={(event) => detect(event.currentTarget)}
          onError={onError}
        />
        {/* Face debug dots will be positioned here (plan step 6b). */}
      </div>

      {/* TEMPORARY: shows detection status on screen, handy on a phone with no console. */}
      <p className="text-xs text-neutral-500">Face debug: {describeStatus(status)}</p>
    </div>
  )
}

function describeStatus(status: FaceStatus): string {
  switch (status.kind) {
    case 'idle':
      return 'waiting for photo to load'
    case 'detecting':
      return 'detecting…'
    case 'found':
      return `face found (${status.landmarks.length} landmarks)`
    case 'no-face':
      return 'no face found'
    case 'error':
      return `error: ${status.message}`
  }
}
