import { EMOTIONS, type EmotionId } from '../data/emotions'

interface EmotionPickerProps {
  selected: EmotionId | null
  onSelect: (emotion: EmotionId) => void
}

export function EmotionPicker({ selected, onSelect }: EmotionPickerProps) {
  return (
    <div
      className="emotion-grid"
      role="radiogroup"
      aria-label="¿Cómo te sientes hoy?"
    >
      {EMOTIONS.map((emotion) => {
        const isSelected = selected === emotion.id
        return (
          <button
            key={emotion.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            className={`emotion-card${isSelected ? ' is-selected' : ''}`}
            style={{ '--emotion-color': emotion.color } as React.CSSProperties}
            onClick={() => onSelect(emotion.id)}
          >
            <span className="emotion-emoji" aria-hidden="true">
              {emotion.emoji}
            </span>
            <span className="emotion-label">{emotion.label}</span>
          </button>
        )
      })}
    </div>
  )
}
