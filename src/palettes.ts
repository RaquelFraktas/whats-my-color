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
  /**
   * Short plain-language labels for how the palette's colors lean.
   * Not shown in the app yet; used by scripts/suggest-palettes.ts.
   * Edit the wording freely.
   */
  traits: PaletteTraits
  swatches: Swatch[]
}

export type PaletteTraits = {
  /** Warm (golden) to cool (blue-based), e.g. 'warm', 'cool-neutral'. */
  warmth: string
  /** How light or deep the colors are, e.g. 'light', 'medium to deep'. */
  lightness: string
  /** Clear (bright, saturated) to soft (muted, greyed), e.g. 'soft'. */
  clarity: string
}

/**
 * The 12 seasonal palettes, three per family.
 *
 * Each family's three palettes lean a different way:
 *   Light / Deep: lean toward lightness or depth
 *   True:         leans fully warm (Spring, Autumn) or fully cool (Summer, Winter)
 *   Bright / Soft: lean toward clear, saturated color or muted, greyed color
 *
 * Each palette lists its colors grouped by color family (the `//` comments),
 * with its neutrals last. Edit names and hex values freely.
 */
export const palettes: Palette[] = [
  // ── Spring: warm, clear, light to medium ─────────────────────────
  {
    id: 'light-spring',
    name: 'Light Spring',
    family: 'Spring',
    traits: { warmth: 'warm-neutral, leans warm', lightness: 'light', clarity: 'clear but delicate' },
    // Light, warm, delicate.
    swatches: [
      // Peaches, corals and pinks
      { name: 'Peach', hex: '#FFB68F' },
      { name: 'Coral', hex: '#FF8A6B' },
      { name: 'Apricot', hex: '#F7A76C' },
      { name: 'Salmon', hex: '#FF9E93' },
      { name: 'Warm Rose', hex: '#FFA6BE' },
      { name: 'Blossom Pink', hex: '#F7C6D9' },
      // Yellows and greens
      { name: 'Buttercup', hex: '#FFE066' },
      { name: 'Golden Cream', hex: '#FFD98E' },
      { name: 'Light Chartreuse', hex: '#F2E08E' },
      { name: 'Bud Green', hex: '#B7D97F' },
      { name: 'Apple Green', hex: '#8FCB6B' },
      // Aquas, blues and violets
      { name: 'Mint', hex: '#A8E6CF' },
      { name: 'Light Turquoise', hex: '#6FD8D0' },
      { name: 'Sky Blue', hex: '#7FC8E8' },
      { name: 'Cornflower', hex: '#5FAEDB' },
      { name: 'Periwinkle', hex: '#A3B8E8' },
      { name: 'Light Violet', hex: '#C9A8E0' },
      { name: 'Orchid', hex: '#E4A8D2' },
      // Warm tints
      { name: 'Melon', hex: '#FFC2A8' },
      { name: 'Wheat', hex: '#DCC7A8' },
      // Neutrals
      { name: 'Ivory', hex: '#F6EFE2' },
      { name: 'Warm Sand', hex: '#E4D9C5' },
      { name: 'Camel', hex: '#C9A87C' },
      { name: 'Light Taupe', hex: '#9E8C74' },
      { name: 'Soft Denim Navy', hex: '#5C6B8A' },
    ],
  },
  {
    id: 'true-spring',
    name: 'True Spring',
    // "True" means "Warm" for the warm seasons (Spring, Autumn).
    alsoKnownAs: ['Warm Spring'],
    family: 'Spring',
    traits: { warmth: 'warm', lightness: 'light to medium', clarity: 'clear' },
    // Fully warm, clear, golden.
    swatches: [
      // Corals and oranges
      { name: 'Coral Orange', hex: '#FF7043' },
      { name: 'Bright Tangerine', hex: '#F4511E' },
      { name: 'Salmon Coral', hex: '#FF8A5C' },
      { name: 'Warm Poppy', hex: '#E85D4E' },
      // Golds and yellows
      { name: 'Golden Yellow', hex: '#FFB300' },
      { name: 'Daffodil', hex: '#FFD54F' },
      { name: 'Amber', hex: '#F9A825' },
      // Greens
      { name: 'Chartreuse', hex: '#C0CA33' },
      { name: 'Grass Green', hex: '#7CB342' },
      { name: 'Leaf Green', hex: '#43A047' },
      // Teals and blues
      { name: 'Warm Teal', hex: '#26A69A' },
      { name: 'Turquoise', hex: '#00BCD4' },
      { name: 'Aqua', hex: '#4DD0E1' },
      { name: 'Warm Sky Blue', hex: '#42A5F5' },
      // Accents
      { name: 'Warm Violet', hex: '#7E57C2' },
      { name: 'Warm Pink', hex: '#EC407A' },
      { name: 'Camellia', hex: '#F06292' },
      { name: 'Terracotta', hex: '#D84315' },
      { name: 'Warm Mushroom', hex: '#A1887F' },
      { name: 'Peach Blossom', hex: '#FFCCBC' },
      // Neutrals
      { name: 'Cream', hex: '#F2E6CE' },
      { name: 'Warm Beige', hex: '#D6B98C' },
      { name: 'Golden Tan', hex: '#B5854A' },
      { name: 'Warm Brown', hex: '#8A6234' },
      { name: 'Warm Denim', hex: '#4E6E82' },
    ],
  },
  {
    id: 'bright-spring',
    name: 'Bright Spring',
    family: 'Spring',
    traits: { warmth: 'warm-neutral, leans warm', lightness: 'medium, high contrast', clarity: 'very clear, saturated' },
    // Clear and saturated, warm-leaning, high contrast.
    swatches: [
      // Corals, oranges and golds
      { name: 'Hot Coral Red', hex: '#FF5252' },
      { name: 'Vivid Coral', hex: '#FF6E40' },
      { name: 'Bright Orange', hex: '#FF3D00' },
      { name: 'Vivid Gold', hex: '#FFC400' },
      { name: 'Lemon', hex: '#FFEA00' },
      // Greens and turquoise
      { name: 'Bright Lime', hex: '#AEEA00' },
      { name: 'Vivid Green', hex: '#64DD17' },
      { name: 'Emerald', hex: '#00C853' },
      { name: 'Bright Jade', hex: '#00BFA5' },
      { name: 'Electric Turquoise', hex: '#00E5FF' },
      // Blues and violets
      { name: 'Vivid Blue', hex: '#00B0FF' },
      { name: 'True Bright Blue', hex: '#2979FF' },
      { name: 'Bright Violet', hex: '#651FFF' },
      { name: 'Vivid Orchid', hex: '#D500F9' },
      // Pinks
      { name: 'Hot Pink', hex: '#FF4081' },
      { name: 'Bright Fuchsia', hex: '#F50057' },
      { name: 'Clear Pink', hex: '#FF80AB' },
      // More brights
      { name: 'Bright Mint', hex: '#1DE9B6' },
      { name: 'Bright Apricot', hex: '#FFAB40' },
      { name: 'Spring Green', hex: '#B2FF59' },
      // Neutrals
      { name: 'Bright Ivory', hex: '#FFFDF5' },
      { name: 'Warm Stone', hex: '#D7CCC8' },
      { name: 'Warm Cocoa', hex: '#8D6E63' },
      { name: 'Dark Warm Brown', hex: '#3E2723' },
      { name: 'Bright Navy', hex: '#1A3A5C' },
    ],
  },

  // ── Summer: cool, soft, light to medium ──────────────────────────
  {
    id: 'light-summer',
    name: 'Light Summer',
    family: 'Summer',
    traits: { warmth: 'cool-neutral, leans cool', lightness: 'light', clarity: 'soft' },
    // Light, cool, gentle.
    swatches: [
      // Pinks and roses
      { name: 'Powder Pink', hex: '#F2C4D0' },
      { name: 'Dusty Rose', hex: '#E5A9BC' },
      { name: 'Rose Pink', hex: '#D98BA5' },
      { name: 'Soft Raspberry', hex: '#C2739A' },
      // Lilacs and blues
      { name: 'Soft Lilac', hex: '#B8A4CC' },
      { name: 'Periwinkle', hex: '#A6A9D6' },
      { name: 'Powder Blue', hex: '#93B4DB' },
      { name: 'Cornflower', hex: '#7FA8CC' },
      { name: 'Soft Denim', hex: '#6C97BF' },
      // Aquas and greens
      { name: 'Sea Glass', hex: '#9CC8D6' },
      { name: 'Soft Jade', hex: '#A8CFC4' },
      { name: 'Cool Mint', hex: '#8FBFAE' },
      { name: 'Soft Sage', hex: '#B7CDA6' },
      // Soft yellows
      { name: 'Pale Citron', hex: '#D6D9A8' },
      { name: 'Soft Butter', hex: '#F0E1B8' },
      // Soft accents and tints
      { name: 'Rose Beige', hex: '#E8C7C0' },
      { name: 'Mauve', hex: '#C9A9B5' },
      { name: 'Soft Plum', hex: '#8E7C9E' },
      { name: 'Light Steel Blue', hex: '#B0C4DE' },
      { name: 'Pale Orchid', hex: '#DCC9DE' },
      // Neutrals
      { name: 'Soft White', hex: '#F4F1EC' },
      { name: 'Pearl Gray', hex: '#D5D2CC' },
      { name: 'Light Cool Gray', hex: '#A9A6A2' },
      { name: 'Blue Gray', hex: '#7C8894' },
      { name: 'Soft Navy', hex: '#4A5C78' },
    ],
  },
  {
    id: 'true-summer',
    name: 'True Summer',
    // "True" means "Cool" for the cool seasons (Summer, Winter).
    alsoKnownAs: ['Cool Summer'],
    family: 'Summer',
    traits: { warmth: 'cool', lightness: 'light to medium', clarity: 'soft' },
    // Fully cool, medium depth, softly muted.
    swatches: [
      // Pinks and berries
      { name: 'Cool Raspberry', hex: '#C2185B' },
      { name: 'Rose Red', hex: '#D81B60' },
      { name: 'Soft Rose', hex: '#E091AE' },
      { name: 'Dusty Pink', hex: '#C97B9B' },
      { name: 'Cool Berry', hex: '#A85C7A' },
      // Purples and blues
      { name: 'Soft Plum', hex: '#7E5A82' },
      { name: 'Cool Lavender', hex: '#9575CD' },
      { name: 'Periwinkle Blue', hex: '#7986CB' },
      { name: 'Cornflower', hex: '#5C7CB0' },
      { name: 'Cool Blue', hex: '#3F6FA8' },
      // Teals and greens
      { name: 'Teal Blue', hex: '#4A8FA8' },
      { name: 'Soft Teal', hex: '#6DA9B5' },
      { name: 'Cool Jade', hex: '#88B5AA' },
      { name: 'Soft Emerald', hex: '#6E9E8A' },
      { name: 'Soft Sage', hex: '#A3BCA0' },
      // Tints and accents
      { name: 'Dusty Blue', hex: '#B9C6D6' },
      { name: 'Soft Orchid', hex: '#D0C0D8' },
      { name: 'Pale Rose', hex: '#E8D5DC' },
      { name: 'Slate', hex: '#8895A8' },
      { name: 'Cool Aubergine', hex: '#5D4E6D' },
      // Neutrals
      { name: 'Soft White', hex: '#F0EFEC' },
      { name: 'Cool Gray', hex: '#C7C6C4' },
      { name: 'Medium Gray', hex: '#8E8F92' },
      { name: 'Blue Gray', hex: '#5A6B7C' },
      { name: 'Cool Navy', hex: '#2F4058' },
    ],
  },
  {
    id: 'soft-summer',
    name: 'Soft Summer',
    family: 'Summer',
    traits: { warmth: 'cool-neutral, leans cool', lightness: 'medium', clarity: 'very soft, greyed' },
    // Muted and greyed, cool-leaning.
    swatches: [
      // Roses and plums
      { name: 'Dusty Rose', hex: '#C08497' },
      { name: 'Soft Berry', hex: '#A5677A' },
      { name: 'Muted Plum', hex: '#8F5F6E' },
      { name: 'Soft Mauve', hex: '#B08BA5' },
      // Lilacs, blues and teal
      { name: 'Dusty Lilac', hex: '#8E7C9E' },
      { name: 'Dusty Periwinkle', hex: '#7A809E' },
      { name: 'Slate Blue', hex: '#6E8CA0' },
      { name: 'Soft Teal', hex: '#5C7D8A' },
      // Greens
      { name: 'Muted Jade', hex: '#7FA398' },
      { name: 'Sage', hex: '#8FA88B' },
      { name: 'Soft Moss', hex: '#A8B29A' },
      { name: 'Soft Olive', hex: '#C0BFA0' },
      // Soft accents and tints
      { name: 'Oat', hex: '#D6C7B0' },
      { name: 'Rose Beige', hex: '#C9A99B' },
      { name: 'Soft Cocoa', hex: '#A88F87' },
      { name: 'Dusty Blue', hex: '#B7C4CC' },
      { name: 'Cloud Blue', hex: '#9CAAB5' },
      { name: 'Muted Aubergine', hex: '#6B5E70' },
      { name: 'Eucalyptus', hex: '#87968F' },
      { name: 'Pale Dusty Pink', hex: '#D9C4C9' },
      // Neutrals
      { name: 'Soft White', hex: '#EDEAE4' },
      { name: 'Greige', hex: '#C4BEB4' },
      { name: 'Mushroom', hex: '#9A938A' },
      { name: 'Soft Charcoal', hex: '#6F6C68' },
      { name: 'Soft Navy', hex: '#3F4A57' },
    ],
  },

  // ── Autumn: warm, muted to rich, medium to deep ──────────────────
  {
    id: 'soft-autumn',
    name: 'Soft Autumn',
    family: 'Autumn',
    traits: { warmth: 'warm-neutral, leans warm', lightness: 'medium', clarity: 'very soft, greyed' },
    // Muted and earthy, warm-leaning.
    swatches: [
      // Corals, rusts and roses
      { name: 'Salmon', hex: '#D98A76' },
      { name: 'Soft Terracotta', hex: '#C4705C' },
      { name: 'Muted Rust', hex: '#B5654A' },
      { name: 'Warm Rose Beige', hex: '#C98F7A' },
      { name: 'Dusty Brick', hex: '#B07C7C' },
      { name: 'Soft Mulberry', hex: '#A86F7E' },
      // Mushroom and golds
      { name: 'Warm Mushroom', hex: '#8E7C6E' },
      { name: 'Soft Gold', hex: '#C4A76A' },
      { name: 'Wheat', hex: '#D6BC7E' },
      { name: 'Moss Gold', hex: '#A89B5C' },
      // Greens and teals
      { name: 'Sage Green', hex: '#87905F' },
      { name: 'Olive', hex: '#6E7D5B' },
      { name: 'Muted Forest', hex: '#5E7A6B' },
      { name: 'Soft Teal', hex: '#6F9188' },
      // Blues
      { name: 'Dusty Blue', hex: '#7E9AA5' },
      { name: 'Slate Blue', hex: '#5F7386' },
      // Soft accents
      { name: 'Soft Plum Rose', hex: '#B58F9E' },
      { name: 'Soft Peach Beige', hex: '#DCC0A8' },
      { name: 'Pecan', hex: '#96795F' },
      { name: 'Rosewood', hex: '#C1A192' },
      // Neutrals
      { name: 'Soft Cream', hex: '#F0E8D8' },
      { name: 'Oat', hex: '#D3C3A8' },
      { name: 'Camel', hex: '#B79B75' },
      { name: 'Warm Taupe', hex: '#8C7A62' },
      { name: 'Soft Olive Brown', hex: '#57503F' },
    ],
  },
  {
    id: 'true-autumn',
    name: 'True Autumn',
    // "True" means "Warm" for the warm seasons (Spring, Autumn).
    alsoKnownAs: ['Warm Autumn'],
    family: 'Autumn',
    traits: { warmth: 'warm', lightness: 'medium to deep', clarity: 'rich, softly muted' },
    // Fully warm, rich, golden.
    swatches: [
      // Oranges and reds
      { name: 'Rust', hex: '#C1440E' },
      { name: 'Pumpkin', hex: '#D2691E' },
      { name: 'Burnt Orange', hex: '#B7410E' },
      { name: 'Sienna', hex: '#A0522D' },
      { name: 'Brick Red', hex: '#8B3A2E' },
      // Golds
      { name: 'Mustard', hex: '#B8860B' },
      { name: 'Goldenrod', hex: '#DAA520' },
      { name: 'Antique Gold', hex: '#C9A227' },
      // Greens, teals and blue
      { name: 'Olive', hex: '#808000' },
      { name: 'Moss Green', hex: '#6B8E23' },
      { name: 'Fern Green', hex: '#4F7942' },
      { name: 'Forest Teal', hex: '#2E5E4E' },
      { name: 'Deep Teal', hex: '#1F6F78' },
      { name: 'Warm Petrol Blue', hex: '#3D6E8F' },
      // Earth tones and accents
      { name: 'Chestnut', hex: '#7C4D3A' },
      { name: 'Terracotta', hex: '#96604A' },
      { name: 'Warm Plum', hex: '#A0637C' },
      { name: 'Warm Coral Clay', hex: '#C97B5C' },
      { name: 'Amber', hex: '#D9A066' },
      { name: 'Bronze Olive', hex: '#7B683F' },
      // Neutrals
      { name: 'Warm Cream', hex: '#F2E7D0' },
      { name: 'Camel', hex: '#C9A87C' },
      { name: 'Golden Brown', hex: '#8B6B45' },
      { name: 'Coffee', hex: '#5A4632' },
      { name: 'Deep Olive', hex: '#4A5340' },
    ],
  },
  {
    id: 'deep-autumn',
    name: 'Deep Autumn',
    family: 'Autumn',
    traits: { warmth: 'warm-neutral, leans warm', lightness: 'deep', clarity: 'rich' },
    // Dark and rich, warm-leaning.
    swatches: [
      // Reds and rusts
      { name: 'Mahogany', hex: '#7B241C' },
      { name: 'Deep Brick', hex: '#943126' },
      { name: 'Tomato Red', hex: '#A93226' },
      { name: 'Dark Rust', hex: '#6E2C00' },
      // Golds and ambers
      { name: 'Deep Amber', hex: '#B9770E' },
      { name: 'Dark Mustard', hex: '#9A7D0A' },
      { name: 'Bronze Gold', hex: '#7D6608' },
      // Greens and teals
      { name: 'Dark Olive', hex: '#4D5320' },
      { name: 'Forest Green', hex: '#1E5631' },
      { name: 'Deep Pine', hex: '#0E4B3F' },
      { name: 'Dark Teal', hex: '#0B5345' },
      { name: 'Deep Petrol', hex: '#154360' },
      // Purples and wines
      { name: 'Aubergine', hex: '#4A235A' },
      { name: 'Deep Plum', hex: '#6C3483' },
      { name: 'Wine Rose', hex: '#7B3F51' },
      // Earth tones
      { name: 'Deep Terracotta', hex: '#8E4B3C' },
      { name: 'Coffee Brown', hex: '#5D4037' },
      { name: 'Burnt Amber', hex: '#C0703C' },
      { name: 'Cinnamon', hex: '#8A5A44' },
      { name: 'Dark Moss', hex: '#3B4A3F' },
      // Neutrals
      { name: 'Warm Cream', hex: '#EDE0C8' },
      { name: 'Dark Camel', hex: '#A08963' },
      { name: 'Chocolate', hex: '#6B4F33' },
      { name: 'Dark Mahogany', hex: '#3E2A1E' },
      { name: 'Deep Olive', hex: '#2F3325' },
    ],
  },

  // ── Winter: cool, clear, high contrast, medium to deep ───────────
  {
    id: 'deep-winter',
    name: 'Deep Winter',
    family: 'Winter',
    traits: { warmth: 'cool-neutral, leans cool', lightness: 'deep', clarity: 'clear' },
    // Dark and dramatic, cool-leaning.
    swatches: [
      // Reds and wines
      { name: 'Ruby', hex: '#8E0B3A' },
      { name: 'Deep Crimson', hex: '#A4133C' },
      { name: 'Wine', hex: '#6A0F49' },
      // Purples and indigo
      { name: 'Deep Violet', hex: '#4A148C' },
      { name: 'Royal Purple', hex: '#38006B' },
      { name: 'Indigo', hex: '#311B92' },
      // Blues
      { name: 'Sapphire', hex: '#0D47A1' },
      { name: 'Deep Cobalt', hex: '#01579B' },
      // Teals and greens
      { name: 'Deep Teal', hex: '#006064' },
      { name: 'Pine Emerald', hex: '#00695C' },
      { name: 'Emerald Green', hex: '#1B5E20' },
      // Reds and pinks
      { name: 'True Red', hex: '#B71C1C' },
      { name: 'Magenta Wine', hex: '#880E4F' },
      { name: 'Cool Fuchsia', hex: '#C2185B' },
      // Icy tints
      { name: 'Icy Blue', hex: '#B3E5FC' },
      { name: 'Icy Lavender', hex: '#E1BEE7' },
      { name: 'Icy Pink', hex: '#F8BBD0' },
      { name: 'Icy Aqua', hex: '#B2DFDB' },
      // Dark neutrals
      { name: 'Blue Charcoal', hex: '#263238' },
      { name: 'Cool Espresso', hex: '#4E342E' },
      // Neutrals
      { name: 'Pure White', hex: '#FFFFFF' },
      { name: 'Icy Gray', hex: '#D6D6D6' },
      { name: 'Charcoal', hex: '#5A5A5A' },
      { name: 'True Black', hex: '#1C1C1C' },
      { name: 'Midnight Navy', hex: '#12243D' },
    ],
  },
  {
    id: 'true-winter',
    name: 'True Winter',
    // "True" means "Cool" for the cool seasons (Summer, Winter).
    alsoKnownAs: ['Cool Winter'],
    family: 'Winter',
    traits: { warmth: 'cool', lightness: 'medium to deep', clarity: 'clear, crisp' },
    // Fully cool, crisp, icy contrasts.
    swatches: [
      // Reds and pinks
      { name: 'True Red', hex: '#D50000' },
      { name: 'Cool Fuchsia', hex: '#C51162' },
      // Purples and violets
      { name: 'Vivid Purple', hex: '#AA00FF' },
      { name: 'Royal Violet', hex: '#6200EA' },
      // Blues
      { name: 'Cobalt', hex: '#304FFE' },
      { name: 'True Blue', hex: '#2962FF' },
      { name: 'Bright Sapphire', hex: '#0091EA' },
      // Turquoise and greens
      { name: 'Cool Turquoise', hex: '#00B8D4' },
      { name: 'Cool Emerald', hex: '#00BFA5' },
      { name: 'Pine Teal', hex: '#00897B' },
      { name: 'True Emerald', hex: '#1B5E20' },
      // Deep accents
      { name: 'Deep Magenta', hex: '#880E4F' },
      { name: 'Deep Purple', hex: '#4A148C' },
      // Icy tints
      { name: 'Icy Blue', hex: '#B3E5FC' },
      { name: 'Icy Lilac', hex: '#E1BEE7' },
      { name: 'Icy Pink', hex: '#F8BBD0' },
      { name: 'Icy Aqua', hex: '#B2EBF2' },
      { name: 'Icy Lavender White', hex: '#E8EAF6' },
      // Neutrals
      { name: 'Navy', hex: '#1A237E' },
      { name: 'Silver Gray', hex: '#B0BEC5' },
      { name: 'Pure White', hex: '#FFFFFF' },
      { name: 'Icy White', hex: '#E8EAF6' },
      { name: 'Cool Gray', hex: '#78909C' },
      { name: 'Charcoal', hex: '#37474F' },
      { name: 'True Black', hex: '#000000' },
    ],
  },
  {
    id: 'bright-winter',
    name: 'Bright Winter',
    alsoKnownAs: ['Clear Winter'],
    family: 'Winter',
    traits: { warmth: 'cool-neutral, leans cool', lightness: 'medium, high contrast', clarity: 'very clear, saturated' },
    // Clear and electric, cool-leaning, highest contrast.
    swatches: [
      // Reds and pinks
      { name: 'Electric Red', hex: '#FF1744' },
      { name: 'Hot Pink', hex: '#F50057' },
      { name: 'Bright Rose', hex: '#FF4081' },
      // Purples and violets
      { name: 'Vivid Orchid', hex: '#D500F9' },
      { name: 'Electric Purple', hex: '#AA00FF' },
      { name: 'Bright Violet', hex: '#651FFF' },
      // Blues
      { name: 'Electric Blue', hex: '#3D5AFE' },
      { name: 'Vivid Azure', hex: '#2979FF' },
      { name: 'Bright Sapphire', hex: '#00B0FF' },
      // Turquoise and greens
      { name: 'Electric Turquoise', hex: '#00E5FF' },
      { name: 'Bright Aqua', hex: '#1DE9B6' },
      { name: 'Vivid Green', hex: '#00E676' },
      { name: 'Emerald', hex: '#00C853' },
      { name: 'Bright Lime', hex: '#76FF03' },
      // Yellow
      { name: 'Lemon Yellow', hex: '#FFEA00' },
      // Icy tints
      { name: 'Icy Blue', hex: '#B3E5FC' },
      { name: 'Icy Pink', hex: '#F8BBD0' },
      { name: 'Icy Lilac', hex: '#E1BEE7' },
      // Deep accents
      { name: 'Deep Fuchsia', hex: '#C51162' },
      { name: 'Deep Navy', hex: '#1A237E' },
      // Neutrals
      { name: 'Pure White', hex: '#FFFFFF' },
      { name: 'Bright Ice', hex: '#ECEFF1' },
      { name: 'Cool Slate', hex: '#607D8B' },
      { name: 'True Black', hex: '#212121' },
      { name: 'Bright Navy', hex: '#0D1B3E' },
    ],
  },
]
