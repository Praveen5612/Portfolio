import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import { SettingsProvider } from './context/SettingsContext.jsx'

// Public Layout & Pages
import PublicLayout from './components/public/PublicLayout.jsx'
import HomePage from './pages/public/HomePage.jsx'
import AboutPage from './pages/public/AboutPage.jsx'
import ProjectsPage from './pages/public/ProjectsPage.jsx'
import ContactPage from './pages/public/ContactPage.jsx'
import ProjectDetailPage from './pages/public/ProjectDetailPage.jsx'
import BlogPage from './pages/public/BlogPage.jsx'
import BlogPostPage from './pages/public/BlogPostPage.jsx'

// Admin Layout & Pages: loaded on demand so public visitors never download the admin panel
const AdminLayout = lazy(() => import('./components/admin/AdminLayout.jsx'))
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin.jsx'))
const Dashboard = lazy(() => import('./pages/admin/Dashboard.jsx'))
const AdminProjects = lazy(() => import('./pages/admin/AdminProjects.jsx'))
const AdminSkills = lazy(() => import('./pages/admin/AdminSkills.jsx'))
const AdminExperience = lazy(() => import('./pages/admin/AdminExperience.jsx'))
const AdminLeads = lazy(() => import('./pages/admin/AdminLeads.jsx'))
const AdminMessages = lazy(() => import('./pages/admin/AdminMessages.jsx'))
const AdminVisitors = lazy(() => import('./pages/admin/AdminVisitors.jsx'))
const AdminBlog = lazy(() => import('./pages/admin/AdminBlog.jsx'))
const AdminResume = lazy(() => import('./pages/admin/AdminResume.jsx'))
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings.jsx'))
const AdminProfile = lazy(() => import('./pages/admin/AdminProfile.jsx'))

function PageSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ink-950">
      <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

function ProtectedRoute({ children }) {
  const { admin, loading } = useAuth()
  if (loading) return <PageSpinner />
  if (!admin) return <Navigate to="/admin" replace />
  return children
}

function AppContent() {
  return (
    <Suspense fallback={<PageSpinner />}>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          {/* The resume (education, certifications, PDF) now lives on About; keep old links working. */}
          <Route path="/resume" element={<Navigate to="/about" replace />} />
          {/* <Route path="/blog" element={<BlogPage />} /> */}
          {/* <Route path="/blog/:slug" element={<BlogPostPage />} /> */}
        </Route>

        {/* Admin Routes */}
        <Route path="/admin">
          <Route index element={<AdminLogin />} />
          <Route element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="skills" element={<AdminSkills />} />
            <Route path="experience" element={<AdminExperience />} />
            <Route path="leads" element={<AdminLeads />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="visitors" element={<AdminVisitors />} />
            <Route path="blog" element={<AdminBlog />} />
            <Route path="resume" element={<AdminResume />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="profile" element={<AdminProfile />} />
            <Route path="*" element={<Navigate to="dashboard" replace />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <AppContent />
      </SettingsProvider>
    </AuthProvider>
  )
}
