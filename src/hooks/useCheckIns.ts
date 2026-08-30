import { useCallback, useEffect, useState } from 'react'
import type { EmotionId } from '../data/emotions'
import {
  addCheckIn,
  createCheckIn,
  removeCheckIn,
  type CheckIn,
} from '../lib/checkins'
import { loadCheckIns, saveCheckIns } from '../lib/storage'

export function useCheckIns() {
  const [checkIns, setCheckIns] = useState<CheckIn[]>(() => loadCheckIns())

  useEffect(() => {
    saveCheckIns(checkIns)
  }, [checkIns])

  const add = useCallback((emotion: EmotionId, note: string) => {
    setCheckIns((current) => addCheckIn(current, createCheckIn(emotion, note)))
  }, [])

  const remove = useCallback((id: string) => {
    setCheckIns((current) => removeCheckIn(current, id))
  }, [])

  const clear = useCallback(() => setCheckIns([]), [])

  return { checkIns, add, remove, clear }
}
