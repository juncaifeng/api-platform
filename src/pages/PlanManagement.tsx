import { useState } from 'react'
import { Plus } from 'lucide-react'

interface Plan {
  name: string
  virtualModel: string
  modelCount: number
  status: 'normal' | 'degraded'
}

interface PoolModel {
  rank: number
  name: string
  status: 'normal' | 'degraded'
}

const plans: Plan[] = [
  { name: 'My Production Plan', virtualModel: 'gpt-4o-enterprise', modelCount: 3, status: 'normal' },
  { name: 'Dev Test Plan', virtualModel: 'claude-test', modelCount: 2, status: 'normal' },
  { name: 'Legacy Fallback', virtualModel: 'legacy-gpt35', modelCount: 1, status: 'degraded' },
]

const poolModels: PoolModel[] = [
  { rank: 1, name: 'gpt-4o', status: 'normal' },
  { rank: 2, name: 'claude-3-opus', status: 'normal' },
  { rank: 3, name: 'claude-sonnet', status: 'degraded' },
]

export default function PlanManagement() {
  const [selectedPlan, setSelectedPlan] = useState<string>('My Production Plan')
  const [protocolTab, setProtocolTab] = useState<'OpenAI' | 'Anthropic'>('OpenAI')
  const [showCreateDialog, setShowCreateDialog] = useState(false)

  const tokenUsed = 2400000
  const tokenTotal = 10000000
  const tokenPercent = (tokenUsed / tokenTotal) * 100

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[28px] font-bold text-[#111827]">Plan 管理</h1>
          <p className="text-sm text-[#6b7280] mt-1">管理 Plan 配置与模型池</p>
        </div>
        <button
          onClick={() => setShowCreateDialog(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#1a5d3b] text-white text-sm font-medium rounded-lg hover:bg-[#145030] transition-colors"
        >
          <Plus className="w-4 h-4" />
          创建 Plan
        </button>
      </div>

      {/* Main Content - Two Column */}
      <div className="grid grid-cols-12 gap-6 mb-6">
        {/* Left - Plan Table */}
        <div className="col-span-7 card-surface">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e5e7eb]">
                  <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">Plan 名称</th>
                  <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">虚拟模型</th>
                  <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">模型数</th>
                  <th className="text-left px-6 py-4 text-xs font-medium text-[#9ca3af] uppercase tracking-wider">状态</th>
                </tr>
              </thead>
              <tbody>
                {plans.map((plan) => (
                  <tr
                    key={plan.name}
                    onClick={() => setSelectedPlan(plan.name)}
                    className="border-b border-[#e5e7eb] last:border-b-0 cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-[#111827]">
                        {plan.name}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-mono text-[#6b7280]">{plan.virtualModel}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-mono text-[#374151]">{plan.modelCount}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`pill-badge ${
                        plan.status === 'normal' ? 'pill-badge-green' : 'pill-badge-yellow'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                          plan.status === 'normal' ? 'bg-[#22c55e]' : 'bg-[#f59e0b]'
                        }`}></span>
                        {plan.status === 'normal' ? '正常' : '降级'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right - Plan Details */}
        <div className="col-span-5 space-y-6">
          {/* Plan Details Card */}
          <div className="card-surface p-6">
            <h3 className="text-base font-semibold text-[#111827] mb-4">Plan 详情</h3>
            <p className="text-xs text-[#9ca3af] mb-4">{selectedPlan}</p>

            <div className="mb-4">
              <label className="block text-xs text-[#9ca3af] mb-1.5">访问路由</label>
              <div className="px-4 py-2.5 bg-[#f9fafb] rounded-lg">
                <span className="text-sm font-mono text-[#374151]">
                  https://api.example.com/my-plan/v1/chat/completions
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs text-[#9ca3af] mb-1.5">RPM 限制</label>
                <p className="text-lg font-semibold font-mono text-[#111827]">500</p>
              </div>
              <div>
                <label className="block text-xs text-[#9ca3af] mb-1.5">TPM 限制</label>
                <p className="text-lg font-semibold font-mono text-[#111827]">100K</p>
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#9ca3af] mb-2">Token 配额</label>
              <div className="w-full h-2 bg-[#e5e7eb] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1a5d3b] rounded-full transition-all duration-500"
                  style={{ width: `${tokenPercent}%` }}
                ></div>
              </div>
              <p className="text-xs text-[#6b7280] mt-1.5">
                已用 <span className="font-mono font-medium">{(tokenUsed / 1000000).toFixed(1)}M</span>
                <span className="mx-1">/</span>
                <span className="font-mono">{(tokenTotal / 1000000).toFixed(0)}M</span>
              </p>
            </div>
          </div>

          {/* Model Pool Card */}
          <div className="card-surface p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#111827]">模型池</h3>
              <button className="text-xs text-[#1a5d3b] hover:text-[#145030] font-medium transition-colors">
                + 添加模型
              </button>
            </div>
            <div className="space-y-2">
              {poolModels.map((model) => (
                <div key={model.name} className="flex items-center gap-3 px-3 py-2.5 bg-[#f9fafb] rounded-lg group">
                  <div className="w-5 h-5 rounded-full bg-[#e5e7eb] flex items-center justify-center text-[10px] font-medium text-[#6b7280]">
                    {model.rank}
                  </div>
                  <span className="text-sm font-mono text-[#111827] flex-1">{model.name}</span>
                  <span className={`pill-badge ${
                    model.status === 'normal' ? 'pill-badge-green' : 'pill-badge-yellow'
                  }`}>
                    {model.status === 'normal' ? '正常' : '降级'}
                  </span>
                  <button className="text-xs text-[#9ca3af] hover:text-[#ef4444] transition-colors opacity-0 group-hover:opacity-100">
                    移除
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom - Protocol Info */}
      <div className="dark-surface rounded-lg p-6">
        <h3 className="text-base font-semibold text-white mb-4">协议信息</h3>
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setProtocolTab('OpenAI')}
            className={`px-6 py-2 text-sm font-medium rounded-lg transition-all ${
              protocolTab === 'OpenAI'
                ? 'bg-[#2d7a50] text-white'
                : 'bg-white/10 text-[#9ca3af] hover:bg-white/20 hover:text-white'
            }`}
          >
            OpenAI
          </button>
          <button
            onClick={() => setProtocolTab('Anthropic')}
            className={`px-6 py-2 text-sm font-medium rounded-lg transition-all ${
              protocolTab === 'Anthropic'
                ? 'bg-[#2d7a50] text-white'
                : 'bg-white/10 text-[#9ca3af] hover:bg-white/20 hover:text-white'
            }`}
          >
            Anthropic
          </button>
        </div>
        <div className="bg-white/5 rounded-lg p-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-[#9ca3af] mb-1.5">协议类型</label>
              <p className="text-sm font-mono text-white">{protocolTab}</p>
            </div>
            <div>
              <label className="block text-xs text-[#9ca3af] mb-1.5">API 版本</label>
              <p className="text-sm font-mono text-white">v1</p>
            </div>
            <div>
              <label className="block text-xs text-[#9ca3af] mb-1.5">认证方式</label>
              <p className="text-sm font-mono text-white">Bearer Token</p>
            </div>
            <div>
              <label className="block text-xs text-[#9ca3af] mb-1.5">超时时间</label>
              <p className="text-sm font-mono text-white">30s</p>
            </div>
          </div>
        </div>
      </div>

      {/* Create Plan Dialog */}
      {showCreateDialog && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={() => setShowCreateDialog(false)}>
          <div className="bg-white rounded-xl p-6 w-[480px] shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-[#111827] mb-4">创建 Plan</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#6b7280] mb-1.5">Plan 名称</label>
                <input
                  type="text"
                  placeholder="输入 Plan 名称"
                  className="w-full px-4 py-2.5 text-sm border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-[#6b7280] mb-1.5">虚拟模型名称</label>
                <input
                  type="text"
                  placeholder="gpt-4o-enterprise"
                  className="w-full px-4 py-2.5 text-sm font-mono border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-[#6b7280] mb-1.5">RPM 限制</label>
                  <input
                    type="number"
                    placeholder="500"
                    className="w-full px-4 py-2.5 text-sm font-mono border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#6b7280] mb-1.5">TPM 限制</label>
                  <input
                    type="text"
                    placeholder="100K"
                    className="w-full px-4 py-2.5 text-sm font-mono border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
                  />
                </div>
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
    </div>
  )
}
