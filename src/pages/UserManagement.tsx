import { useState } from 'react'
import { Plus, Copy } from 'lucide-react'

interface User {
  initials: string
  name: string
  email: string
  plan: string
  planLabel: string
  quotaUsed: number
  quotaTotal: number
  status: 'active' | 'suspended'
}

const users: User[] = [
  { initials: 'zs', name: '张三', email: 'zhangsan@example.com', plan: 'Production Plan', planLabel: 'Production Plan', quotaUsed: 72, quotaTotal: 100, status: 'active' },
  { initials: 'LW', name: '李伟', email: 'liwei@example.com', plan: 'Dev Test Plan', planLabel: 'Dev Test Plan', quotaUsed: 18, quotaTotal: 50, status: 'active' },
  { initials: 'xz', name: '小王', email: 'xiaowang@example.com', plan: '', planLabel: '无权限', quotaUsed: 0, quotaTotal: 50, status: 'suspended' },
]

export default function UserManagement() {
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showKeyDialog, setShowKeyDialog] = useState(false)
  const [copied, setCopied] = useState(false)

  const apiKey = 'sk-api-xxxxxxxxxxxxxxxxd8f3'

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const handleGenerateKey = () => {
    setShowKeyDialog(true)
  }

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[28px] font-bold text-[#111827]">用户管理</h1>
          <p className="text-sm text-[#6b7280] mt-1">管理用户、权限与 API Key</p>
        </div>
        <button
          onClick={() => setShowCreateDialog(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#1a5d3b] text-white text-sm font-medium rounded-lg hover:bg-[#145030] transition-colors"
        >
          <Plus className="w-4 h-4" />
          创建用户
        </button>
      </div>

      {/* Users Table */}
      <div className="card-surface mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#e5e7eb]">
                <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">用户</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">邮箱</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">Plan 权限</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">配额使用</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">状态</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const quotaPercent = (user.quotaUsed / user.quotaTotal) * 100
                return (
                  <tr
                    key={user.email}
                    className="table-row-hover border-b border-[#e5e7eb] last:border-b-0"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#e8f5ee] flex items-center justify-center text-xs font-semibold text-[#1a5d3b] uppercase">
                          {user.initials}
                        </div>
                        <span className="text-sm font-semibold text-[#111827]">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#374151]">{user.email}</span>
                    </td>
                    <td className="px-6 py-4">
                      {user.plan ? (
                        <span className="pill-badge pill-badge-green">{user.planLabel}</span>
                      ) : (
                        <span className="pill-badge pill-badge-red">{user.planLabel}</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-1.5 bg-[#e5e7eb] rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              user.status === 'suspended' ? 'bg-[#e5e7eb]' : 'bg-[#1a5d3b]'
                            }`}
                            style={{ width: user.status === 'suspended' ? '0%' : `${quotaPercent}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-mono text-[#6b7280]">
                          {user.status === 'suspended' ? '0' : user.quotaUsed}K / {user.quotaTotal}K
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`pill-badge ${
                        user.status === 'active' ? 'pill-badge-green' : 'pill-badge-gray'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                          user.status === 'active' ? 'bg-[#22c55e]' : 'bg-[#9ca3af]'
                        }`}></span>
                        {user.status === 'active' ? '活跃' : '停用'}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* API Key Management - Dark Surface */}
      <div className="dark-surface rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-white mb-1">API Key 管理</h3>
            <p className="text-xs text-[#9ca3af]">为用户生成和管理 API 访问密钥</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-white/10 rounded-lg px-4 py-2.5">
              <span className="text-sm font-mono text-white">{apiKey}</span>
              <button
                onClick={handleCopyKey}
                className="ml-2 text-[#9ca3af] hover:text-white transition-colors"
                title="复制"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={handleGenerateKey}
              className="px-4 py-2.5 bg-[#2d7a50] text-white text-sm font-medium rounded-lg hover:bg-[#368f5f] transition-colors"
            >
              生成新 Key
            </button>
          </div>
        </div>
        {copied && (
          <p className="text-xs text-[#22c55e] mt-2">已复制到剪贴板</p>
        )}
      </div>

      {/* Create User Dialog */}
      {showCreateDialog && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={() => setShowCreateDialog(false)}>
          <div className="bg-white rounded-xl p-6 w-[480px] shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-[#111827] mb-4">创建用户</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#6b7280] mb-1.5">姓名</label>
                <input
                  type="text"
                  placeholder="输入用户姓名"
                  className="w-full px-4 py-2.5 text-sm border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-[#6b7280] mb-1.5">邮箱</label>
                <input
                  type="email"
                  placeholder="user@example.com"
                  className="w-full px-4 py-2.5 text-sm border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-[#6b7280] mb-1.5">Plan 权限</label>
                <select className="w-full px-4 py-2.5 text-sm border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors bg-white">
                  <option value="">选择 Plan</option>
                  <option value="production">Production Plan</option>
                  <option value="dev">Dev Test Plan</option>
                  <option value="none">无权限</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-[#6b7280] mb-1.5">Token 配额</label>
                <input
                  type="text"
                  placeholder="100K"
                  className="w-full px-4 py-2.5 text-sm font-mono border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowCreateDialog(false)}
                className="px-4 py-2 text-sm text-[#6b7280] hover:text-[#111827] transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => setShowCreateDialog(false)}
                className="px-4 py-2 bg-[#1a5d3b] text-white text-sm font-medium rounded-lg hover:bg-[#145030] transition-colors"
              >
                创建
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Generate Key Dialog */}
      {showKeyDialog && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={() => setShowKeyDialog(false)}>
          <div className="bg-white rounded-xl p-6 w-[480px] shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-[#111827] mb-2">生成新 API Key</h3>
            <p className="text-sm text-[#6b7280] mb-4">生成新的 API Key 将使旧 Key 失效。此操作不可撤销。</p>
            <div className="bg-[#f9fafb] rounded-lg p-4 mb-4">
              <p className="text-xs text-[#9ca3af] mb-1">新的 API Key</p>
              <p className="text-sm font-mono text-[#111827]">sk-api-newkeyxxxxxxxxxxxx1234</p>
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowKeyDialog(false)}
                className="px-4 py-2 text-sm text-[#6b7280] hover:text-[#111827] transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => {
                  setShowKeyDialog(false)
                  setCopied(true)
                  setTimeout(() => setCopied(false), 2000)
                }}
                className="px-4 py-2 bg-[#1a5d3b] text-white text-sm font-medium rounded-lg hover:bg-[#145030] transition-colors"
              >
                确认生成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
