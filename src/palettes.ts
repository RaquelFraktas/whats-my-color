/** The four season families the 12 palettes are grouped under, in display order. */
export const seasonFamilies = ['Spring', 'Summer', 'Autumn', 'Winter'] as const

/** 'Spring' | 'Summer' | 'Autumn' | 'Winter', derived from the list above. */
export type SeasonFamily = (typeof seasonFamilies)[number]

/**
 * A short description of each season, shown under its heading on /palettes.
 * `Record<SeasonFamily, ...>` means every season must have an entry: leave one
 * out, or misspell a key, and TypeScript reports an error.
 */
export const seasonDescriptions: Record<SeasonFamily, { tagline: string; description: string }> = {
  Spring: {
    tagline: 'Warm and clear',
    description:
      'Light to bright, with a golden glow. Fresh, sunny shades like coral, apricot and spring green suit it better than dusty or icy tones.',
  },
  Summer: {
    tagline: 'Cool and soft',
    description:
      'Gentle and blue-based. Muted shades such as dusty rose, soft navy and hazy blue-green flatter it more than hot, vivid brights.',
  },
  Autumn: {
    tagline: 'Warm and deep',
    description:
      'Rich and earthy, at home in rust, olive, terracotta and gold. Icy shades and pastels tend to wash it out.',
  },
  Winter: {
    tagline: 'Cool and high-contrast',
    description:
      'Clear, saturated color like true red, cobalt and emerald, set against crisp black and white.',
  },
}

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
  /**
   * Other names color analysts use for this palette, shown under the name.
   * Optional (the `?`): leave it out when a palette has no common alias.
   */
  alsoKnownAs?: string[]
  family: SeasonFamily
  swatches: Swatch[]
}

/**
 * The 12 seasonal palettes, three per family.
 *
 * Each family's three palettes lean a different way:
 *   Light / Deep: lean toward lightness or depth
 *   True:         leans fully warm (Spring, Autumn) or fully cool (Summer, Winter)
 *   Bright / Soft: lean toward clear, saturated color or muted, greyed color
 *
 * Hex values are representative starting points, not an official standard:
 * color analysts' palettes vary. Edit them freely.
 */
export const palettes: Palette[] = [
  // ── Spring: warm, clear, light to medium ─────────────────────────
  {
    id: 'light-spring',
    name: 'Light Spring',
    family: 'Spring',
    // Light, warm, delicate.
    swatches: [
      { name: 'Peach', hex: '#FFCBA4' },
      { name: 'Light Coral', hex: '#F7A08C' },
      { name: 'Buttercup', hex: '#F9E08B' },
      { name: 'Light Aqua', hex: '#7FD8D2' },
      { name: 'Periwinkle', hex: '#A3B4E8' },
      { name: 'Warm Ivory', hex: '#FFF6E0' },
    ],
  },
  {
    id: 'true-spring',
    name: 'True Spring',
    // "True" means "Warm" for the warm seasons (Spring, Autumn).
    alsoKnownAs: ['Warm Spring'],
    family: 'Spring',
    // Fully warm, clear, golden.
    swatches: [
      { name: 'Coral', hex: '#FF6F4F' },
      { name: 'Golden Yellow', hex: '#FFC72C' },
      { name: 'Kelly Green', hex: '#4CBB17' },
      { name: 'Turquoise', hex: '#30C5C0' },
      { name: 'Warm Camel', hex: '#C69C6D' },
      { name: 'Ivory', hex: '#FFF8E7' },
    ],
  },
  {
    id: 'bright-spring',
    name: 'Bright Spring',
    family: 'Spring',
    // Clear and saturated, warm-leaning, high contrast.
    swatches: [
      { name: 'Poppy Red', hex: '#F0443A' },
      { name: 'Warm Hot Pink', hex: '#FF4FA3' },
      { name: 'Clear Yellow', hex: '#FFE135' },
      { name: 'Bright Turquoise', hex: '#00C4B3' },
      { name: 'Emerald', hex: '#00A36C' },
      { name: 'Bright Navy', hex: '#1F2F6B' },
    ],
  },

  // ── Summer: cool, soft, light to medium ──────────────────────────
  {
    id: 'light-summer',
    name: 'Light Summer',
    family: 'Summer',
    // Light, cool, gentle.
    swatches: [
      { name: 'Powder Blue', hex: '#B0CFE8' },
      { name: 'Rose Pink', hex: '#F2B5C4' },
      { name: 'Lavender', hex: '#C8B6E2' },
      { name: 'Soft Mint', hex: '#B8E2D2' },
      { name: 'Light Periwinkle', hex: '#9FA8DA' },
      { name: 'Soft White', hex: '#F5F3EE' },
    ],
  },
  {
    id: 'true-summer',
    name: 'True Summer',
    // "True" means "Cool" for the cool seasons (Summer, Winter).
    alsoKnownAs: ['Cool Summer'],
    family: 'Summer',
    // Fully cool, medium depth, softly muted.
    swatches: [
      { name: 'Raspberry', hex: '#B3446C' },
      { name: 'Cool Rose', hex: '#E58FAC' },
      { name: 'Cornflower Blue', hex: '#6F8FCF' },
      { name: 'Slate Blue', hex: '#4F6D8F' },
      { name: 'Cool Teal', hex: '#4A8C8C' },
      { name: 'Cool Grey', hex: '#9AA3AD' },
    ],
  },
  {
    id: 'soft-summer',
    name: 'Soft Summer',
    family: 'Summer',
    // Muted and greyed, cool-leaning.
    swatches: [
      { name: 'Dusty Rose', hex: '#C3949A' },
      { name: 'Mauve', hex: '#A57F95' },
      { name: 'Grey Green', hex: '#8FA39A' },
      { name: 'Muted Slate', hex: '#6F849C' },
      { name: 'Rose Taupe', hex: '#9E8A88' },
      { name: 'Soft Charcoal', hex: '#4A4E57' },
    ],
  },

  // ── Autumn: warm, muted to rich, medium to deep ──────────────────
  {
    id: 'soft-autumn',
    name: 'Soft Autumn',
    family: 'Autumn',
    // Muted and earthy, warm-leaning.
    swatches: [
      { name: 'Sage', hex: '#A3AE88' },
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Soft Salmon', hex: '#D99A86' },
      { name: 'Olive Khaki', hex: '#8E8B5C' },
      { name: 'Muted Teal', hex: '#5E8C84' },
      { name: 'Mushroom', hex: '#A89482' },
    ],
  },
  {
    id: 'true-autumn',
    name: 'True Autumn',
    // "True" means "Warm" for the warm seasons (Spring, Autumn).
    alsoKnownAs: ['Warm Autumn'],
    family: 'Autumn',
    // Fully warm, rich, golden.
    swatches: [
      { name: 'Rust', hex: '#B7410E' },
      { name: 'Mustard', hex: '#D8A31A' },
      { name: 'Pumpkin', hex: '#E07B39' },
      { name: 'Olive', hex: '#708238' },
      { name: 'Deep Teal', hex: '#1F6F6B' },
      { name: 'Chocolate', hex: '#5C3A21' },
    ],
  },
  {
    id: 'deep-autumn',
    name: 'Deep Autumn',
    family: 'Autumn',
    // Dark and rich, warm-leaning.
    swatches: [
      { name: 'Tomato Red', hex: '#B3261E' },
      { name: 'Deep Gold', hex: '#B8860B' },
      { name: 'Forest Green', hex: '#2F5233' },
      { name: 'Dark Teal', hex: '#14524D' },
      { name: 'Mahogany', hex: '#6B2D24' },
      { name: 'Dark Chocolate', hex: '#3D2418' },
    ],
  },

  // ── Winter: cool, clear, high contrast, medium to deep ───────────
  {
    id: 'deep-winter',
    name: 'Deep Winter',
    family: 'Winter',
    // Dark and dramatic, cool-leaning.
    swatches: [
      { name: 'True Red', hex: '#C8102E' },
      { name: 'Deep Emerald', hex: '#00704A' },
      { name: 'Royal Purple', hex: '#5B2A86' },
      { name: 'Midnight Navy', hex: '#14213D' },
      { name: 'Black', hex: '#000000' },
      { name: 'Pure White', hex: '#FFFFFF' },
    ],
  },
  {
    id: 'true-winter',
    name: 'True Winter',
    // "True" means "Cool" for the cool seasons (Summer, Winter).
    alsoKnownAs: ['Cool Winter'],
    family: 'Winter',
    // Fully cool, crisp, icy contrasts.
    swatches: [
      { name: 'Cherry Red', hex: '#D2042D' },
      { name: 'Fuchsia', hex: '#CC1F8A' },
      { name: 'Royal Blue', hex: '#1F3FBF' },
      { name: 'Pine Green', hex: '#01796F' },
      { name: 'Icy Pink', hex: '#F6D8E6' },
      { name: 'Black', hex: '#000000' },
    ],
  },
  {
    id: 'bright-winter',
    name: 'Bright Winter',
    alsoKnownAs: ['Clear Winter'],
    family: 'Winter',
    // Clear and electric, cool-leaning, highest contrast.
    swatches: [
      { name: 'Hot Pink', hex: '#FF1493' },
      { name: 'Electric Blue', hex: '#0070FF' },
      { name: 'Bright Emerald', hex: '#00A86B' },
      { name: 'Lemon Yellow', hex: '#FFF44F' },
      { name: 'Bright Red', hex: '#E4002B' },
      { name: 'Pure White', hex: '#FFFFFF' },
    ],
  },
]
