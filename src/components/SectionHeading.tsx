import { motion } from 'framer-motion'

export default function SectionHeading({ kicker, title, sub, align = 'center' }: { kicker: string; title: string; sub?: string; align?: 'center' | 'left' }) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <div className={`max-w-3xl ${alignCls} mb-12`}>
      <motion.p
        className="kicker"
        initial={{ opacity: 0, x: align === 'center' ? 0 : -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.5 }}
      >
        <motion.span aria-hidden className="h-px w-8 bg-cyan-glow/50 inline-block origin-left" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} />
        {kicker}
        <motion.span aria-hidden className="h-px w-8 bg-cyan-glow/50 inline-block origin-right" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} />
      </motion.p>
      <motion.h2
        className="section-title mt-4"
        initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        {title}
      </motion.h2>
      {sub && (
        <motion.p
          className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {sub}
        </motion.p>
      )}
    </div>
  )
}
