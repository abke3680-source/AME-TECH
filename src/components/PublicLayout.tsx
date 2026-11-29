import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFloat from './WhatsAppFloat'

export default function PublicLayout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <div className="min-h-screen flex flex-col">
      {/* Fond circuit AME TECH — chemin relatif à la base pour fonctionner sous tout déploiement */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}images/circuit-background.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
        }}
      />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
