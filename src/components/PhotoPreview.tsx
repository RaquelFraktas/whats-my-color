import { useFaceDetection, type FaceStatus } from '../hooks/useFaceDetection'

/**
 * TEMPORARY debug points: a few of the 478 Face Landmarker landmarks, by index.
 * "sample" marks the areas later steps will read skin color from.
 * Check on screen that each dot lands where its label says.
 * A/B: one side or the other; confirm which on a real photo.
 */
const DEBUG_POINTS = [
  { index: 10, label: 'Forehead', role: 'sample' },
  { index: 50, label: 'Cheek A', role: 'sample' },
  { index: 280, label: 'Cheek B', role: 'sample' },
  { index: 1, label: 'Nose tip', role: 'reference' },
  { index: 152, label: 'Chin', role: 'reference' },
  { index: 33, label: 'Eye corner A', role: 'reference' },
  { index: 263, label: 'Eye corner B', role: 'reference' },
] as const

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

        {/*
          TEMPORARY debug dots. Landmark x/y run from 0 to 1 across the photo,
          and this wrapper is exactly the photo's size, so x * 100% and
          y * 100% land on the same spot at any display size.
          The translate classes center each dot on its point (instead of its
          top-left corner).
        */}
        {status.kind === 'found' &&
          DEBUG_POINTS.map((point) => {
            const landmark = status.landmarks[point.index]
            return (
              <span
                key={point.index}
                title={point.label}
                className={`pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white ${
                  point.role === 'sample' ? 'bg-fuchsia-500' : 'bg-sky-500'
                }`}
                style={{ left: `${landmark.x * 100}%`, top: `${landmark.y * 100}%` }}
              />
            )
          })}
      </div>

      {/* TEMPORARY: shows detection status on screen, handy on a phone with no console. */}
      <p className="text-xs text-neutral-500">Face debug: {describeStatus(status)}</p>
      {status.kind === 'found' && (
        <p className="flex items-center gap-3 text-xs text-neutral-500">
          <span className="flex items-center gap-1">
            <span className="size-2.5 rounded-full bg-fuchsia-500" /> forehead + cheeks
          </span>
          <span className="flex items-center gap-1">
            <span className="size-2.5 rounded-full bg-sky-500" /> nose, chin, eye corners
          </span>
        </p>
      )}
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
