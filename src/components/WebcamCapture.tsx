import { useEffect, useRef, useState } from 'react'

type WebcamCaptureProps = {
  /** Called with the captured frame as an in-memory PNG. */
  onCapture: (photo: Blob) => void
  onCancel: () => void
}

/** Shows a live webcam preview and captures a single still frame. */
export function WebcamCapture({ onCapture, onCancel }: WebcamCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isReady, setIsReady] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Start the camera on mount; stop it on unmount (capture, cancel, or leaving).
  useEffect(() => {
    let stream: MediaStream | null = null
    let cancelled = false

    navigator.mediaDevices
      .getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false,
      })
      .then((mediaStream) => {
        // The component unmounted while the permission prompt was open.
        if (cancelled) {
          mediaStream.getTracks().forEach((track) => track.stop())
          return
        }
        stream = mediaStream
        if (videoRef.current) videoRef.current.srcObject = mediaStream
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(describeCameraError(err))
      })

    return () => {
      cancelled = true
      // Stopping the tracks turns the camera (and its light) off.
      stream?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  function capture() {
    const video = videoRef.current
    if (!video || !video.videoWidth) return

    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Flip horizontally so the photo matches the mirrored preview.
    ctx.translate(canvas.width, 0)
    ctx.scale(-1, 1)
    ctx.drawImage(video, 0, 0)

    // PNG is lossless, which keeps skin colors intact for later sampling.
    canvas.toBlob((blob) => {
      if (blob) onCapture(blob)
    }, 'image/png')
  }

  return (
    <div className="flex w-full flex-col items-center gap-4">
      {error ? (
        <p role="alert" className="w-full rounded-2xl bg-red-50 p-4 text-center text-sm text-red-700">
          {error}
        </p>
      ) : (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          onLoadedMetadata={() => setIsReady(true)}
          className="w-full -scale-x-100 rounded-2xl bg-neutral-900 shadow-sm"
        />
      )}

      <div className="flex w-full gap-3 sm:justify-center">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-full border border-neutral-300 bg-white px-6 py-3 font-medium text-neutral-800 active:bg-neutral-100 sm:flex-none"
        >
          Cancel
        </button>
        {!error && (
          <button
            type="button"
            onClick={capture}
            disabled={!isReady}
            className="flex-1 rounded-full bg-neutral-900 px-6 py-3 font-medium text-white active:bg-neutral-700 disabled:opacity-40 sm:flex-none"
          >
            Take photo
          </button>
        )}
      </div>
    </div>
  )
}

function describeCameraError(err: unknown): string {
  const name = err instanceof DOMException ? err.name : ''
  switch (name) {
    case 'NotAllowedError':
      return 'Camera access was blocked. Allow it in your browser’s site settings, or choose a photo instead.'
    case 'NotFoundError':
      return 'No camera was found. Choose a photo instead.'
    case 'NotReadableError':
      return 'The camera is in use by another app. Close it and try again.'
    default:
      return 'The camera couldn’t be started. Choose a photo instead.'
  }
}
