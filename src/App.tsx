import GameArea from './components/GameArea.tsx'
import { usePerfectHits } from './game/usePerfectHits.ts'
import './App.css'

function App() {
  const { perfectHits, addPerfectHit } = usePerfectHits()

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Perfectionist</h1>
        <p className="app__perfect-hits">
          Perfect hits: <strong>{perfectHits}</strong>
        </p>
      </header>
      <GameArea onPerfectHit={addPerfectHit} />
    </div>
  )
}

export default App
