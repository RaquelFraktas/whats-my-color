import type { NormalizedLandmark } from '@mediapipe/tasks-vision'
import type { HexColor } from '../palettes'

export type SampleRegion = 'leftCheek' | 'rightCheek' | 'forehead'

export type ColorSample = {
  region: SampleRegion
  hex: HexColor
  /** TEMPORARY: median of a 5×5 patch around the same point, to compare with `hex`. */
  patchHex?: HexColor
}

const PATCH_RADIUS = 2

const LANDMARK_INDEX = {
  forehead: 151,
  cheekA: 50, 
  cheekB: 280, 
} as const

export function sampleLandmarkColors(
  img: HTMLImageElement,
  landmarks: NormalizedLandmark[],
): ColorSample[] {
  const canvas = document.createElement('canvas')
  canvas.width = img.naturalWidth
  canvas.height = img.naturalHeight
  const ctx = canvas.getContext('2d')
  if (!ctx) return []
  ctx.drawImage(img, 0, 0)

  const { cheekA, cheekB } = LANDMARK_INDEX
  const [left, right] =
    landmarks[cheekA].x <= landmarks[cheekB].x ? [cheekA, cheekB] : [cheekB, cheekA]

  const points: { region: SampleRegion; index: number }[] = [
    { region: 'leftCheek', index: left },
    { region: 'rightCheek', index: right },
    { region: 'forehead', index: LANDMARK_INDEX.forehead },
  ]

  return points.map(({ region, index }) => {
    const { x, y } = toPixel(landmarks[index], canvas.width, canvas.height)
    // getImageData returns [red, green, blue, alpha] for a 1×1 area.
    const [r, g, b] = ctx.getImageData(x, y, 1, 1).data
    const hex = rgbToHex(r, g, b)

    return { region, hex, patchHex: samplePatchHex(ctx, x, y, PATCH_RADIUS) }
  })
}

/**
 * Reads a square patch centered on (x, y) and returns the median color.
 * Each channel's median is taken on its own, so one dark pore or bright
 * highlight in the patch doesn't change the result.
 */
function samplePatchHex(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
): HexColor {
  const size = radius * 2 + 1
  // Slide the patch back inside the photo near an edge. getImageData returns
  // transparent black (0,0,0,0) outside the canvas, which would skew the median.
  const startX = clamp(x - radius, 0, ctx.canvas.width - size)
  const startY = clamp(y - radius, 0, ctx.canvas.height - size)
  const data = ctx.getImageData(startX, startY, size, size).data

  // data is flat: [R,G,B,A, R,G,B,A, ...], 4 numbers per pixel.
  const reds: number[] = []
  const greens: number[] = []
  const blues: number[] = []
  for (let i = 0; i < data.length; i += 4) {
    reds.push(data[i])
    greens.push(data[i + 1])
    blues.push(data[i + 2])
    // data[i + 3] is alpha, which isn't needed for a photo.
  }

  return rgbToHex(median(reds), median(greens), median(blues))
}

/** Middle value once sorted; the rounded average of the two middle values for an even count. */
function median(values: number[]): number {
  // A compare function is needed: plain .sort() orders numbers as text (10 before 9).
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 1 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2)
}

/**
 * Converts 0–1 landmark coordinates to a whole-pixel position in the photo.
 * Clamped, because a landmark can sit slightly outside the image.
 */
function toPixel(landmark: NormalizedLandmark, width: number, height: number) {
  return {
    x: clamp(Math.floor(landmark.x * width), 0, width - 1),
    y: clamp(Math.floor(landmark.y * height), 0, height - 1),
  }
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

/** 0–255 channels to "#RRGGBB". padStart turns 7 into "07", not "7". */
function rgbToHex(r: number, g: number, b: number): HexColor {
  const toHex = (channel: number) => channel.toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase() as HexColor
}
