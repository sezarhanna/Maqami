import { useEffect, useState } from 'react'
import { getHealth, type Health } from './api'

type State =
  | { kind: 'loading' }
  | { kind: 'ok'; health: Health }
  | { kind: 'error'; message: string }

export default function App() {
  const [state, setState] = useState<State>({ kind: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    getHealth(controller.signal)
      .then((health) => setState({ kind: 'ok', health }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setState({ kind: 'error', message: String(error) })
      })
    return () => controller.abort()
  }, [])

  return (
    <main className="shell">
      <h1>مقامي</h1>
      <p className="subtitle">Maqami: Arabic maqam recognition</p>
      <section className="status" aria-live="polite">
        {state.kind === 'loading' && <p>جارٍ الاتصال بالخادم… (connecting to the API)</p>}
        {state.kind === 'ok' && (
          <p>
            <span className="dot ok" /> API {state.health.status} · v{state.health.version} ·{' '}
            {state.health.environment}
          </p>
        )}
        {state.kind === 'error' && (
          <p>
            <span className="dot bad" /> API unreachable: {state.message}
          </p>
        )}
      </section>
    </main>
  )
}
