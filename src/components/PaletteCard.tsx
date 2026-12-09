import type { Palette } from '../palettes'

type PaletteCardProps = {
  palette: Palette
}

/** Shows one palette: its name, season family, and swatches. Display only. */
export function PaletteCard({ palette }: PaletteCardProps) {
  return (
    <article className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
      <header className="mb-3 flex items-baseline justify-between gap-2">
        <h3 className="font-semibold">{palette.name}</h3>
        <span className="shrink-0 rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs text-neutral-600">
          {palette.family}
        </span>
      </header>

      <ul className="grid grid-cols-3 gap-2">
        {palette.swatches.map((swatch) => (
          <li key={swatch.hex + swatch.name}>
            {/*
              The color comes from palettes.ts at runtime, so it goes in an
              inline style. Tailwind classes are fixed at build time.
              The inset ring keeps white swatches visible on the white card.
            */}
            <div
              className="relative aspect-square rounded-xl ring-1 ring-black/10 ring-inset"
              style={{ backgroundColor: swatch.hex }}
            >
              {/*
                The hex sits on its own light chip, so it stays readable on any
                swatch color, light or dark, without calculating contrast.
              */}
              <span className="absolute bottom-1.5 left-1.5 rounded bg-white/85 px-1 py-0.5 font-mono text-[10px] leading-none text-neutral-900">
                {swatch.hex}
              </span>
            </div>
            <p className="mt-1 truncate text-xs text-neutral-600">{swatch.name}</p>
          </li>
        ))}
      </ul>
    </article>
  )
}
