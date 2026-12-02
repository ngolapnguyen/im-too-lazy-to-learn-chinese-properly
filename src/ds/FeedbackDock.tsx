import type { ReactNode } from 'react'
import { IconCheck, IconX } from './icons'
import { DsButton } from './Button'

export function FeedbackDock({
  kind,
  title,
  detail,
  primaryAction,
  secondaryActions,
}: {
  kind: 'ok' | 'bad' | 'info' | 'warn' | 'neutral'
  title?: string
  detail?: string
  primaryAction?: { label: string; onClick: () => void; keyHint?: string }
  secondaryActions?: ReactNode
}) {
  const dockKind = kind === 'neutral' ? '' : kind
  const fbKind = kind === 'neutral' ? 'info' : kind

  return (
    <footer className={`dock ${dockKind}`}>
      <div className="wrap dock-in">
        {title ? (
          <div className={`fb ${fbKind}`} role="status">
            <span className="fb-ico">{kind === 'bad' ? <IconX /> : <IconCheck />}</span>
            <div className="grow">
              <div className="fb-t">{title}</div>
              {detail ? <div className="fb-d">{detail}</div> : null}
            </div>
          </div>
        ) : (
          <div className="grow" />
        )}
        <div className="row" style={{ flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          {secondaryActions}
          {primaryAction ? (
            <DsButton variant="primary" onClick={primaryAction.onClick} keyHint={primaryAction.keyHint}>
              {primaryAction.label}
            </DsButton>
          ) : null}
        </div>
      </div>
    </footer>
  )
}