
type Raw = Record<string, unknown>

function isRecord(value: unknown): value is Raw {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function pick(raw: Raw, keys: string[]): unknown {
  for (const key of keys) {
    const value = raw[key]
    if (value !== undefined && value !== null && value !== '') return value
  }
  return undefined
}

function asString(value: unknown): string | undefined {
  return typeof value === 'string' || typeof value === 'number' ? String(value) : undefined
}

function asNumber(value: unknown): number | undefined {
  const n = typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : NaN
  return Number.isFinite(n) ? n : undefined
}

export function extractList(data: unknown): unknown[] {
  if (Array.isArray(data)) return data
  if (isRecord(data) && Array.isArray(data.results)) return data.results
  return []
}

export function toGame(input: unknown): Game {
  const raw: Raw = isRecord(input) ? input : {}

  return {
    id: asString(pick(raw, ['id', 'gameId'])) ?? '',
    name: asString(pick(raw, ['name', 'gameName'])) ?? 'Jogo sem nome',
    imageUrl: asString(pick(raw, ['background_image'])),
    rating: asNumber(pick(raw, ['rating', 'gameRating'])),
  }
}