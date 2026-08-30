import { getEmotion } from '../data/emotions'
import type { CheckIn } from '../lib/checkins'

interface JournalProps {
  checkIns: readonly CheckIn[]
  onRemove: (id: string) => void
}

const dateFormatter = new Intl.DateTimeFormat('es', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export function Journal({ checkIns, onRemove }: JournalProps) {
  if (checkIns.length === 0) {
    return (
      <p className="empty-state">
        Aún no hay registros. Elige una emoción para empezar tu cartilla. ✨
      </p>
    )
  }

  return (
    <ul className="journal-list" aria-label="Tus registros">
      {checkIns.map((entry) => {
        const emotion = getEmotion(entry.emotion)
        return (
          <li
            key={entry.id}
            className="journal-item"
            style={
              { '--emotion-color': emotion?.color } as React.CSSProperties
            }
          >
            <span className="journal-emoji" aria-hidden="true">
              {emotion?.emoji ?? '❓'}
            </span>
            <div className="journal-body">
              <div className="journal-head">
                <span className="journal-emotion">
                  {emotion?.label ?? 'Desconocida'}
                </span>
                <time className="journal-date" dateTime={entry.createdAt}>
                  {dateFormatter.format(new Date(entry.createdAt))}
                </time>
              </div>
              {entry.note && <p className="journal-note">{entry.note}</p>}
            </div>
            <button
              type="button"
              className="icon-button"
              aria-label="Eliminar registro"
              onClick={() => onRemove(entry.id)}
            >
              ✕
            </button>
          </li>
        )
      })}
    </ul>
  )
}
