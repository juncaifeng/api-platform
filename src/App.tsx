import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import PlanHomepage from './pages/PlanHomepage'
import ChatTest from './pages/ChatTest'
import SupplierManagement from './pages/SupplierManagement'
import PlanManagement from './pages/PlanManagement'
import UserManagement from './pages/UserManagement'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<PlanHomepage />} />
        <Route path="/chat-test" element={<ChatTest />} />
        <Route path="/suppliers" element={<SupplierManagement />} />
        <Route path="/plans" element={<PlanManagement />} />
        <Route path="/users" element={<UserManagement />} />
      </Route>
    </Routes>
  )
}
