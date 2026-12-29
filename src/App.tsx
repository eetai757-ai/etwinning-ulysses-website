import { MotionConfig } from 'motion/react'
import { lazy, Suspense } from 'react'
import { HashRouter, Route, Routes } from 'react-router'
import { Snowfall } from './components/seasonal/Snowfall'
import { Layout } from './components/layout/Layout'
import { AuthProvider } from './hooks/useAuth'
import { ThemeProvider } from './hooks/useTheme'
import HomePage from './pages/HomePage'
import { AboutPage, JourneyPage } from './pages'

const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const LibraryPage = lazy(() => import('./pages/LibraryPage'))
const PhasesPage = lazy(() => import('./pages/PhasesPage'))
const QuizPage = lazy(() => import('./pages/QuizPage'))

// The admin panel is loaded only when someone opens it
const AdminLayout = lazy(() => import('./admin/AdminLayout').then((m) => ({ default: m.AdminLayout })))
const TeacherOnly = lazy(() => import('./admin/AdminLayout').then((m) => ({ default: m.TeacherOnly })))
const LoginPage = lazy(() => import('./admin/pages/LoginPage'))
const DashboardPage = lazy(() => import('./admin/pages/DashboardPage'))
const ContentAdminPage = lazy(() => import('./admin/pages/ContentAdminPage'))
const ReviewPage = lazy(() => import('./admin/pages/ReviewPage'))
const UsersPage = lazy(() => import('./admin/pages/UsersPage'))
const RolesPage = lazy(() => import('./admin/pages/RolesPage'))
const QuickLinksPage = lazy(() => import('./admin/pages/QuickLinksPage'))
const SettingsPage = lazy(() => import('./admin/pages/SettingsPage'))

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <Snowfall />
        <AuthProvider>
          <HashRouter>
            <Suspense fallback={<div className="min-h-svh bg-ivory" />}>
              <Routes>
                <Route element={<Layout />}>
                  <Route index element={<HomePage />} />
                  <Route path="journey" element={<JourneyPage />} />
                  <Route path="phases" element={<PhasesPage />} />
                  <Route path="gallery" element={<GalleryPage />} />
                  <Route path="library" element={<LibraryPage />} />
                  <Route path="quiz" element={<QuizPage />} />
                  <Route path="about" element={<AboutPage />} />
                  <Route path="*" element={<HomePage />} />
                </Route>
                <Route path="admin/login" element={<LoginPage />} />
                <Route path="admin" element={<AdminLayout />}>
                  <Route index element={<DashboardPage />} />
                  <Route path="gallery" element={<ContentAdminPage key="gallery" type="gallery" />} />
                  <Route path="posts" element={<ContentAdminPage key="post" type="post" />} />
                  <Route path="library" element={<ContentAdminPage key="library" type="library" />} />
                  <Route path="review" element={<TeacherOnly><ReviewPage /></TeacherOnly>} />
                  <Route path="quick-links" element={<TeacherOnly><QuickLinksPage /></TeacherOnly>} />
                  <Route path="users" element={<TeacherOnly><UsersPage /></TeacherOnly>} />
                  <Route path="roles" element={<TeacherOnly><RolesPage /></TeacherOnly>} />
                  <Route path="settings" element={<TeacherOnly><SettingsPage /></TeacherOnly>} />
                </Route>
              </Routes>
            </Suspense>
          </HashRouter>
        </AuthProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
