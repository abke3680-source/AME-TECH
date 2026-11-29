import {
  ShieldAlert, ScanSearch, ShieldCheck, GraduationCap, BrainCircuit, Workflow, Rocket,
  DatabaseZap, ChartNoAxesCombined, Network, ServerCog, CodeXml, Smartphone, LayoutTemplate,
  Wrench, CheckCircle2, AlertCircle, type LucideIcon,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  'shield-alert': ShieldAlert,
  'scan-search': ScanSearch,
  'shield-check': ShieldCheck,
  'graduation-cap': GraduationCap,
  'brain-circuit': BrainCircuit,
  workflow: Workflow,
  rocket: Rocket,
  'database-zap': DatabaseZap,
  'chart-no-axes-combined': ChartNoAxesCombined,
  network: Network,
  'server-cog': ServerCog,
  'code-xml': CodeXml,
  smartphone: Smartphone,
  'layout-template': LayoutTemplate,
}

export function ServiceIcon({ name, size = 22, className = '' }: { name: string; size?: number; className?: string }) {
  const Icon = ICONS[name] ?? Wrench
  return <Icon size={size} className={className} />
}

export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="honeypot" aria-hidden="true">
      <label htmlFor="hp-website">Ne pas remplir ce champ</label>
      <input id="hp-website" type="text" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}

export function FormStatus({ status, message }: { status: 'idle' | 'loading' | 'success' | 'error'; message?: string }) {
  if (status === 'idle' || status === 'loading') return null
  const ok = status === 'success'
  return (
    <p role="status" className={`mt-3 inline-flex items-center gap-2 text-sm font-medium rounded-xl px-4 py-2.5 border ${ok ? 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10' : 'text-red-300 border-red-400/30 bg-red-500/10'}`}>
      {ok ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}
      {message ?? (ok ? 'Message envoyé. Nous revenons vers vous rapidement.' : 'Une erreur est survenue. Réessayez.')}
    </p>
  )
}
