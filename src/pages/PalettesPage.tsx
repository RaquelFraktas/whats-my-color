import { PaletteCard } from '../components/PaletteCard'
import { palettes, seasonFamilies } from '../palettes'

/** The /palettes page: palettes grouped under their season family. Display only. */
export function PalettesPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Palettes</h2>

        {/* Jump links: plain #anchors, so the browser scrolls to each section. */}
        <nav aria-label="Seasons" className="grid grid-cols-4 gap-2 text-sm">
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
          <ul className="flex flex-col gap-4">
            {palettes
              .filter((palette) => palette.family === family)
              .map((palette) => (
                <li key={palette.id}>
                  <PaletteCard palette={palette} />
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
