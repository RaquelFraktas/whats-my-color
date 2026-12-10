import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision'

/**
 * Keep this in step with "@mediapipe/tasks-vision" in package.json. The engine
 * downloaded from the CDN must match the installed JavaScript package.
 */
const MEDIAPIPE_VERSION = '1.3.0'

/** MediaPipe's engine (vision_wasm_internal.js + .wasm), from the jsDelivr CDN. */
const WASM_BASE_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MEDIAPIPE_VERSION}/wasm`

/** The trained face model, from Google's official MediaPipe model storage. */
const MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'

/**
 * The type of what `forVisionTasks` resolves to. MediaPipe doesn't export this
 * type by name, so it's derived from the function itself.
 */
type VisionFileset = Awaited<ReturnType<typeof FilesetResolver.forVisionTasks>>

/**
 * One shared, in-progress or finished load. Kept outside any component so
 * every caller gets the same FaceLandmarker, it downloads only once per visit,
 * and React StrictMode's double-run of effects in development doesn't load it twice.
 */
let landmarkerPromise: Promise<FaceLandmarker> | null = null

/**
 * Returns the app's Face Landmarker, creating it on first use.
 *
 * Downloads the engine and model on the first call (a few MB, so the first
 * call is slower). Later calls return the same instance immediately.
 * Only code and the model are downloaded. Photos are never sent anywhere:
 * detection runs entirely in the browser.
 */
export function getFaceLandmarker(): Promise<FaceLandmarker> {
  if (!landmarkerPromise) {
    landmarkerPromise = createFaceLandmarker().catch((error: unknown) => {
      // Forget the failed attempt (e.g. offline), so the next call can retry.
      landmarkerPromise = null
      throw error
    })
  }
  return landmarkerPromise
}

async function createFaceLandmarker(): Promise<FaceLandmarker> {
  const vision = await FilesetResolver.forVisionTasks(WASM_BASE_URL)

  // The GPU is faster, but some phones and browsers can't start it.
  // If it fails, fall back to the CPU, which works everywhere.
  try {
    return await createWithDelegate(vision, 'GPU')
  } catch (gpuError) {
    console.warn('Face Landmarker: GPU unavailable, falling back to CPU.', gpuError)
    return createWithDelegate(vision, 'CPU')
  }
}

function createWithDelegate(vision: VisionFileset, delegate: 'GPU' | 'CPU') {
  return FaceLandmarker.createFromOptions(vision, {
    baseOptions: { modelAssetPath: MODEL_URL, delegate },
    runningMode: 'IMAGE', // a still photo, not a video stream
    numFaces: 1, // the selfie's subject; more faces would only slow it down
  })
}
