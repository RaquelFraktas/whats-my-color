import type { NormalizedLandmark } from '@mediapipe/tasks-vision'
import type { HexColor } from '../palettes'

export type SampleRegion = 'leftCheek' | 'rightCheek' | 'forehead'

export type ColorSample = {
  region: SampleRegion
  hex: HexColor
}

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
    return { region, hex: rgbToHex(r, g, b) }
  })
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
