import { useCallback, useEffect, useRef, useState } from 'react'
import {
  clearAllPlayerSave,
  exportFullPlayerSaveJson,
  importFullPlayerSaveJson,
  lastSavedAt,
} from '../lib/playerSave'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { DsButton } from '../ds/Button'

function formatWhen(ts: number): string {
  if (!ts) return 'Chưa lưu'
  try {
    return new Date(ts).toLocaleString('vi-VN')
  } catch {
    return new Date(ts).toISOString()
  }
}

export function ProgressSavePanel() {
  const [savedLabel, setSavedLabel] = useState(() => formatWhen(lastSavedAt()))
  const [status, setStatus] = useState<string | null>(null)
  const [confirmClear, setConfirmClear] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const hydrate = useGameStore((s) => s.hydrate)
  const hydrateSettings = useSettingsStore((s) => s.hydrate)

  const refreshSaved = useCallback(() => {
    setSavedLabel(formatWhen(lastSavedAt()))
  }, [])

  useEffect(() => {
    const id = window.setInterval(refreshSaved, 5000)
    return () => window.clearInterval(id)
  }, [refreshSaved])

  const onExport = async () => {
    try {
      const json = await exportFullPlayerSaveJson()
      const blob = new Blob([json], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `han-vo-quan-tien-do-${Date.now()}.json`
      a.click()
      URL.revokeObjectURL(url)
      setStatus('Đã xuất file JSON.')
      refreshSaved()
    } catch {
      setStatus('Xuất file thất bại.')
    }
  }

  const onImportFile = async (file: File) => {
    try {
      const text = await file.text()
      await importFullPlayerSaveJson(text, 'merge')
      hydrateSettings()
      hydrate()
      refreshSaved()
      setStatus('Đã nhập và gộp tiến độ.')
    } catch {
      setStatus('File không hợp lệ hoặc không đọc được.')
    }
  }

  const onClear = () => {
    clearAllPlayerSave()
    hydrateSettings()
    hydrate()
    useGameStore.setState({
      screen: 'menu',
      selectedChapterId: null,
      nodeIndex: 0,
      completedChapters: [],
      chapterStars: {},
      reviewQueue: [],
      nodeAttempts: {},
    })
    useSettingsStore.getState().hydrate()
    setConfirmClear(false)
    refreshSaved()
    setStatus('Đã xóa toàn bộ tiến độ trên máy này.')
  }

  return (
    <section className="stack panel" data-testid="progress-save-panel">
      <h3 className="t-h3">Lưu tiến độ</h3>
      <p className="t-small muted">
        Tiến độ nằm trên trình duyệt (localStorage + IndexedDB). Xóa dữ liệu site sẽ mất — nên xuất file định kỳ.
      </p>
      <p className="t-body">
        Lần lưu gần nhất: <strong data-testid="progress-last-saved">{savedLabel}</strong>
      </p>
      <div className="row" style={{ flexWrap: 'wrap', gap: '0.75rem' }}>
        <DsButton variant="primary" onClick={() => void onExport()} data-testid="progress-export">
          Xuất JSON
        </DsButton>
        <DsButton variant="ghost" onClick={() => fileRef.current?.click()}>
          Nhập JSON
        </DsButton>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="sr"
          data-testid="progress-import-input"
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) void onImportFile(f)
            e.target.value = ''
          }}
        />
        {!confirmClear ? (
          <DsButton variant="danger" onClick={() => setConfirmClear(true)} data-testid="progress-clear">
            Xóa tiến độ
          </DsButton>
        ) : (
          <DsButton variant="danger" onClick={onClear} data-testid="progress-clear-confirm">
            Xác nhận xóa
          </DsButton>
        )}
      </div>
      {status ? (
        <p className="t-small" style={{ color: 'var(--sky)' }} role="status">
          {status}
        </p>
      ) : null}
    </section>
  )
}