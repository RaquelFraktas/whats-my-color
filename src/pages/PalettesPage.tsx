import { useState } from 'react'
import { PaletteCard } from '../components/PaletteCard'
import { palettes, seasonDescriptions, seasonFamilies } from '../palettes'

/** The /palettes page: palettes grouped under their season family. Display only. */
export function PalettesPage() {
  // Which swatch is zoomed by a tap. Kept here, not in each card, so only one
  // swatch on the whole page is zoomed at a time.
  const [zoomedSwatchKey, setZoomedSwatchKey] = useState<string | null>(null)

  function handleSwatchTap(key: string) {
    // Tapping the zoomed swatch again un-zooms it; tapping another one switches.
    setZoomedSwatchKey((current) => (current === key ? null : key))
  }

  return (
    // `group/cards` names this element so each PaletteCard can react to
    // "is any card on this page hovered?" (see PaletteCard).
    <div
      className="group/cards mx-auto flex w-full max-w-3xl flex-col gap-6"
      onClick={() => setZoomedSwatchKey(null)}
    >
      <header className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Palettes</h2>
        <nav aria-label="Seasons" className="grid grid-cols-4 gap-2 text-sm md:max-w-md">
          {seasonFamilies.map((family) => (
            <a
              key={family}
              href={`#${family.toLowerCase()}`}
              className="rounded-full border border-neutral-300 bg-white py-1.5 text-center font-medium text-neutral-700 active:bg-neutral-100"
            >
              {family}
            </a>
          ))}
        </nav>
      </header>

      {seasonFamilies.map((family) => (
        <section
          key={family}
          id={family.toLowerCase()}
          aria-labelledby={`${family.toLowerCase()}-heading`}
          // Leaves room for the sticky header when jumping to a section.
          className="flex scroll-mt-20 flex-col gap-3"
        >
          <h3
            id={`${family.toLowerCase()}-heading`}
            className="text-sm font-semibold tracking-wide text-neutral-500 uppercase"
          >
            {family}
          </h3>
          <p className="-mt-1 text-sm text-neutral-600">
            <span className="font-medium text-neutral-800">
              {seasonDescriptions[family].tagline}.
            </span>{' '}
            {seasonDescriptions[family].description}
          </p>
          {/*
            Phone: one card per row. Desktop (md and up): two per row.
            With flex-wrap + justify-center, a card left alone on the last row
            is centered, whatever the number of cards.
            The width is half the row minus half the gap (gap-4 = 1rem).
          */}
          <ul className="flex flex-wrap justify-center gap-4">
            {palettes
              .filter((palette) => palette.family === family)
              .map((palette) => (
                <li key={palette.id} className="w-full md:w-[calc(50%-0.5rem)]">
                  <PaletteCard
                    palette={palette}
                    zoomedSwatchKey={zoomedSwatchKey}
                    onSwatchTap={handleSwatchTap}
                  />
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
