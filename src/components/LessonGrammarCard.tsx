import type { LessonGrammarReveal } from '../data/lessons'
import { SpeakerButton } from '../ds/SpeakerButton'

export function LessonGrammarCard({ grammar }: { grammar: LessonGrammarReveal }) {
  return (
    <div className="panel stack" data-testid="lesson-grammar-card" style={{ gap: '0.75rem' }}>
      <p className="t-body">{grammar.summaryVi}</p>
      <div className="panel inset stack" style={{ gap: '0.35rem' }}>
        <div className="row" style={{ gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="hanzi t-h3" lang="zh-Hans">
            {grammar.exampleHanzi}
          </span>
          <SpeakerButton hanzi={grammar.exampleHanzi} pinyin={grammar.examplePinyin} />
        </div>
        <p className="t-pinyin">{grammar.examplePinyin}</p>
        <p className="t-small muted">{grammar.exampleVi}</p>
      </div>
    </div>
  )
}