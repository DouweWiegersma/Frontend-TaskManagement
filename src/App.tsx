import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthProvider.tsx'
import { RequireAuth } from './auth/RequireAuth.tsx'
import { AppShell } from './components/layout/AppShell.tsx'
import { LoginPage } from './pages/LoginPage.tsx'
import { ProjectPage } from './pages/ProjectPage.tsx'
import { ProjectsPage } from './pages/ProjectsPage.tsx'
import { ProjectsProvider } from './projects/ProjectsProvider.tsx'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<RequireAuth />}>
          <Route element={<ProjectsProvider />}>
            <Route element={<AppShell />}>
              <Route index element={<ProjectsPage />} />
              <Route path="projects/:projectId" element={<ProjectPage />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}
