import { useState, useEffect, useRef } from 'react'
import { Search } from 'lucide-react'

interface Plan {
  name: string
  requests: number
  active: boolean
}

interface Model {
  rank: number
  name: string
  status: 'normal' | 'degraded'
  latency?: string
}

interface Endpoint {
  protocol: string
  name: string
  path: string
  active: boolean
}

const plans: Plan[] = [
  { name: 'My Production Plan', requests: 12, active: true },
  { name: 'Dev Test Plan', requests: 8, active: false },
  { name: 'Legacy Fallback', requests: 3, active: false },
  { name: 'Mobile App Plan', requests: 15, active: true },
  { name: 'Internal Tools', requests: 6, active: false },
  { name: 'Staging Backup', requests: 9, active: true },
  { name: 'QA Sandbox', requests: 4, active: false },
  { name: 'Analytics Gateway', requests: 7, active: false },
  { name: 'Payment Proxy', requests: 11, active: true },
  { name: 'Customer Facing API', requests: 20, active: false },
]

const models: Model[] = [
  { rank: 1, name: 'gpt-4o', status: 'normal' },
  { rank: 2, name: 'claude-3-opus', status: 'normal' },
  { rank: 3, name: 'claude-sonnet', status: 'degraded' },
]

const healthModels: Model[] = [
  { rank: 1, name: 'gpt-4o', status: 'normal', latency: '120ms' },
  { rank: 2, name: 'claude-3-opus', status: 'normal', latency: '210ms' },
  { rank: 3, name: 'claude-sonnet', status: 'degraded', latency: '错误 5%' },
]

const endpoints: Endpoint[] = [
  { protocol: 'OpenAI', name: '/v1/chat/completions', path: '/v1/chat/completions', active: true },
  { protocol: 'Anthropic', name: '/v1/messages', path: '/v1/messages', active: true },
]

function AnimatedNumber({ value, duration = 800 }: { value: string; duration?: number }) {
  const [displayValue, setDisplayValue] = useState('0')
  const elementRef = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const numericValue = value.replace(/[^0-9.]/g, '')
          const prefix = value.replace(/[0-9.]/g, '')
          const target = parseFloat(numericValue)
          const startTime = Date.now()
          const chars = '0123456789'

          const animate = () => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)

            if (progress < 1) {
              let randomStr = ''
              for (let i = 0; i < String(target).length; i++) {
                randomStr += chars[Math.floor(Math.random() * 10)]
              }
              setDisplayValue(prefix + randomStr)
              requestAnimationFrame(animate)
            } else {
              setDisplayValue(value)
            }
          }
          animate()
        }
      },
      { threshold: 0.5 }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [value, duration])

  return <span ref={elementRef}>{displayValue}</span>
}

export default function PlanHomepage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPlan, setSelectedPlan] = useState<string>('My Production Plan')
  const [modeTab, setModeTab] = useState<'auto' | 'manual'>('auto')
  const [selectedModel, setSelectedModel] = useState<string>('')

  const filteredPlans = plans.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handlePlanClick = (planName: string, e: React.MouseEvent) => {
    // Ripple effect
    const button = e.currentTarget as HTMLElement
    const rect = button.getBoundingClientRect()
    const ripple = document.createElement('span')
    const size = 20
    ripple.style.width = ripple.style.height = `${size}px`
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`
    ripple.className = 'ripple-effect'
    button.appendChild(ripple)
    setTimeout(() => ripple.remove(), 300)

    setSelectedPlan(planName)
  }

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      {/* Top Stats Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="card-surface p-6 card-hover">
          <div className="flex items-center gap-2 mb-2">
            <span className="status-dot status-dot-green"></span>
            <span className="text-xs text-[#9ca3af] font-medium">Plan 状态</span>
          </div>
          <p className="text-2xl font-bold text-[#111827]">正常运行</p>
        </div>

        <div className="card-surface p-6 card-hover">
          <p className="text-xs text-[#9ca3af] font-medium mb-2">今日请求数</p>
          <p className="text-3xl font-bold text-[#111827] font-mono tracking-tight">
            <AnimatedNumber value="12,847" />
          </p>
        </div>

        <div className="card-surface p-6 card-hover">
          <p className="text-xs text-[#9ca3af] font-medium mb-2">Token 消耗</p>
          <p className="text-3xl font-bold text-[#1a5d3b] font-mono tracking-tight">
            <AnimatedNumber value="2.4M" />
          </p>
        </div>

        <div className="card-surface p-6 card-hover">
          <p className="text-xs text-[#9ca3af] font-medium mb-2">活跃模型</p>
          <div className="flex items-center justify-between">
            <p className="text-3xl font-bold text-[#111827] font-mono tracking-tight">
              <AnimatedNumber value="3 / 5" />
            </p>
            <div className="w-10 h-10 rounded-full border-3 border-[#1a5d3b] border-t-transparent rotate-45" style={{ borderWidth: '3px' }}></div>
          </div>
        </div>
      </div>

      {/* Middle Section - Two Column */}
      <div className="grid grid-cols-12 gap-6 mb-6">
        {/* Left - Plan List */}
        <div className="col-span-4 card-surface p-6">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
            <input
              type="text"
              placeholder="Search plans..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm border-b border-[#e5e7eb] focus:border-[#1a5d3b] outline-none transition-colors bg-transparent"
            />
          </div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-[#111827]">Your Plans</h3>
            <span className="text-xs text-[#9ca3af] bg-[#f3f4f6] px-2 py-0.5 rounded-full">{plans.length}</span>
          </div>
          <div className="space-y-1 max-h-[440px] overflow-y-auto scrollbar-thin pr-1">
            {filteredPlans.map((plan) => (
              <button
                key={plan.name}
                onClick={(e) => handlePlanClick(plan.name, e)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 relative overflow-hidden ${
                  selectedPlan === plan.name
                    ? 'bg-[#e8f5ee]'
                    : 'hover:bg-[#f9fafb]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    plan.active ? 'bg-[#22c55e]' : 'bg-[#9ca3af]'
                  }`}></span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${
                      selectedPlan === plan.name ? 'text-[#1a5d3b]' : 'text-[#111827]'
                    }`}>
                      {plan.name}
                    </p>
                    <p className="text-xs text-[#9ca3af]">{plan.requests} requests</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right - Plan Details & Model Pool */}
        <div className="col-span-8 space-y-6">
          {/* Plan Basic Info */}
          <div className="card-surface p-6">
            <h3 className="text-base font-semibold text-[#111827] mb-4">Plan 基本信息</h3>
            <div className="mb-4">
              <h4 className="text-sm font-medium text-[#111827] mb-3">支持的访问点</h4>
              <div className="space-y-2">
                {endpoints.map((ep) => (
                  <div key={ep.path} className="flex items-center gap-3 px-4 py-3 bg-[#f9fafb] rounded-lg">
                    <span className="status-dot status-dot-green"></span>
                    <span className="text-xs font-medium text-[#1a5d3b] bg-[#e8f5ee] px-2 py-0.5 rounded">{ep.protocol}</span>
                    <span className="text-sm font-mono text-[#6b7280]">{ep.path}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mb-4 pt-2">
              <p className="text-xs text-[#9ca3af] mb-1">访问 URL</p>
              <div className="px-4 py-2.5 bg-[#f9fafb] rounded-lg overflow-hidden">
                <p className="text-sm font-mono text-[#374151] truncate">
                  https://api.example.com/{selectedPlan.toLowerCase().replace(/\s+/g, '-')}/v1/chat/completions
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-[#e5e7eb]">
              <div>
                <p className="text-xs text-[#9ca3af] mb-1">虚拟模型名称</p>
                <p className="text-sm font-mono font-medium text-[#111827]">gpt-4o-enterprise</p>
              </div>
              <div>
                <p className="text-xs text-[#9ca3af] mb-1">Plan 名称</p>
                <p className="text-sm font-medium text-[#111827]">{selectedPlan}</p>
              </div>
            </div>
          </div>

          {/* Model Pool */}
          <div className="card-surface p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#111827]">模型池</h3>
              <div className="flex bg-[#f3f4f6] rounded-full p-0.5">
                <button
                  onClick={() => setModeTab('auto')}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                    modeTab === 'auto' ? 'bg-[#1a5d3b] text-white' : 'text-[#6b7280] hover:text-[#374151]'
                  }`}
                >
                  自动降级
                </button>
                <button
                  onClick={() => setModeTab('manual')}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                    modeTab === 'manual' ? 'bg-[#1a5d3b] text-white' : 'text-[#6b7280] hover:text-[#374151]'
                  }`}
                >
                  手动指定
                </button>
              </div>
            </div>
            <div className="space-y-2">
              {models.map((model) => {
                const isSelected = modeTab === 'manual' && selectedModel === model.name
                return (
                  <button
                    key={model.name}
                    onClick={() => modeTab === 'manual' && setSelectedModel(isSelected ? '' : model.name)}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${
                      isSelected
                        ? 'bg-[#e8f5ee] ring-1 ring-[#1a5d3b]'
                        : 'bg-[#f9fafb]'
                    } ${modeTab === 'manual' ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                      isSelected ? 'bg-[#1a5d3b] text-white' : 'bg-[#e5e7eb] text-[#6b7280]'
                    }`}>
                      {model.rank}
                    </div>
                    <span className={`text-sm font-mono font-medium flex-1 text-left ${
                      isSelected ? 'text-[#1a5d3b]' : 'text-[#111827]'
                    }`}>
                      {model.name}
                    </span>
                    <span className={`pill-badge ${
                      model.status === 'normal' ? 'pill-badge-green' : 'pill-badge-yellow'
                    }`}>
                      {model.status === 'normal' ? '正常' : '降级'}
                    </span>
                    {modeTab === 'manual' && (
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        isSelected ? 'border-[#1a5d3b]' : 'border-[#d1d5db]'
                      }`}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-[#1a5d3b]"></div>}
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-2 gap-6">
        {/* Request Log */}
        <div className="card-surface p-6">
          <h3 className="text-base font-semibold text-[#111827] mb-4">最近请求</h3>
          <div className="space-y-3">
            {[
              { time: '2s ago', endpoint: '/v1/chat/completions', status: 200, latency: '120ms' },
              { time: '15s ago', endpoint: '/v1/embeddings', status: 200, latency: '85ms' },
              { time: '1m ago', endpoint: '/v1/chat/completions', status: 429, latency: '—' },
              { time: '3m ago', endpoint: '/v1/messages', status: 200, latency: '210ms' },
            ].map((req, i) => (
              <div key={i} className="flex items-center gap-3 px-3 py-2">
                <span className="text-xs font-mono text-[#9ca3af] w-16 flex-shrink-0">{req.time}</span>
                <span className="text-xs font-mono text-[#6b7280] flex-1 truncate">{req.endpoint}</span>
                <span className={`text-xs font-mono font-medium ${req.status === 200 ? 'text-[#22c55e]' : 'text-[#f59e0b]'}`}>
                  {req.status}
                </span>
                <span className="text-xs font-mono text-[#9ca3af] w-14 text-right">{req.latency}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Health Status - Dark Card */}
        <div className="dark-surface rounded-lg p-6">
          <h3 className="text-base font-semibold text-white mb-4">健康状态</h3>
          <div className="space-y-3">
            {healthModels.map((model) => (
              <div key={model.name + '-health'} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full ${
                    model.status === 'normal' ? 'bg-[#22c55e]' : 'bg-[#f59e0b]'
                  }`}></span>
                  <span className="text-sm font-mono text-white">{model.name}</span>
                </div>
                <span className={`text-xs ${
                  model.status === 'normal' ? 'text-[#9ca3af]' : 'text-[#f59e0b]'
                }`}>
                  {model.status === 'normal' ? `可用 · ${model.latency}` : model.latency}
                </span>
              </div>
            ))}
          </div>
          {/* Animated heartbeat line */}
          <div className="mt-4 h-8 relative overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 400 32" preserveAspectRatio="none">
              <polyline
                fill="none"
                stroke="rgba(34, 197, 94, 0.4)"
                strokeWidth="1"
                points="0,16 40,16 50,16 60,8 70,24 80,16 120,16 130,16 140,6 150,26 160,16 200,16 210,16 220,10 230,22 240,16 280,16 290,16 300,12 310,20 320,16 360,16 400,16"
              >
                <animate
                  attributeName="points"
                  dur="3s"
                  repeatCount="indefinite"
                  values="0,16 40,16 50,16 60,8 70,24 80,16 120,16 130,16 140,6 150,26 160,16 200,16 210,16 220,10 230,22 240,16 280,16 290,16 300,12 310,20 320,16 360,16 400,16;0,16 40,16 55,16 65,12 75,20 85,16 125,16 135,16 145,8 155,24 165,16 205,16 215,16 225,14 235,18 245,16 285,16 295,16 305,10 315,22 325,16 365,16 400,16;0,16 40,16 50,16 60,8 70,24 80,16 120,16 130,16 140,6 150,26 160,16 200,16 210,16 220,10 230,22 240,16 280,16 290,16 300,12 310,20 320,16 360,16 400,16"
                />
              </polyline>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
