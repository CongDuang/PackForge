import { useLayoutEffect, useRef, useState } from 'react'
import { longestTailThatFits } from '../shared/pathTail'

/** 路径最多 3 行，超出则从开头省略。 */
export default function PathHeadClamp({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [shown, setShown] = useState(text)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const apply = () => {
      if (el.clientWidth === 0) return
      const line = parseFloat(getComputedStyle(el).lineHeight) || 20
      const max = line * 3
      const next = longestTailThatFits(text, (candidate) => {
        el.textContent = candidate
        return el.scrollHeight <= max + 1
      })
      setShown((prev) => (prev === next ? prev : next))
    }
    apply()
    const raf = requestAnimationFrame(apply)
    const observer = new ResizeObserver(apply)
    observer.observe(el)
    if (el.parentElement) observer.observe(el.parentElement)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [text])

  return (
    <p
      ref={ref}
      title={text}
      className={[
        'w-full max-h-[calc(1.25rem*3)] overflow-hidden break-all font-mono text-[11px] leading-5 text-[var(--text-muted)]',
        className,
      ].join(' ')}
    >
      {shown}
    </p>
  )
}
