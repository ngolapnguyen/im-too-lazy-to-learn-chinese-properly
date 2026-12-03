import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'
import { KeymapHelpPanel } from '../components/KeymapHelpPanel'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import type { DifficultyPreset, FontSize, KeyStyle, PlayStyle } from '../types/settings'
import { DsButton } from '../ds/Button'
import { DEFAULT_SETTINGS } from '../types/settings'
import { PRESET_HP, PRESET_MULTIPLIER } from '../lib/gameLogic'
import { ProgressSavePanel } from '../components/ProgressSavePanel'

const DIFF_LABEL: Record<DifficultyPreset, string> = {
  easy: 'Dễ',
  medium: 'Vừa',
  hard: 'Khó',
}

export function SettingsScreen() {
  const setScreen = useGameStore((s) => s.setScreen)
  const settings = useSettingsStore()
  const patch = useSettingsStore((s) => s.patch)
  const setDifficulty = useSettingsStore((s) => s.setDifficulty)

  useKeyLayer(
    'settings',
    KEY_LAYER_PRIORITY.settings,
    (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setScreen('menu')
        return true
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        setScreen('menu')
        return true
      }
      return false
    },
    true,
  )

  const toggle = (key: keyof typeof settings, next?: boolean) => {
    const cur = settings[key]
    if (typeof cur === 'boolean') patch({ [key]: next ?? !cur } as Partial<typeof settings>)
  }

  return (
    <div className="screen is-fluid">
      <header className="hud">
        <div className="wrap hud-in">
          <div className="brand px">Cài đặt</div>
        </div>
      </header>

      <main className="wrap wide stack" style={{ flex: 1, padding: '1.25rem 1.5rem 5rem', overflowX: 'hidden', maxWidth: '100%' }}>
        <section className="stack">
          <h2 className="t-h2 px">Độ khó</h2>
          <div className="row" style={{ flexWrap: 'wrap' }}>
            {(['easy', 'medium', 'hard'] as DifficultyPreset[]).map((d) => (
              <button
                key={d}
                type="button"
                className={`diff ${settings.difficulty === d ? 'sel' : ''}`}
                aria-checked={settings.difficulty === d}
                role="radio"
                onClick={() => setDifficulty(d)}
              >
                <b>{DIFF_LABEL[d]}</b>
                <span className="t-small faint">
                  ×{PRESET_MULTIPLIER[d]} thời gian · {PRESET_HP[d].hp}♥ · boss {PRESET_HP[d].bossHp}♥
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="stack">
          <h2 className="t-h2 px">Kiểu chơi</h2>
          <div className="row" style={{ flexWrap: 'wrap' }}>
            {(
              [
                ['quiz', 'Trắc nghiệm', 'Luồng nút bản đồ + boss như hiện tại'],
                ['game', 'Võ đường', 'Tỉ võ + đánh cột gỗ (chương số đếm HSK1)'],
              ] as const
            ).map(([id, title, hint]) => (
              <button
                key={id}
                type="button"
                className={`diff ${settings.gameMode === id ? 'sel' : ''}`}
                aria-checked={settings.gameMode === id}
                role="radio"
                onClick={() => patch({ gameMode: id as PlayStyle })}
              >
                <b>{title}</b>
                <span className="t-small faint">{hint}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="stack">
          <h3 className="t-h3">Hiển thị & trợ năng</h3>
          <SettingToggle label="Cỡ chữ" value={settings.fontSize.toUpperCase()} onClick={cycleFont(settings.fontSize, patch)} />
          <SettingToggle
            label="Giảm hiệu ứng"
            value={settings.reducedMotion ? 'BẬT' : 'TẮT'}
            onClick={() => toggle('reducedMotion')}
          />
          <SettingToggle
            label="Màu thanh điệu"
            value={settings.toneColors ? 'BẬT' : 'TẮT'}
            onClick={() => toggle('toneColors')}
          />
        </section>

        <section className="stack">
          <h3 className="t-h3">Âm thanh</h3>
          <SettingToggle
            label="Âm lượng giọng"
            value={`${Math.round(settings.voiceVolume * 100)}%`}
            onClick={() =>
              patch({
                voiceVolume: settings.voiceVolume >= 1 ? 0.35 : Math.min(1, settings.voiceVolume + 0.2),
              })
            }
          />
          <SettingToggle
            label="Tốc độ giọng"
            value={settings.voiceRate === 1 ? '1×' : `${settings.voiceRate}×`}
            onClick={() => patch({ voiceRate: settings.voiceRate === 1 ? 0.85 : 1 })}
          />
          <SettingToggle
            label="Tự phát audio nút"
            value={settings.autoPlay ? 'BẬT' : 'TẮT'}
            onClick={() => toggle('autoPlay')}
          />
        </section>

        <ProgressSavePanel />

        <section className="stack">
          <h3 className="t-h3">Điều khiển</h3>
          <SettingToggle
            label="Phím chọn đáp án"
            value={keyStyleLabel(settings.keyStyle)}
            onClick={cycleKeyStyle(settings.keyStyle, patch)}
          />
          <SettingToggle
            label="Chọn là nộp luôn"
            value={settings.selectSubmits ? 'BẬT' : 'TẮT'}
            onClick={() => toggle('selectSubmits')}
          />
          <SettingToggle
            label="Bật đồng hồ"
            value={settings.timerOn ? 'BẬT' : 'TẮT'}
            onClick={() => toggle('timerOn')}
          />
        </section>

        <section className="stack panel flat" style={{ marginTop: '1rem' }}>
          <h3 className="t-h3">Nguồn dữ liệu (Credits)</h3>
          <ul className="t-small faint stack" style={{ gap: '0.35rem', listStyle: 'disc', paddingLeft: '1.25rem' }}>
            <li>HSK 3.0 từ vựng: drkameleon/complete-hsk-vocabulary (MIT)</li>
            <li>Hán-Việt &amp; mnemonics: binhbuithithanh/hanzi-sino-vietnamese (CC BY 4.0)</li>
            <li>Nghĩa Việt: ph0ngp/CVDICT (CC BY-SA 4.0)</li>
            <li>Hán-Việt âm: ph0ngp/hanviet-pinyin-wordlist (MIT)</li>
            <li>
              Giọng đọc:{' '}
              <a href="https://github.com/hugolpz/audio-cmn" target="_blank" rel="noreferrer">
                hugolpz/audio-cmn
              </a>{' '}
              (Chen Wang, Yue Tan; CC BY-SA 4.0); câu mẫu:{' '}
              <a href="https://tatoeba.org" target="_blank" rel="noreferrer">
                Tatoeba
              </a>{' '}
              (CC BY / CC BY-SA / CC0); TTS dự phòng: Edge XiaoxiaoNeural
            </li>
          </ul>
          <p className="t-small faint">
            Bản CV điển từ dùng giấy phép ShareAlike — nếu bạn phát hành lại nội dung từ điển, cần ghi nguồn tương ứng.
          </p>
        </section>

        <section className="stack">
          <h2 className="t-h2 px">Bảng phím</h2>
          <KeymapHelpPanel />
        </section>
      </main>

      <footer className="dock">
        <div className="wrap dock-in">
          <DsButton
            variant="ghost"
            onClick={() =>
              patch({
                difficulty: DEFAULT_SETTINGS.difficulty,
                fontSize: DEFAULT_SETTINGS.fontSize,
                reducedMotion: DEFAULT_SETTINGS.reducedMotion,
                toneColors: DEFAULT_SETTINGS.toneColors,
                voiceVolume: DEFAULT_SETTINGS.voiceVolume,
                voiceRate: DEFAULT_SETTINGS.voiceRate,
                autoPlay: DEFAULT_SETTINGS.autoPlay,
                keyStyle: DEFAULT_SETTINGS.keyStyle,
                selectSubmits: DEFAULT_SETTINGS.selectSubmits,
                timerOn: DEFAULT_SETTINGS.timerOn,
                timeMultiplier: DEFAULT_SETTINGS.timeMultiplier,
                hp: DEFAULT_SETTINGS.hp,
                bossHp: DEFAULT_SETTINGS.bossHp,
                showPinyinAfterMistake: DEFAULT_SETTINGS.showPinyinAfterMistake,
                soundMuted: DEFAULT_SETTINGS.soundMuted,
              })
            }
          >
            Khôi phục cài đặt mặc định
          </DsButton>
          <div className="grow" />
          <DsButton variant="ghost" onClick={() => setScreen('menu')} keyHint="Esc">
            Quay lại
          </DsButton>
          <DsButton variant="primary" onClick={() => setScreen('menu')} keyHint="Enter">
            Xong
          </DsButton>
        </div>
      </footer>
    </div>
  )
}

function SettingToggle({ label, value, onClick }: { label: string; value: string; onClick: () => void }) {
  return (
    <button type="button" className="seg-row" onClick={onClick}>
      <span className="t-body">{label}</span>
      <span className="seg on">{value}</span>
    </button>
  )
}

function cycleFont(cur: FontSize, patch: (p: Partial<ReturnType<typeof useSettingsStore.getState>>) => void) {
  const order: FontSize[] = ['s', 'm', 'l']
  return () => {
    const i = order.indexOf(cur)
    patch({ fontSize: order[(i + 1) % order.length]! })
  }
}

function cycleKeyStyle(cur: KeyStyle, patch: (p: Partial<ReturnType<typeof useSettingsStore.getState>>) => void) {
  const order: KeyStyle[] = ['both', 'num', 'hjkl']
  return () => {
    const i = order.indexOf(cur)
    patch({ keyStyle: order[(i + 1) % order.length]! })
  }
}

function keyStyleLabel(k: KeyStyle): string {
  if (k === 'num') return 'Số'
  if (k === 'hjkl') return 'HJKL'
  return 'Cả hai'
}