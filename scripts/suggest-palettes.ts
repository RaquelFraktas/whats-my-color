/**
 * LOCAL EXPERIMENT: ask a free OpenRouter text model which two palettes are
 * worth trying, given three skin hex colors copied from the debug swatches.
 *
 * Only the three hex values and the palette data in src/palettes.ts are sent.
 * No photo or landmarks leave the browser; this script never sees them.
 *
 * Setup (once): create .env.local in the project root (it's gitignored):
 *   OPENROUTER_API_KEY=sk-or-...
 *   OPENROUTER_MODEL=google/gemma-4-31b-it:free
 *
 * Run:
 *   npm run suggest -- --left '#C8A08A' --right '#C49B85' --forehead '#CFA893'
 */
import { existsSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { palettes, type HexColor, type Palette, type Swatch } from '../src/palettes.ts'

const ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions'
const TIMEOUT_MS = 90_000

// ── Entry point ─────────────────────────────────────────────────────

main().catch((error: unknown) => {
  fail(error instanceof Error ? error.message : String(error))
})

async function main() {
  if (existsSync('.env.local')) process.loadEnvFile('.env.local')

  const skin = readSkinArgs()
  const { apiKey, model } = readConfig()

  console.log(`Model: ${model}`)
  console.log(
    `Skin samples: left cheek ${skin.left}, right cheek ${skin.right}, forehead ${skin.forehead}`,
  )
  console.log('Asking for two palettes to try…\n')

  const reply = await askModel(apiKey, model, buildPrompt(skin))
  const result = parseAndValidate(reply)
  printResult(result)
}

// ── Input ───────────────────────────────────────────────────────────

type SkinSamples = { left: HexColor; right: HexColor; forehead: HexColor }

function readSkinArgs(): SkinSamples {
  const { values } = parseArgs({
    options: {
      left: { type: 'string' },
      right: { type: 'string' },
      forehead: { type: 'string' },
    },
  })

  const missing = (['left', 'right', 'forehead'] as const).filter((key) => !values[key])
  if (missing.length > 0) {
    fail(
      `Missing ${missing.map((key) => `--${key}`).join(', ')}.\n` +
        `Example: npm run suggest -- --left '#C8A08A' --right '#C49B85' --forehead '#CFA893'`,
    )
  }

  return {
    left: normalizeHex(values.left!, '--left'),
    right: normalizeHex(values.right!, '--right'),
    forehead: normalizeHex(values.forehead!, '--forehead'),
  }
}

/** Accepts 'c8a08a' or '#C8A08A' and returns '#C8A08A'. */
function normalizeHex(value: string, flag: string): HexColor {
  const match = value.trim().match(/^#?([0-9a-f]{6})$/i)
  if (!match) fail(`${flag} must be a six-digit hex color like #C8A08A (got "${value}").`)
  return `#${match[1].toUpperCase()}`
}

function readConfig() {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim()
  const model = process.env.OPENROUTER_MODEL?.trim()

  if (!apiKey) fail('OPENROUTER_API_KEY is not set. Add it to .env.local (see the top of this file).')
  if (!model) {
    fail('OPENROUTER_MODEL is not set. Add a free model to .env.local, e.g. google/gemma-4-31b-it:free')
  }
  // Guard against accidentally running a paid model.
  if (!model.endsWith(':free')) {
    fail(`OPENROUTER_MODEL must be a free model ending in ":free" (got "${model}").`)
  }
  return { apiKey, model }
}

// ── Prompt ──────────────────────────────────────────────────────────

function buildPrompt(skin: SkinSamples): { system: string; user: string } {
  const system = [
    'You help people choose seasonal color palettes to try on.',
    'You get three skin colors sampled from a single selfie, plus a fixed list of palettes.',
    'The samples are affected by lighting, white balance, makeup and camera processing,',
    'so you cannot determine anyone\'s "true" season. Suggest palettes to try, not a diagnosis.',
    'Use only palette ids and swatches from the list. Reply with JSON only, no other text.',
  ].join(' ')

  const paletteList = palettes.map(describePalette).join('\n\n')

  const user = `Skin samples (hex, from one photo):
- left cheek: ${skin.left}
- right cheek: ${skin.right}
- forehead: ${skin.forehead}

Palettes (id, traits, then swatches as "name hex"):

${paletteList}

Pick TWO DIFFERENT palettes worth trying. For each, pick ONE swatch from that same
palette that would be a good first color to hold up to the face.

Reply with exactly this JSON shape:
{
  "suggestions": [
    { "paletteId": "<id from the list>", "swatch": { "name": "<exact swatch name>", "hex": "<exact hex>" }, "why": "<one or two sentences>" },
    { "paletteId": "<a different id>", "swatch": { "name": "<exact swatch name>", "hex": "<exact hex>" }, "why": "<one or two sentences>" }
  ],
  "uncertainty": "<one or two sentences on what is uncertain about these suggestions>"
}`

  return { system, user }
}

function describePalette(palette: Palette): string {
  const { warmth, lightness, clarity } = palette.traits
  const swatches = palette.swatches.map((swatch) => `${swatch.name} ${swatch.hex}`).join('; ')
  return (
    `id: ${palette.id} (${palette.name})\n` +
    `traits: warmth ${warmth}; lightness ${lightness}; clarity ${clarity}\n` +
    `swatches: ${swatches}`
  )
}

// ── OpenRouter call ─────────────────────────────────────────────────

async function askModel(
  apiKey: string,
  model: string,
  prompt: { system: string; user: string },
): Promise<string> {
  let response: Response
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'X-Title': 'Palette suggestion experiment',
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: prompt.system },
          { role: 'user', content: prompt.user },
        ],
        // Low temperature so daylight vs indoor runs differ because of the
        // colors, not because of randomness. Ignored by models that don't support it.
        temperature: 0.2,
        response_format: { type: 'json_object' },
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
  } catch (error) {
    if (error instanceof Error && error.name === 'TimeoutError') {
      throw new Error(`The model didn't answer within ${TIMEOUT_MS / 1000}s. Free models can be slow; try again.`)
    }
    throw new Error(`Couldn't reach OpenRouter: ${error instanceof Error ? error.message : error}`)
  }

  const body = (await response.json().catch(() => null)) as OpenRouterResponse | null

  if (!response.ok || body?.error) {
    throw new Error(describeApiError(response.status, body?.error?.message))
  }

  const content = body?.choices?.[0]?.message?.content
  if (typeof content !== 'string' || content.trim() === '') {
    throw new Error('The model returned an empty answer. Try again, or try a different :free model.')
  }
  return content
}

type OpenRouterResponse = {
  error?: { code?: number; message?: string }
  choices?: { message?: { content?: string | null } }[]
}

function describeApiError(status: number, message = '(no details)'): string {
  switch (status) {
    case 401:
      return `OpenRouter rejected the API key (401). Check OPENROUTER_API_KEY.\nDetails: ${message}`
    case 402:
      return `OpenRouter says the account has no usable credit (402).\nDetails: ${message}`
    case 404:
      return `Model not found (404). Free models come and go; check OPENROUTER_MODEL.\nDetails: ${message}`
    case 429:
      return (
        'Free model quota or rate limit reached (429). Free models have per-minute and per-day ' +
        `limits; wait and try again, or try a different :free model.\nDetails: ${message}`
      )
    default:
      return `OpenRouter request failed (HTTP ${status}).\nDetails: ${message}`
  }
}

// ── Validation ──────────────────────────────────────────────────────

type Suggestion = { palette: Palette; swatch: Swatch; why: string }
type Result = { suggestions: [Suggestion, Suggestion]; uncertainty: string }

/** Checks the model's JSON against the real palette data. Throws listing every problem found. */
function parseAndValidate(reply: string): Result {
  const data = extractJson(reply)
  const problems: string[] = []

  const raw = isObject(data) ? data : {}
  const rawSuggestions = Array.isArray(raw.suggestions) ? raw.suggestions : []
  if (rawSuggestions.length !== 2) {
    problems.push(`expected exactly 2 suggestions, got ${rawSuggestions.length}`)
  }

  const suggestions: Suggestion[] = []
  rawSuggestions.slice(0, 2).forEach((item: unknown, i: number) => {
    const label = `suggestion ${i + 1}`
    const s = isObject(item) ? item : {}

    const palette = palettes.find((p) => p.id === s.paletteId)
    if (!palette) {
      problems.push(`${label}: unknown palette id ${JSON.stringify(s.paletteId)}`)
      return
    }

    const rawSwatch = isObject(s.swatch) ? s.swatch : {}
    const name = typeof rawSwatch.name === 'string' ? rawSwatch.name.trim() : ''
    const hex = typeof rawSwatch.hex === 'string' ? rawSwatch.hex.trim().toUpperCase() : ''
    const swatch = palette.swatches.find(
      (sw) => sw.name.toLowerCase() === name.toLowerCase() && sw.hex.toUpperCase() === hex,
    )
    if (!swatch) {
      problems.push(
        `${label}: swatch ${JSON.stringify(rawSwatch.name)} ${JSON.stringify(rawSwatch.hex)} ` +
          `is not in ${palette.id}`,
      )
    }

    const why = typeof s.why === 'string' ? s.why.trim() : ''
    if (!why) problems.push(`${label}: missing "why"`)

    if (swatch && why) suggestions.push({ palette, swatch, why })
  })

  if (suggestions.length === 2 && suggestions[0].palette.id === suggestions[1].palette.id) {
    problems.push('both suggestions use the same palette')
  }

  const uncertainty = typeof raw.uncertainty === 'string' ? raw.uncertainty.trim() : ''
  if (!uncertainty) problems.push('missing "uncertainty"')

  if (problems.length > 0) {
    throw new Error(
      'The model returned invalid data, so nothing was printed as a suggestion.\n' +
        problems.map((p) => `  - ${p}`).join('\n') +
        `\n\nRaw reply:\n${reply.trim()}`,
    )
  }
  return { suggestions: suggestions as [Suggestion, Suggestion], uncertainty }
}

/** Pulls the JSON object out of a reply that may include code fences or reasoning text. */
function extractJson(reply: string): unknown {
  const withoutThinking = reply.replace(/<think>[\s\S]*?<\/think>/g, '')
  const start = withoutThinking.indexOf('{')
  const end = withoutThinking.lastIndexOf('}')
  if (start === -1 || end <= start) {
    throw new Error(`The model's reply contained no JSON.\n\nRaw reply:\n${reply.trim()}`)
  }
  try {
    return JSON.parse(withoutThinking.slice(start, end + 1))
  } catch {
    throw new Error(`The model's reply wasn't valid JSON.\n\nRaw reply:\n${reply.trim()}`)
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

// ── Output ──────────────────────────────────────────────────────────

function printResult({ suggestions, uncertainty }: Result) {
  console.log('Two palettes to try:\n')
  suggestions.forEach(({ palette, swatch, why }, i) => {
    const { warmth, lightness, clarity } = palette.traits
    console.log(`${i + 1}. ${palette.name} (${palette.id})`)
    console.log(`   Traits: ${warmth}; ${lightness}; ${clarity}`)
    console.log(`   Try first: ${swatch.name} ${swatch.hex}`)
    console.log(`   Why: ${why}\n`)
  })
  console.log(`Uncertain: ${uncertainty}`)
}

function fail(message: string): never {
  console.error(`\nError: ${message}`)
  process.exit(1)
}
