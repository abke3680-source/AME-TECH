import { motion, useReducedMotion } from 'framer-motion'

/**
 * Circuit imprimé animé (SVG) : traces qui se dessinent,
 * impulsions lumineuses et nœuds hexagonaux qui pulsent.
 * Purement décoratif — masqué aux lecteurs d'écran.
 */
export default function CircuitLines({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()

  const paths = [
    'M8 210 H120 L168 162 H260',
    'M592 130 H470 L420 180 H330 L292 218',
    'M8 330 H100 L150 380 H236',
    'M592 300 H500 L452 348 H360',
    'M150 470 H258 L310 418 H380',
  ]

  const nodes: Array<[number, number]> = [
    [120, 210], [168, 162], [260, 162],
    [470, 130], [330, 180], [292, 218],
    [100, 330], [236, 380],
    [500, 300], [360, 348],
    [258, 470], [380, 418],
  ]

  return (
    <svg viewBox="0 0 600 520" className={className} fill="none" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="cl-trace" x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#4f93ff" stopOpacity="0.65" />
          <stop offset="1" stopColor="#2f7bff" stopOpacity="0.15" />
        </linearGradient>
        <radialGradient id="cl-node">
          <stop offset="0" stopColor="#a5f3fc" />
          <stop offset="0.55" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
        <filter id="cl-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Traces qui se dessinent */}
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="url(#cl-trace)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          // pathLength est bien anime par le moteur, mais les types framer-motion/React se contredisent ici — cast assume
          initial={(reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }) as any}
          animate={(reduce ? {} : { pathLength: 1, opacity: 1 }) as any}
          transition={{ duration: 1.6, delay: 0.25 + i * 0.22, ease: 'easeInOut' }}
        />
      ))}

      {/* Nœuds pulsants */}
      {nodes.map(([cx, cy], i) => (
        <g key={i}>
          <motion.circle
            cx={cx}
            cy={cy}
            r="3.1"
            fill="#67e8f9"
            filter="url(#cl-glow)"
            initial={{ opacity: 0 }}
            animate={reduce ? { opacity: 0.9 } : { opacity: [0.35, 1, 0.35] }}
            transition={reduce ? { duration: 0 } : { duration: 2.4, delay: 1 + i * 0.18, repeat: Infinity, ease: 'easeInOut' }}
          />
          {!reduce && <circle cx={cx} cy={cy} r="9" fill="url(#cl-node)" opacity="0.28" />}
        </g>
      ))}

      {/* Hexagones décoratifs */}
      {[
        { x: 150, y: 162, s: 7 },
        { x: 420, y: 180, s: 8 },
        { x: 310, y: 418, s: 7 },
      ].map(({ x, y, s }, i) => (
        <motion.polygon
          key={i}
          points="0,-8 7,-4 7,4 0,8 -7,4 -7,-4"
          transform={`translate(${x} ${y - 26}) scale(${s / 8})`}
          fill="rgba(34,211,238,0.12)"
          stroke="#22d3ee"
          strokeWidth="1.4"
          strokeOpacity="0.8"
          initial={reduce ? {} : { rotate: 0, scale: s / 8 }}
          animate={reduce ? {} : { rotate: 360 }}
          style={{ transformOrigin: `${x}px ${y - 26}px` }}
          transition={reduce ? { duration: 0 } : { duration: 26, repeat: Infinity, ease: 'linear' }}
        />
      ))}
    </svg>
  )
}
