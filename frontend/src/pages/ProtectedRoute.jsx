import { Navigate, useLocation } from 'react-router-dom'

function ProtectedRoute({ children }) {
  const { customer } = useAuth()
  const location = useLocation()

  if (!customer) {
    return <Navigate to="/" replace state={{ from: location }} />
  }

  return children
}

export default ProtectedRoute