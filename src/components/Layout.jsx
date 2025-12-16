import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'
import MobileNav from './MobileNav'

function Layout({ setIsAuthenticated }) {
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    setIsAuthenticated(false)
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header handleLogout={handleLogout} />
      <div className="flex">
        <Sidebar currentPath={location.pathname} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-20 md:pb-6">
          <Outlet />
        </main>
      </div>
      <MobileNav currentPath={location.pathname} />
    </div>
  )
}

export default Layout

