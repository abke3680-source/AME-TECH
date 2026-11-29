import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './lib/auth'
import { SettingsProvider } from './lib/settings'
import PublicLayout from './components/PublicLayout'
import Home from './pages/Home'
import About from './pages/About'
import Expertises from './pages/Expertises'
import ExpertiseDetail from './pages/ExpertiseDetail'
import Services from './pages/Services'
import Devis from './pages/Devis'
import Formations from './pages/Formations'
import Projects from './pages/Projects'
import Blog from './pages/Blog'
import ArticleDetail from './pages/ArticleDetail'
import Team from './pages/Team'
import Community from './pages/Community'
import Partnerships from './pages/Partnerships'
import Contact from './pages/Contact'
import { MentionsLegales, PolitiqueConfidentialite, PolitiqueCookies, ConditionsGenerales, ConditionsFormations } from './pages/LegalPages'
import NotFound from './pages/NotFound'
import AdminLogin from './pages/admin/AdminLogin'
import AdminLayout from './components/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminArticles from './pages/admin/AdminArticles'
import AdminProjects from './pages/admin/AdminProjects'
import AdminServices from './pages/admin/AdminServices'
import AdminTrainings from './pages/admin/AdminTrainings'
import AdminTeam from './pages/admin/AdminTeam'
import AdminEvents from './pages/admin/AdminEvents'
import AdminRequests from './pages/admin/AdminRequests'
import AdminSettings from './pages/admin/AdminSettings'

export default function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Routes>
            {/* ============ Site public ============ */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/expertises" element={<Expertises />} />
              <Route path="/expertises/:slug" element={<ExpertiseDetail />} />
              <Route path="/services" element={<Services />} />
              <Route path="/devis" element={<Devis />} />
              <Route path="/formations" element={<Formations />} />
              <Route path="/projets" element={<Projects />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<ArticleDetail />} />
              <Route path="/equipe" element={<Team />} />
              <Route path="/communaute" element={<Community />} />
              <Route path="/partenariats" element={<Partnerships />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/mentions-legales" element={<MentionsLegales />} />
              <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
              <Route path="/politique-cookies" element={<PolitiqueCookies />} />
              <Route path="/conditions-generales" element={<ConditionsGenerales />} />
              <Route path="/conditions-formations" element={<ConditionsFormations />} />
            </Route>

            {/* ============ Administration ============ */}
            <Route path="/admin/connexion" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="articles" element={<AdminArticles />} />
              <Route path="projets" element={<AdminProjects />} />
              <Route path="services" element={<AdminServices />} />
              <Route path="formations" element={<AdminTrainings />} />
              <Route path="equipe" element={<AdminTeam />} />
              <Route path="evenements" element={<AdminEvents />} />
              <Route path="demandes" element={<AdminRequests />} />
              <Route path="administration" element={<AdminSettings />} />
            </Route>
            <Route path="/espace-admin" element={<Navigate to="/admin" replace />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </HashRouter>
      </SettingsProvider>
    </AuthProvider>
  )
}
