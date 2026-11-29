import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <>
      <SEO title="Page introuvable" description="La page demandée n'existe pas." path="/404" />
      <div className="circuit-hero min-h-[70vh] flex items-center">
        <div className="mx-auto max-w-2xl px-4 text-center py-20">
          <p className="font-mono text-8xl font-bold text-cyan-glow/20">404</p>
          <h1 className="section-title mt-2">Signal perdu<span className="text-cyan-glow">_</span></h1>
          <p className="mt-4 text-slate-400">Cette route n’existe pas — ou plus. Revenons en terrain connu.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn-primary"><Home size={17} /> Accueil</Link>
            <Link to="/services" className="btn-ghost"><ArrowLeft size={17} /> Nos services</Link>
          </div>
        </div>
      </div>
    </>
  )
}
