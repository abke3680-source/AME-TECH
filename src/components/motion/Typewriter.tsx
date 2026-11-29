import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

interface TypewriterProps {
  lines: string[]
  /** Vitesse de frappe en ms/caractère */
  speed?: number
  /** Pause entre deux lignes en ms */
  lineDelay?: number
  className?: string
}

/** Terminal animé : tape les lignes séquentiellement, curseur clignotant. */
export default function Typewriter({ lines, speed = 11, lineDelay = 380, className }: TypewriterProps) {
  const reduce = useReducedMotion()
  const [completedLines, setCompletedLines] = useState<string[]>(reduce ? lines : [])
  const [current, setCurrent] = useState('')
  const [lineIndex, setLineIndex] = useState(reduce ? lines.length : 0)

  useEffect(() => {
    if (reduce) return
    if (lineIndex >= lines.length) return
    const target = lines[lineIndex]
    let charIndex = 0
    let interval: ReturnType<typeof setInterval> | null = null
    let pause: ReturnType<typeof setTimeout> | null = null

    interval = setInterval(() => {
      charIndex += 1
      setCurrent(target.slice(0, charIndex))
      if (charIndex >= target.length) {
        if (interval) clearInterval(interval)
        pause = setTimeout(() => {
          setCompletedLines((prev) => [...prev, target])
          setCurrent('')
          setLineIndex((i) => i + 1)
        }, lineDelay)
      }
    }, speed)

    return () => {
      if (interval) clearInterval(interval)
      if (pause) clearTimeout(pause)
    }
  }, [lineIndex, lines, speed, lineDelay, reduce])

  const done = lineIndex >= lines.length

  return (
    <div className={className} aria-label={lines.join('. ')}>
      {completedLines.map((line, i) => (
        <p key={i}><span className="text-emerald-400">▸</span> <span className="text-slate-200">{line}</span></p>
      ))}
      {!done && (
        <p><span className="text-emerald-400">▸</span> <span className="text-slate-200">{current}</span><span className="cursor-blink text-cyan-glow">▌</span></p>
      )}
      {done && (
        <p><span className="text-emerald-400">▸</span> <span className="text-cyan-glow">scan terminé — en attente de vos défis</span><span className="cursor-blink text-cyan-glow">▌</span></p>
      )}
    </div>
  )
}
