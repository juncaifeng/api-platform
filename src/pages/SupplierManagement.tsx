import { useState } from 'react'
import { Plus } from 'lucide-react'

interface Supplier {
  name: string
  type: string
  typeLabel: string
  modelCount: number
  status: 'available' | 'error'
  createdAt: string
}

const suppliers: Supplier[] = [
  { name: 'OpenAI Direct', type: 'OpenAI', typeLabel: 'OpenAI', modelCount: 3, status: 'available', createdAt: '2026-01-15' },
  { name: 'Anthropic Enterprise', type: 'Anthropic', typeLabel: 'Anthropic', modelCount: 5, status: 'available', createdAt: '2026-02-20' },
  { name: 'Custom Provider', type: 'Custom', typeLabel: 'Custom', modelCount: 2, status: 'error', createdAt: '2026-03-08' },
]

interface Template {
  name: string
  description: string
}

const templates: Template[] = [
  { name: 'OpenAI', description: 'GPT-4o / GPT-4 / GPT-3.5' },
  { name: 'Anthropic', description: 'Claude Opus / Sonnet / Haiku' },
  { name: 'Google AI', description: 'Gemini Pro / Flash' },
  { name: 'Custom', description: '自定义 Endpoint' },
]

export default function SupplierManagement() {
  const [showAddDialog, setShowAddDialog] = useState(false)

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[28px] font-bold text-[#111827]">供应商管理</h1>
          <p className="text-sm text-[#6b7280] mt-1">管理 API 渠道商与模型配置</p>
        </div>
        <button
          onClick={() => setShowAddDialog(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#1a5d3b] text-white text-sm font-medium rounded-lg hover:bg-[#145030] transition-colors"
        >
          <Plus className="w-4 h-4" />
          添加渠道商
        </button>
      </div>

      {/* Suppliers Table */}
      <div className="card-surface mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#e5e7eb]">
                <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">名称</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">类型</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">模型数</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">状态</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">创建时间</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((supplier) => (
                <tr
                  key={supplier.name}
                  className="table-row-hover border-b border-[#e5e7eb] last:border-b-0"
                >
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-[#111827]">{supplier.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`pill-badge ${
                      supplier.type === 'OpenAI' ? 'pill-badge-green' :
                      supplier.type === 'Anthropic' ? 'pill-badge-green' :
                      'pill-badge-yellow'
                    }`}>
                      {supplier.typeLabel}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono text-[#374151]">{supplier.modelCount}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`pill-badge ${
                      supplier.status === 'available' ? 'pill-badge-green' : 'pill-badge-red'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                        supplier.status === 'available' ? 'bg-[#22c55e]' : 'bg-[#ef4444]'
                      }`}></span>
                      {supplier.status === 'available' ? '可用' : '异常'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono text-[#6b7280]">{supplier.createdAt}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Add Templates */}
      <div className="card-surface p-6">
        <h3 className="text-base font-semibold text-[#111827] mb-4">模板快速添加</h3>
        <div className="grid grid-cols-4 gap-4">
          {templates.map((template) => (
            <button
              key={template.name}
              onClick={() => setShowAddDialog(true)}
              className="p-4 rounded-lg border border-[#e5e7eb] hover:border-[#1a5d3b] hover:shadow-md transition-all text-left group"
            >
              <p className="text-sm font-semibold text-[#111827] group-hover:text-[#1a5d3b] transition-colors mb-1">
                {template.name}
              </p>
              <p className="text-xs text-[#9ca3af]">{template.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Add Supplier Dialog */}
      {showAddDialog && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={() => setShowAddDialog(false)}>
          <div className="bg-white rounded-xl p-6 w-[480px] shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-[#111827] mb-4">添加渠道商</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#6b7280] mb-1.5">名称</label>
                <input
                  type="text"
                  placeholder="输入渠道商名称"
                  className="w-full px-4 py-2.5 text-sm border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-[#6b7280] mb-1.5">类型</label>
                <select className="w-full px-4 py-2.5 text-sm border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors bg-white">
                  <option value="">选择类型</option>
                  <option value="OpenAI">OpenAI</option>
                  <option value="Anthropic">Anthropic</option>
                  <option value="Google">Google AI</option>
                  <option value="Custom">Custom</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-[#6b7280] mb-1.5">API Key</label>
                <input
                  type="password"
                  placeholder="输入 API Key"
                  className="w-full px-4 py-2.5 text-sm border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-[#6b7280] mb-1.5">Base URL</label>
                <input
                  type="text"
                  placeholder="https://api.example.com/v1"
                  className="w-full px-4 py-2.5 text-sm font-mono border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowAddDialog(false)}
                className="px-4 py-2 text-sm text-[#6b7280] hover:text-[#111827] transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => setShowAddDialog(false)}
                className="px-4 py-2 bg-[#1a5d3b] text-white text-sm font-medium rounded-lg hover:bg-[#145030] transition-colors"
              >
                确认添加
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
