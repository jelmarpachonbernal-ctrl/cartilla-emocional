import { beforeEach, describe, expect, it } from 'vitest'
import { createCheckIn } from './checkins'
import { loadCheckIns, saveCheckIns } from './storage'

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('returns an empty array when nothing is stored', () => {
    expect(loadCheckIns()).toEqual([])
  })

  it('round-trips check-ins through localStorage', () => {
    const entry = createCheckIn('sorpresa', 'wow')
    saveCheckIns([entry])
    expect(loadCheckIns()).toEqual([entry])
  })

  it('ignores malformed stored data', () => {
    localStorage.setItem('cartilla-emocional:checkins', '{ not json')
    expect(loadCheckIns()).toEqual([])
  })

  it('filters out entries missing required fields', () => {
    localStorage.setItem(
      'cartilla-emocional:checkins',
      JSON.stringify([{ id: '1', emotion: 'alegria' }]),
    )
    expect(loadCheckIns()).toEqual([])
  })
})
