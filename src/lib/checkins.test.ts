import { describe, expect, it } from 'vitest'
import {
  addCheckIn,
  createCheckIn,
  dominantEmotion,
  removeCheckIn,
  summarize,
} from './checkins'

describe('createCheckIn', () => {
  it('trims the note and stores an ISO timestamp', () => {
    const now = new Date('2026-01-01T10:00:00.000Z')
    const entry = createCheckIn('alegria', '  hola  ', now)

    expect(entry.emotion).toBe('alegria')
    expect(entry.note).toBe('hola')
    expect(entry.createdAt).toBe('2026-01-01T10:00:00.000Z')
    expect(entry.id).toBeTruthy()
  })

  it('generates unique ids for consecutive check-ins', () => {
    const a = createCheckIn('calma', '')
    const b = createCheckIn('calma', '')
    expect(a.id).not.toBe(b.id)
  })
})

describe('addCheckIn / removeCheckIn', () => {
  it('prepends the newest entry', () => {
    const first = createCheckIn('tristeza', 'a')
    const second = createCheckIn('alegria', 'b')
    const list = addCheckIn(addCheckIn([], first), second)

    expect(list.map((e) => e.emotion)).toEqual(['alegria', 'tristeza'])
  })

  it('removes an entry by id without touching the others', () => {
    const first = createCheckIn('tristeza', 'a')
    const second = createCheckIn('alegria', 'b')
    const list = [first, second]

    expect(removeCheckIn(list, first.id)).toEqual([second])
  })
})

describe('summarize', () => {
  it('counts emotions and sorts from most to least frequent', () => {
    const list = [
      createCheckIn('alegria', ''),
      createCheckIn('alegria', ''),
      createCheckIn('enojo', ''),
    ]

    expect(summarize(list)).toEqual([
      { emotion: 'alegria', count: 2 },
      { emotion: 'enojo', count: 1 },
    ])
  })

  it('returns an empty array when there are no check-ins', () => {
    expect(summarize([])).toEqual([])
  })
})

describe('dominantEmotion', () => {
  it('returns the most frequent emotion', () => {
    const list = [
      createCheckIn('miedo', ''),
      createCheckIn('miedo', ''),
      createCheckIn('calma', ''),
    ]
    expect(dominantEmotion(list)).toBe('miedo')
  })

  it('returns null when empty', () => {
    expect(dominantEmotion([])).toBeNull()
  })
})
