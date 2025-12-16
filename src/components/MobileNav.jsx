import { Link } from 'react-router-dom'
import { LayoutDashboard, FileText, UserCircle } from 'lucide-react'

function MobileNav({ currentPath }) {
  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/registration', icon: FileText, label: 'Registration' },
    { path: '/profile', icon: UserCircle, label: 'Profile' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-50">
      <div className="flex justify-around">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPath === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center py-3 px-4 flex-1 transition-colors ${
                isActive ? 'text-primary-600' : 'text-gray-600'
              }`}
            >
              <Icon className={`h-6 w-6 mb-1 ${isActive ? 'text-primary-600' : ''}`} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default MobileNav

