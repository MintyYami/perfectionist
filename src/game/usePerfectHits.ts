import { useState } from 'react'

const STORAGE_KEY = 'perfectionist.perfectHits'

// Storage can be blocked (private windows, disabled site data), so never let it break the game.
function load(): number {
  try {
    const stored = Number(localStorage.getItem(STORAGE_KEY))
    return Number.isInteger(stored) && stored > 0 ? stored : 0
  } catch {
    return 0
  }
}

function save(count: number) {
  try {
    localStorage.setItem(STORAGE_KEY, String(count))
  } catch {
    // Not saved; the count still works for this visit.
  }
}

/** Total number of perfect hits (off by 0), kept in this browser's localStorage. */
export function usePerfectHits() {
  const [perfectHits, setPerfectHits] = useState(load)

  return {
    perfectHits,
    addPerfectHit: () => {
      const next = perfectHits + 1
      save(next)
      setPerfectHits(next)
    },
  }
}
