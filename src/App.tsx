import { CheckInForm } from './components/CheckInForm'
import { Journal } from './components/Journal'
import { Stats } from './components/Stats'
import { getEmotion } from './data/emotions'
import { dominantEmotion } from './lib/checkins'
import { useCheckIns } from './hooks/useCheckIns'

function App() {
  const { checkIns, add, remove, clear } = useCheckIns()
  const dominant = dominantEmotion(checkIns)
  const dominantInfo = dominant ? getEmotion(dominant) : undefined

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">
          <span aria-hidden="true">🌈</span> Cartilla Emocional
        </h1>
        <p className="app-subtitle">
          Registra cómo te sientes y aprende a reconocer tus emociones.
        </p>
        {dominantInfo && (
          <p className="app-mood">
            Tu emoción más frecuente es{' '}
            <strong>
              {dominantInfo.emoji} {dominantInfo.label}
            </strong>
          </p>
        )}
      </header>

      <main className="app-main">
        <section className="panel">
          <CheckInForm onSubmit={add} />
        </section>

        <section className="panel">
          <div className="journal-header">
            <h2 className="section-title">Tus registros</h2>
            {checkIns.length > 0 && (
              <button type="button" className="ghost-button" onClick={clear}>
                Borrar todo
              </button>
            )}
          </div>
          <Stats checkIns={checkIns} />
          <Journal checkIns={checkIns} onRemove={remove} />
        </section>
      </main>

      <footer className="app-footer">
        Hecho con 💜 para cuidar tus emociones.
      </footer>
    </div>
  )
}

export default App
