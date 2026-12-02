import type { ReactNode } from 'react'

export function AnswerGrid({
  variant = 'list',
  children,
  'data-testid': testId,
}: {
  variant?: 'list' | 'grid' | 'grid2'
  children: ReactNode
  'data-testid'?: string
}) {
  const cls =
    variant === 'grid' ? 'answers grid' : variant === 'grid2' ? 'answers grid c2' : 'answers'
  return (
    <div className={cls} role="group" data-testid={testId ?? 'answer-grid'}>
      {children}
    </div>
  )
}