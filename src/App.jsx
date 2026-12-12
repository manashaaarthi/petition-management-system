import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import TrackPage from './pages/TrackPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
const CitizenPortal = lazy(() => import('./citizen/CitizenPortal.jsx'))
const AdminPortal = lazy(() => import('./admin/AdminPortal.jsx'))
const OfficerPortal = lazy(() => import('./officer/OfficerPortal.jsx'))
export default function App() {
  return (
    <Suspense fallback={<p style={{ padding: '4rem', textAlign: 'center' }}>Loading…</p>}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/track" element={<TrackPage />} />
        <Route path="/citizen/login" element={<LoginPage role="citizen" />} />
        <Route path="/citizen/register" element={<RegisterPage />} />
        <Route path="/admin/login" element={<LoginPage role="admin" />} />
        <Route path="/officer/login" element={<LoginPage role="officer" />} />
        <Route path="/citizen" element={<ProtectedRoute role="citizen"><CitizenPortal /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute role="admin"><AdminPortal /></ProtectedRoute>} />
        <Route path="/officer" element={<ProtectedRoute role="officer"><OfficerPortal /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
