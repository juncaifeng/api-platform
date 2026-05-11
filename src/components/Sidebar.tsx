import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

interface NavItem {
  label: string
  path: string
  section?: string
}

const userNavItems: NavItem[] = [
  { label: 'Plan 主页', path: '/' },
  { label: '对话测试', path: '/chat-test' },
]

const adminNavItems: NavItem[] = [
  { label: '供应商管理', path: '/suppliers', section: '管理员' },
  { label: 'Plan 管理', path: '/plans' },
  { label: '用户管理', path: '/users' },
]

export default function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [viewMode, setViewMode] = useState<'user' | 'admin'>('user')

  const isActive = (path: string) => location.pathname === path

  const handleNavClick = (path: string) => {
    navigate(path)
  }

  const handleViewSwitch = (mode: 'user' | 'admin') => {
    setViewMode(mode)
    if (mode === 'user') {
      navigate('/')
    } else {
      navigate('/suppliers')
    }
  }

  const currentNavItems = viewMode === 'user' ? userNavItems : adminNavItems

  return (
    <aside className="fixed left-0 top-0 h-screen w-[240px] bg-white border-r border-[#e5e7eb] flex flex-col z-50">
      {/* Logo */}
      <div className="px-6 pt-6 pb-4">
        <h1 className="text-lg font-bold text-[#111827] tracking-tight">API Platform</h1>
      </div>

      {/* View Switcher */}
      <div className="px-4 pb-4">
        <div className="flex bg-[#f3f4f6] rounded-full p-1">
          <button
            onClick={() => handleViewSwitch('user')}
            className={`flex-1 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
              viewMode === 'user'
                ? 'bg-white text-[#111827] shadow-sm'
                : 'text-[#9ca3af] hover:text-[#6b7280]'
            }`}
          >
            用户视图
          </button>
          <button
            onClick={() => handleViewSwitch('admin')}
            className={`flex-1 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
              viewMode === 'admin'
                ? 'bg-white text-[#111827] shadow-sm'
                : 'text-[#9ca3af] hover:text-[#6b7280]'
            }`}
          >
            管理员
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto scrollbar-thin">
        {currentNavItems.map((item, index) => (
          <div key={item.path}>
            {item.section && (
              <div className="px-4 pt-4 pb-1.5 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">
                {item.section}
              </div>
            )}
            {!item.section && index === 0 && viewMode === 'admin' && (
              <div className="px-4 pt-4 pb-1.5 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">
                管理员
              </div>
            )}
            <button
              onClick={() => handleNavClick(item.path)}
              className={`w-full text-left nav-item rounded-lg ${
                isActive(item.path) ? 'nav-item-active' : ''
              }`}
            >
              {item.label}
            </button>
          </div>
        ))}
      </nav>

      {/* Bottom User */}
      <div className="px-4 py-4 border-t border-[#e5e7eb]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#1a5d3b] flex items-center justify-center text-white text-xs font-semibold">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[#111827] truncate">Admin</p>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              <span className="text-xs text-[#9ca3af]">在线</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
