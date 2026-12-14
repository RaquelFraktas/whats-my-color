import { useMemo, useState } from 'react'
import { useFaceDetection, type FaceDetection } from '../hooks/useFaceDetection'
import { sampleLandmarkColors, type ColorSample, type SampleRegion } from '../lib/sampleColors'

/**
 * TEMPORARY debug points: a few of the 478 Face Landmarker landmarks, by index.
 * "sample" marks the areas later steps will read skin color from.
 * Check on screen that each dot lands where its label says.
 * A/B: one side or the other; confirm which on a real photo.
 */
const DEBUG_POINTS = [
  { index: 151, label: 'Forehead', role: 'sample' },
  { index: 50, label: 'Cheek A', role: 'sample' },
  { index: 280, label: 'Cheek B', role: 'sample' },
  { index: 1, label: 'Nose tip', role: 'reference' },
  { index: 200, label: 'Chin', role: 'reference' },
  { index: 33, label: 'Eye corner A', role: 'reference' },
  { index: 263, label: 'Eye corner B', role: 'reference' },
] as const

type PhotoPreviewProps = {
  src: string
  onError: () => void
}

/**
 * Shows the selected photo and runs face detection on it once it has loaded.
 */
export function PhotoPreview({ src, onError }: PhotoPreviewProps) {
  const { detection, detect } = useFaceDetection()
  const [img, setImg] = useState<HTMLImageElement | null>(null)

  // Skin colors at the sample landmarks. Worked out from the photo and its
  // landmarks, and only redone when one of them changes (not on resize).
  const samples = useMemo(
    () =>
      img && detection.kind === 'found' ? sampleLandmarkColors(img, detection.landmarks) : null,
    [img, detection],
  )

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <div className="relative mx-auto w-fit">
        <img
          src={src}
          alt="Your selected photo"
          className="block h-auto max-h-[65vh] w-auto max-w-full rounded-2xl shadow-sm"
          // onLoad fires once the pixels are decoded, so detection can read them.
          onLoad={(event) => {
            setImg(event.currentTarget)
            detect(event.currentTarget)
          }}
          onError={onError}
        />

        {/*
          TEMPORARY debug dots. Landmark x/y run from 0 to 1 across the photo,
          and this wrapper is exactly the photo's size, so x * 100% and
          y * 100% land on the same spot at any display size.
          The translate classes center each dot on its point (instead of its
          top-left corner).
        */}
        {detection.kind === 'found' &&
          DEBUG_POINTS.map((point) => {
            const landmark = detection.landmarks[point.index]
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

      <div role="status" className="flex flex-col items-center gap-2 text-center">
        <DetectionMessage detection={detection} />
      </div>

      {samples && <SampleSwatches samples={samples} />}
    </div>
  )
}

const REGION_LABELS: Record<SampleRegion, string> = {
  leftCheek: 'Left cheek',
  rightCheek: 'Right cheek',
  forehead: 'Forehead',
}

/** One swatch per sampled point, to compare by eye with the pink dots. */
function SampleSwatches({ samples }: { samples: ColorSample[] }) {
  return (
    <ul className="flex gap-4">
      {samples.map((sample) => (
        <li key={sample.region} className="flex flex-col items-center gap-1">
          <div className="flex gap-2">
            <Swatch hex={sample.hex} caption={sample.patchHex ? '1px' : undefined} />
            {/* TEMPORARY: patch median next to the single pixel, for comparison. */}
            {sample.patchHex && <Swatch hex={sample.patchHex} caption="5×5" />}
          </div>
          <span className="text-xs text-neutral-600">{REGION_LABELS[sample.region]}</span>
        </li>
      ))}
    </ul>
  )
}

function Swatch({ hex, caption }: { hex: string; caption?: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span
        className="size-12 rounded-lg ring-1 ring-black/10 ring-inset"
        style={{ backgroundColor: hex }}
      />
      {caption && <span className="text-[11px] text-neutral-500">{caption}</span>}
      <span className="font-mono text-[11px] text-neutral-500">{hex}</span>
    </div>
  )
}

function DetectionMessage({ detection }: { detection: FaceDetection }) {
  switch (detection.kind) {
    case 'idle':
      return null

    case 'detecting':
      return <p className="text-sm text-neutral-500">Looking for a face…</p>

    case 'found':
      return (
        <>
          <p className="text-sm text-neutral-600">Face found.</p>
          {/* TEMPORARY legend for the debug dots. */}
          <p className="flex items-center gap-3 text-xs text-neutral-500">
            <span className="flex items-center gap-1">
              <span className="size-2.5 rounded-full bg-fuchsia-500" /> forehead + cheeks
            </span>
            <span className="flex items-center gap-1">
              <span className="size-2.5 rounded-full bg-sky-500" /> nose, chin, eye corners
            </span>
          </p>
        </>
      )

    case 'no-face':
      return (
        <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
          We couldn’t find a face in this photo. Try one where you face the camera in even light,
          with your whole face in view.
        </p>
      )

    case 'error':
      return (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          Face detection couldn’t start. Check your internet connection, then choose your photo
          again.
        </p>
      )
  }
}
