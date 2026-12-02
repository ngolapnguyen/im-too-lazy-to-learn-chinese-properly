import { Component, type ErrorInfo, type ReactNode } from 'react'
import { DsButton } from '../ds/Button'
import { useGameStore } from '../store/gameStore'
import { repairPlayerSavePreserveProgress } from '../lib/saveRepair'

type Props = { children: ReactNode }

type State = { error: Error | null }

function ErrorFallback({ error, onReset }: { error: Error | null; onReset: () => void }) {
  const setScreen = useGameStore((s) => s.setScreen)

  return (
    <div className="screen is-fluid">
      <main className="wrap stack" style={{ padding: '2rem 1.5rem', alignItems: 'stretch' }}>
        <section className="panel stack" data-testid="app-error-fallback">
          <h1 className="t-h2 px">Có lỗi hiển thị</h1>
          <p className="t-body muted">
            App gặp sự cố không mong muốn. Tiến độ lưu trên máy bạn vẫn có thể giữ — thử sửa file lưu hoặc quay bản
            đồ.
          </p>
          {error ? (
            <p className="t-small faint mono" style={{ wordBreak: 'break-word' }}>
              {error.message}
            </p>
          ) : null}
          <div className="row" style={{ flexWrap: 'wrap', gap: '0.75rem' }}>
            <DsButton variant="primary" onClick={() => setScreen('chapter-select')}>
              Về bản đồ
            </DsButton>
            <DsButton
              variant="ghost"
              onClick={() => {
                repairPlayerSavePreserveProgress()
                onReset()
                setScreen('chapter-select')
              }}
            >
              Sửa lỗi lưu (giữ tiến độ chính)
            </DsButton>
          </div>
        </section>
      </main>
    </div>
  )
}

export class AppErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('AppErrorBoundary', error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <ErrorFallback error={this.state.error} onReset={() => this.setState({ error: null })} />
      )
    }
    return this.props.children
  }
}