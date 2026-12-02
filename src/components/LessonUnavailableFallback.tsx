import { DsButton } from '../ds/Button'
import { useGameStore } from '../store/gameStore'
import { repairPlayerSavePreserveProgress } from '../lib/saveRepair'

export function LessonUnavailableFallback({
  chapterId,
  reason,
  loading,
}: {
  chapterId: string | null
  reason: 'loading' | 'missing-lesson' | 'slide-range'
  loading?: boolean
}) {
  const setScreen = useGameStore((s) => s.setScreen)

  if (loading || reason === 'loading') {
    return (
      <div className="screen is-fluid">
        <main className="wrap stack" style={{ padding: '2.5rem 1.5rem' }} data-testid="lesson-loading">
          <section className="panel stack">
            <h1 className="t-h2 px">Đang tải bài học…</h1>
            <p className="t-body muted">
              Đang nạp chương trình HSK (một lần, vài giây). Tiến độ của bạn vẫn được giữ.
            </p>
            {chapterId ? (
              <p className="t-small faint">
                Chương: <span className="mono">{chapterId}</span>
              </p>
            ) : null}
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="screen is-fluid">
      <main className="wrap stack" style={{ padding: '2.5rem 1.5rem' }} data-testid="lesson-unavailable-fallback">
        <section className="panel stack">
          <h1 className="t-h2 px">Không mở được bài học</h1>
          <p className="t-body muted">
            {reason === 'slide-range'
              ? 'Chỉ số slide trong bản lưu cũ không khớp bài học mới — có thể sửa file lưu tự động.'
              : 'Chương này chưa có bài học trên thiết bị hoặc dữ liệu lưu cũ không hợp lệ.'}
          </p>
          {chapterId ? (
            <p className="t-small faint">
              Chương: <span className="mono">{chapterId}</span>
            </p>
          ) : null}
          <div className="row" style={{ flexWrap: 'wrap', gap: '0.75rem' }}>
            <DsButton variant="primary" onClick={() => setScreen('chapter-select')} data-testid="lesson-back-map">
              Về bản đồ
            </DsButton>
            <DsButton
              variant="ghost"
              data-testid="lesson-repair-save"
              onClick={() => {
                repairPlayerSavePreserveProgress()
                const intro = 'ch1-zh-z-tones'
                useGameStore.getState().enterLesson(intro)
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