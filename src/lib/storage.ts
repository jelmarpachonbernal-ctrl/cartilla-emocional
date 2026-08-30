import type { CheckIn } from './checkins'

const STORAGE_KEY = 'cartilla-emocional:checkins'

function isCheckIn(value: unknown): value is CheckIn {
  if (typeof value !== 'object' || value === null) return false
  const entry = value as Record<string, unknown>
  return (
    typeof entry.id === 'string' &&
    typeof entry.emotion === 'string' &&
    typeof entry.note === 'string' &&
    typeof entry.createdAt === 'string'
  )
}

export function loadCheckIns(): CheckIn[] {
  if (typeof localStorage === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isCheckIn)
  } catch {
    return []
  }
}

export function saveCheckIns(checkIns: readonly CheckIn[]): void {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checkIns))
  } catch {
    // Ignore quota or serialization errors; persistence is best-effort.
  }
}
