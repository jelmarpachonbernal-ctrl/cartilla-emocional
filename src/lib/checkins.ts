import type { EmotionId } from '../data/emotions'

export interface CheckIn {
  id: string
  emotion: EmotionId
  note: string
  createdAt: string
}

export interface EmotionCount {
  emotion: EmotionId
  count: number
}

export function createCheckIn(
  emotion: EmotionId,
  note: string,
  now: Date = new Date(),
): CheckIn {
  return {
    id:
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${now.getTime()}-${Math.random().toString(36).slice(2)}`,
    emotion,
    note: note.trim(),
    createdAt: now.toISOString(),
  }
}

/** Adds a check-in to the front of the list (most recent first). */
export function addCheckIn(checkIns: readonly CheckIn[], entry: CheckIn): CheckIn[] {
  return [entry, ...checkIns]
}

export function removeCheckIn(
  checkIns: readonly CheckIn[],
  id: string,
): CheckIn[] {
  return checkIns.filter((entry) => entry.id !== id)
}

/** Counts how many times each emotion appears, sorted from most to least frequent. */
export function summarize(checkIns: readonly CheckIn[]): EmotionCount[] {
  const counts = new Map<EmotionId, number>()
  for (const entry of checkIns) {
    counts.set(entry.emotion, (counts.get(entry.emotion) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([emotion, count]) => ({ emotion, count }))
    .sort((a, b) => b.count - a.count)
}

/** Returns the emotion logged most often, or null when there are no check-ins. */
export function dominantEmotion(
  checkIns: readonly CheckIn[],
): EmotionId | null {
  const summary = summarize(checkIns)
  return summary.length > 0 ? summary[0].emotion : null
}
