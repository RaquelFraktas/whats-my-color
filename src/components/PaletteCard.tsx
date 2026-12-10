import type { Palette } from '../palettes'

type PaletteCardProps = {
  palette: Palette
  /** Key of the swatch currently zoomed by a tap (anywhere on the page), or null. */
  zoomedSwatchKey: string | null
  onSwatchTap: (swatchKey: string) => void
}

/** Identifies one swatch across the whole page, e.g. 'true-spring:2'. */
function swatchKey(paletteId: string, index: number) {
  return `${paletteId}:${index}`
}

/**
 * When any card on the page is hovered, every *other* card shrinks a little.
 * Read the first class right to left:
 *   scale-95                 shrink to 95%
 *   [&:not(:hover)]          ...if this card isn't the one being hovered
 *   group-has-[article:hover]/cards
 *                            ...and the page (the `group/cards` element) has
 *                               a hovered card <article> somewhere inside it
 *   [@media(hover:hover)]    ...only on devices with a mouse or trackpad, so a
 *                               tap on a phone doesn't leave the other cards shrunk.
 */
const shrinkWhenAnotherCardHovered =
  '[@media(hover:hover)]:group-has-[article:hover]/cards:[&:not(:hover)]:scale-95'

/** Shows one palette: its name and swatches. Display only. */
export function PaletteCard({ palette, zoomedSwatchKey, onSwatchTap }: PaletteCardProps) {
  return (
    <article
      className={`rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm motion-safe:transition motion-safe:duration-200 motion-safe:ease-out ${shrinkWhenAnotherCardHovered}`}
    >
      <div className="mb-3 md:flex md:items-baseline md:justify-between md:gap-3">
        <h4 className="font-semibold">{palette.name}</h4>
        {/* Only rendered for palettes that have aliases in palettes.ts. */}
        {palette.alsoKnownAs && (
          <p className="text-xs text-neutral-500 md:text-right">
            Also called {palette.alsoKnownAs.join(' or ')}
          </p>
        )}
      </div>

      <ul className="grid grid-cols-5">
        {palette.swatches.map((swatch, index) => {
          const key = swatchKey(palette.id, index)
          const isZoomed = key === zoomedSwatchKey

          return (
            <li key={key}>
              {/*
                The color comes from palettes.ts at runtime, so it goes in an
                inline style. Tailwind classes are fixed at build time.
                The inset ring keeps white swatches visible on the white card.

                Two zooms:
                - Mouse: `hover:` (only on devices that can hover).
                - Touch: tapping sets this swatch as zoomed. The
                  `[@media(hover:none)]:` prefix limits it to touch screens, so
                  on desktop a click doesn't leave a swatch stuck zoomed.
              */}
              <button
                type="button"
                aria-label={`${swatch.name}, ${swatch.hex}`}
                onClick={(event) => {
                  // Stop the tap from reaching the page, which un-zooms on any tap.
                  event.stopPropagation()
                  onSwatchTap(key)
                }}
                className={`relative block aspect-square w-full rounded-md ring-1 ring-black/10 ring-inset hover:z-10 hover:scale-125 hover:shadow-lg motion-safe:transition motion-safe:duration-200 motion-safe:ease-out ${
                  isZoomed
                    ? '[@media(hover:none)]:z-10 [@media(hover:none)]:scale-125 [@media(hover:none)]:shadow-lg'
                    : ''
                }`}
                style={{ backgroundColor: swatch.hex }}
              >
                {/*
                  The hex sits on its own light chip, so it stays readable on any
                  swatch color, light or dark, without calculating contrast.
                */}
                <span className="absolute bottom-1 left-1 rounded-sm bg-white/85 px-0.5 py-px font-mono text-[9px] leading-none text-neutral-900">
                  {swatch.hex}
                </span>
              </button>
              {/*
                Long names wrap to two lines, then end in "…". A single word
                too wide for the square breaks with a hyphen where the browser
                can (hyphens-auto, uses lang="en" on <html>), or just breaks
                (overflow-wrap:anywhere) where it can't. `title` shows the full
                name on hover.
              */}
              <p
                title={swatch.name}
                className="mt-1 line-clamp-2 min-h-[2lh] text-[11px] leading-tight hyphens-auto text-neutral-600 [overflow-wrap:anywhere]"
              >
                {swatch.name}
              </p>
            </li>
          )
        })}
      </ul>
    </article>
  )
}
