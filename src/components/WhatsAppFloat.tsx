import { MessageCircle } from 'lucide-react'
import { useSettings } from '../lib/settings'

export default function WhatsAppFloat() {
  const settings = useSettings()
  if (!settings.whatsapp_number || settings.whatsapp_number.trim() === '') return null
  const digits = settings.whatsapp_number.replace(/[^\d]/g, '')
  return (
    <a
      href={`https://wa.me/${digits}?text=${encodeURIComponent('Bonjour AME TECH, je souhaite échanger sur vos services.')}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Contacter AME TECH sur WhatsApp"
      className="fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_8px_30px_rgba(37,211,102,0.4)] transition hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300/50"
    >
      <MessageCircle size={28} className="text-[#053321]" fill="#053321" />
    </a>
  )
}
