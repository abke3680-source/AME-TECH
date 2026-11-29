import type { ReactNode } from 'react'
import { X, ShieldX } from 'lucide-react'
import type { RequestStatus } from '../../lib/types'
import { REQUEST_STATUS_LABEL } from '../../lib/types'

export function Forbidden({ role }: { role: string }) {
  return (
    <div className="card p-10 text-center max-w-md mx-auto mt-16">
      <ShieldX size={36} className="mx-auto text-red-400" />
      <h2 className="mt-4 font-display font-bold text-xl text-white">Rôle requis : {role}</h2>
      <p className="mt-2 text-sm text-slate-400">Votre compte ne dispose pas des droits nécessaires pour cette section. Contactez un super administrateur.</p>
    </div>
  )
}

export function AdminPageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-white">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}

export function Modal({ title, onClose, children, wide = false }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <button className="absolute inset-0 bg-night-950/80 backdrop-blur-sm" onClick={onClose} aria-label="Fermer" />
      <div className={`relative card w-full ${wide ? 'max-w-3xl' : 'max-w-xl'} max-h-[94vh] overflow-y-auto p-6`}>
        <div className="flex items-start justify-between gap-4 mb-4">
          <h2 className="font-display font-bold text-xl text-white">{title}</h2>
          <button onClick={onClose} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5" aria-label="Fermer"><X size={20} /></button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function StatusSelect({ value, onChange }: { value: RequestStatus; onChange: (v: RequestStatus) => void }) {
  const styles: Record<RequestStatus, string> = {
    nouvelle: 'text-sky-300 border-sky-400/30 bg-sky-500/10',
    en_cours: 'text-amber-300 border-amber-400/30 bg-amber-500/10',
    traitee: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
    archivee: 'text-slate-400 border-white/10 bg-white/5',
  }
  return (
    <select value={value} onChange={(e) => onChange(e.target.value as RequestStatus)} aria-label="Statut de la demande"
      className={`rounded-lg border px-2 py-1.5 text-xs font-semibold outline-none ${styles[value]}`}>
      {(Object.keys(REQUEST_STATUS_LABEL) as RequestStatus[]).map((s) => (
        <option key={s} value={s} className="bg-night-800 text-slate-200">{REQUEST_STATUS_LABEL[s]}</option>
      ))}
    </select>
  )
}

export const inputCls = 'input'
export const labelCls = 'label'

export function ConfirmDelete({ onConfirm }: { onConfirm: () => void }) {
  return (
    <button onClick={() => { if (window.confirm('Supprimer définitivement ?')) onConfirm() }} className="btn-danger">Supprimer</button>
  )
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80)
}

export function linesToArray(text: string): string[] {
  return text.split('\n').map((l) => l.trim()).filter(Boolean)
}

export function arrayToLines(arr: string[] | null | undefined): string {
  return (arr ?? []).join('\n')
}

export function csvToArray(text: string): string[] {
  return text.split(',').map((s) => s.trim()).filter(Boolean)
}

export function arrayToCsv(arr: string[] | null | undefined): string {
  return (arr ?? []).join(', ')
}
