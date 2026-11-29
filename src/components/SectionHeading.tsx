export default function SectionHeading({ kicker, title, sub, align = 'center' }: { kicker: string; title: string; sub?: string; align?: 'center' | 'left' }) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <div className={`max-w-3xl ${alignCls} mb-12`}>
      <p className="kicker"><span className="h-px w-8 bg-cyan-glow/50 inline-block" />{kicker}<span className="h-px w-8 bg-cyan-glow/50 inline-block" /></p>
      <h2 className="section-title mt-4">{title}</h2>
      {sub && <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">{sub}</p>}
    </div>
  )
}
