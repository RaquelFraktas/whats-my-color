/** The four season families the 12 palettes are grouped under. */
export type SeasonFamily = 'Spring' | 'Summer' | 'Autumn' | 'Winter'

/**
 * A hex color such as '#1B2A4A'. The `#${string}` type makes TypeScript
 * reject values that don't start with '#', which catches common typos.
 */
export type HexColor = `#${string}`

export type Swatch = {
  name: string
  hex: HexColor
}

export type Palette = {
  /** Unique, stable identifier, e.g. 'true-spring'. Not shown to the user. */
  id: string
  /** Display name shown on the card. */
  name: string
  family: SeasonFamily
  swatches: Swatch[]
}

/**
 * SAMPLE DATA: placeholders until the real season names and hex values are in.
 * Sample A is light and Sample B is dark, so the hex labels can be checked on both.
 */
export const palettes: Palette[] = [
  {
    id: 'sample-a',
    name: 'Sample Palette A',
    family: 'Spring',
    swatches: [
      { name: 'Placeholder 1', hex: '#FBE7A1' },
      { name: 'Placeholder 2', hex: '#FFB38A' },
      { name: 'Placeholder 3', hex: '#FFFFFF' },
    ],
  },
  {
    id: 'sample-b',
    name: 'Sample Palette B',
    family: 'Winter',
    swatches: [
      { name: 'Placeholder 1', hex: '#1B2A4A' },
      { name: 'Placeholder 2', hex: '#7A1F3D' },
      { name: 'Placeholder 3', hex: '#000000' },
    ],
  },
]
