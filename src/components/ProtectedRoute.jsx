import { Navigate } from 'react-router-dom'
import { useAuth } from '../services/AuthContext.jsx'
export default function ProtectedRoute({ role, children }) {
  const { user, loading, authError } = useAuth()
  if (loading) return <p role="status" style={{ padding: '4rem', textAlign: 'center' }}>Checking sign-in…</p>
  if (authError && !user) return <p role="alert" style={{ padding: '4rem', textAlign: 'center' }}>Could not load your account: {authError}</p>
  if (!user || user.role !== role) return <Navigate to={`/${role}/login`} replace />
  return children
}
