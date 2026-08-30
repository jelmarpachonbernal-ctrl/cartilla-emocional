import { useState } from 'react'
import { getEmotion, type EmotionId } from '../data/emotions'
import { EmotionPicker } from './EmotionPicker'

interface CheckInFormProps {
  onSubmit: (emotion: EmotionId, note: string) => void
}

export function CheckInForm({ onSubmit }: CheckInFormProps) {
  const [selected, setSelected] = useState<EmotionId | null>(null)
  const [note, setNote] = useState('')

  const selectedEmotion = selected ? getEmotion(selected) : undefined

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!selected) return
    onSubmit(selected, note)
    setSelected(null)
    setNote('')
  }

  return (
    <form className="checkin-form" onSubmit={handleSubmit}>
      <h2 className="section-title">¿Cómo te sientes hoy?</h2>
      <EmotionPicker selected={selected} onSelect={setSelected} />

      {selectedEmotion && (
        <p className="emotion-hint" role="status">
          {selectedEmotion.emoji} {selectedEmotion.description}
        </p>
      )}

      <label className="note-label" htmlFor="note">
        Cuéntanos más (opcional)
      </label>
      <textarea
        id="note"
        className="note-input"
        value={note}
        onChange={(event) => setNote(event.target.value)}
        placeholder="¿Qué pasó? ¿Por qué te sientes así?"
        rows={3}
      />

      <button type="submit" className="primary-button" disabled={!selected}>
        Guardar registro
      </button>
    </form>
  )
}
