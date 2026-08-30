import { getEmotion } from '../data/emotions'
import { summarize, type CheckIn } from '../lib/checkins'

interface StatsProps {
  checkIns: readonly CheckIn[]
}

export function Stats({ checkIns }: StatsProps) {
  const summary = summarize(checkIns)
  const total = checkIns.length

  if (total === 0) return null

  const max = summary[0]?.count ?? 1

  return (
    <section className="stats" aria-label="Resumen de emociones">
      <h2 className="section-title">Tu resumen</h2>
      <p className="stats-total">
        {total} {total === 1 ? 'registro' : 'registros'} en tu cartilla
      </p>
      <ul className="stats-list">
        {summary.map(({ emotion, count }) => {
          const info = getEmotion(emotion)
          return (
            <li key={emotion} className="stats-row">
              <span className="stats-label">
                <span aria-hidden="true">{info?.emoji}</span> {info?.label}
              </span>
              <span className="stats-bar-track">
                <span
                  className="stats-bar-fill"
                  style={{
                    width: `${(count / max) * 100}%`,
                    background: info?.color,
                  }}
                />
              </span>
              <span className="stats-count">{count}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
