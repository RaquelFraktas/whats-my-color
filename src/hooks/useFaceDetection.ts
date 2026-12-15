import { useState } from 'react'
import type { NormalizedLandmark } from '@mediapipe/tasks-vision'
import { getFaceLandmarker } from '../lib/faceLandmarker'

export type FaceDetection =
  | { kind: 'idle' } // photo not loaded yet
  | { kind: 'detecting' } // model loading (first time only) or running
  | { kind: 'found'; landmarks: NormalizedLandmark[] } // 478 points, x/y from 0 to 1
  | { kind: 'no-face' }
  | { kind: 'error'; message: string }

export function useFaceDetection() {
  const [detection, setDetection] = useState<FaceDetection>({ kind: 'idle' })

  async function detect(img: HTMLImageElement) {
    setDetection({ kind: 'detecting' })

    try {
      // Downloads the engine and model on the very first call; instant after that.
      const landmarker = await getFaceLandmarker()
      const result = landmarker.detect(img)

      if (result.faceLandmarks.length === 0) {
        setDetection({ kind: 'no-face' })
      } else {
        setDetection({ kind: 'found', landmarks: result.faceLandmarks[0] })
      }
    } catch (error) {
      console.error('[face] detection failed', error)
      setDetection({
        kind: 'error',
        message: error instanceof Error ? error.message : String(error),
      })
    }
  }

  return { detection, detect }
}
