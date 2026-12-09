import { PaletteCard } from '../components/PaletteCard'
import { palettes } from '../palettes'

/** The /palettes page: one card per palette. Display only for now. */
export function PalettesPage() {
  return (
    <section aria-labelledby="palettes-heading" className="flex flex-col gap-3">
      <h2 id="palettes-heading" className="text-lg font-semibold">
        Palettes
      </h2>
      <ul className="flex flex-col gap-4">
        {palettes.map((palette) => (
          <li key={palette.id}>
            <PaletteCard palette={palette} />
          </li>
        ))}
      </ul>
    </section>
  )
}
