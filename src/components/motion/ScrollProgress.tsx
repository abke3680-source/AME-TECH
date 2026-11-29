import { motion, useScroll, useSpring } from 'framer-motion'

/** Barre de progression de lecture en haut de page (cyan → bleu électrique). */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 24, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-cyan-glow via-electric-400 to-electric-600 shadow-[0_0_12px_rgba(34,211,238,0.55)]"
      style={{ scaleX }}
    />
  )
}
