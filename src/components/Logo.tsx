export default function Logo({ size = 40, withWordmark = true }: { size?: number; withWordmark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 3 L58 18.5 V46 L32 61.5 L6 46 V18.5 Z" stroke="url(#lg-cyan)" strokeWidth="3.2" strokeLinejoin="round" fill="rgba(34,211,238,0.07)" />
        <path d="M19 44 L30.5 16.5 h4 L46 44" stroke="url(#lg-blue)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M24.5 33.5 h16" stroke="#22d3ee" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />
        <circle cx="32" cy="25" r="2.6" fill="#22d3ee" />
        <circle cx="58" cy="18.5" r="2.2" fill="#2f7bff" />
        <circle cx="6" cy="46" r="2.2" fill="#2f7bff" />
        <defs>
          <linearGradient id="lg-cyan" x1="6" y1="3" x2="58" y2="61">
            <stop stopColor="#7dd3fc" />
            <stop offset="1" stopColor="#2f7bff" />
          </linearGradient>
          <linearGradient id="lg-blue" x1="19" y1="44" x2="46" y2="16">
            <stop stopColor="#2f7bff" />
            <stop offset="1" stopColor="#7dd3fc" />
          </linearGradient>
        </defs>
      </svg>
      {withWordmark && (
        <span className="leading-none">
          <span className="block font-display font-bold text-xl tracking-tight text-white">
            AME<span className="text-cyan-glow"> TECH</span>
          </span>
          <span className="block text-[9px] font-mono uppercase tracking-[0.28em] text-slate-400 mt-1">
            Future Technology
          </span>
        </span>
      )}
    </span>
  )
}
