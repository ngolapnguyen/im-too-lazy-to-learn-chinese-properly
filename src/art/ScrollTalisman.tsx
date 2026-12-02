export function ScrollTalisman({
  hanzi,
  pinyin,
  children,
}: {
  hanzi?: string
  pinyin?: string
  children?: React.ReactNode
}) {
  return (
    <div className="scroll-talisman mx-auto max-w-lg text-center my-4">
      {hanzi ? <p className="hanzi-hero font-hanzi">{hanzi}</p> : null}
      {pinyin ? (
        <p className="text-[var(--jade-dim)] text-xl mt-2 font-pinyin" lang="zh-Latn">
          {pinyin}
        </p>
      ) : null}
      {children}
    </div>
  )
}