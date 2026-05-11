import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#f4f5f6]">
      <Sidebar />
      <main className="ml-[240px] min-h-screen">
        <Outlet />
      </main>
    </div>
  )
}
