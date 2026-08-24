import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import RestaurantsPage from './pages/RestaurantsPage'
import OrderPage from './pages/OrderPage'
import { AuthProvider } from './context/AuthContext'
import { ProtectedRoute } from './pages/ProtectedRoute'
import { lazy, Suspense } from 'react'

const AdminPanel = lazy(() => import('./pages/AdminPanel'))

function App() {
  return (
    <AuthProvider>
      <Router>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/restaurants">Restaurants</Link>
          <Link to="/order">Order</Link>
          <Link to="/admin">Admin</Link>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/restaurants" element={<RestaurantsPage />} />
          <Route
            path="/order"
            element={
              <ProtectedRoute>
                <OrderPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <Suspense fallback={<div>Loading Admin Panel...</div>}>
                <AdminPanel />
              </Suspense>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App