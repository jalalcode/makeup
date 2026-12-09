import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import LandingRoute, { HomeRedirect } from './pages/LandingRoute'
import { useAuth } from './store/auth'

// admin code is loaded only when /admin is opened, so visitors download less
const Login = lazy(() => import('./pages/admin/Login'))
const AdminLayout = lazy(() => import('./components/admin/AdminLayout'))
const Dashboard = lazy(() => import('./pages/admin/Dashboard'))
const PageEditor = lazy(() => import('./pages/admin/PageEditor'))
const Leads = lazy(() => import('./pages/admin/Leads'))

function RequireAdmin({ children }) {
  const token = useAuth((s) => s.token)
  return token ? children : <Navigate to="/admin/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin" element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
        <Route index element={<Dashboard />} />
        <Route path="pages/:id" element={<PageEditor />} />
        <Route path="leads" element={<Leads />} />
      </Route>
      <Route path="/:slug" element={<LandingRoute />} />
    </Routes>
  )
}
