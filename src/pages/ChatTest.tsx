import { useState, useRef, useEffect } from 'react'
import { Play } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

interface ResponseInfo {
  inputTokens: number
  outputTokens: number
  duration: string
  statusCode: number
  statusText: string
}

const initialMessages: Message[] = [
  {
    id: '1',
    role: 'user',
    content: 'Hello! Can you explain what an API key is used for?',
  },
  {
    id: '2',
    role: 'assistant',
    content: 'An API key is a unique identifier used to authenticate and authorize requests to an API. It acts like a password, allowing the service to track usage, apply rate limits, and ensure security.',
  },
]

export default function ChatTest() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [inputValue, setInputValue] = useState('')
  const [isStreaming, setIsStreaming] = useState(true)
  const [selectedPlan, setSelectedPlan] = useState('My Production Plan')
  const [protocol, setProtocol] = useState('OpenAI')
  const [baseUrl, setBaseUrl] = useState('https://api.example.com/my-plan/v1')
  const [model, setModel] = useState('gpt-4o-enterprise')
  const [temperature, setTemperature] = useState('0.7')
  const [maxTokens, setMaxTokens] = useState('4096')
  const [responseInfo, setResponseInfo] = useState<ResponseInfo>({
    inputTokens: 42,
    outputTokens: 128,
    duration: '1.2s',
    statusCode: 200,
    statusText: 'OK',
  })
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I understand your question. An API key serves as a secure token that identifies the calling program, its developer, or the user to a website or application. It helps control access, monitor usage, and protect the API from unauthorized use or abuse.',
      }
      setMessages((prev) => [...prev, aiMessage])
      setResponseInfo({
        inputTokens: Math.floor(Math.random() * 50) + 20,
        outputTokens: Math.floor(Math.random() * 100) + 80,
        duration: (Math.random() * 2 + 0.5).toFixed(1) + 's',
        statusCode: 200,
        statusText: 'OK',
      })
    }, 1000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="h-[calc(100vh-0px)] flex">
      {/* Left Configuration Panel */}
      <div className="w-[400px] bg-white border-r border-[#e5e7eb] p-6 overflow-y-auto scrollbar-thin">
        {/* Target Selection */}
        <div className="mb-6">
          <h3 className="text-base font-semibold text-[#111827] mb-3">目标选择</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-[#9ca3af] mb-1.5">选择 Plan</label>
              <div className="relative">
                <select
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors appearance-none bg-white"
                >
                  <option value="My Production Plan">My Production Plan</option>
                  <option value="Dev Test Plan">Dev Test Plan</option>
                  <option value="Legacy Fallback">Legacy Fallback</option>
                  <option value="Mobile App Plan">Mobile App Plan</option>
                  <option value="Staging Backup">Staging Backup</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-[#9ca3af]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="px-4 py-2.5 bg-[#f9fafb] rounded-lg">
              <p className="text-xs text-[#9ca3af] mb-0.5">渠道商</p>
              <p className="text-sm font-medium text-[#111827]">OpenAI Direct</p>
            </div>
          </div>
        </div>

        {/* API Configuration */}
        <div className="mb-6">
          <h3 className="text-base font-semibold text-[#111827] mb-3">API 配置</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-[#9ca3af] mb-1.5">协议类型</label>
              <div className="relative">
                <select
                  value={protocol}
                  onChange={(e) => setProtocol(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors appearance-none bg-white"
                >
                  <option value="OpenAI">OpenAI</option>
                  <option value="Anthropic">Anthropic</option>
                  <option value="Custom">Custom</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-[#9ca3af]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#9ca3af] mb-1.5">Base URL</label>
                <input
                  type="text"
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm font-mono border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-[#9ca3af] mb-1.5">消息格式</label>
                <div className="relative">
                  <select
                    value={protocol}
                    onChange={(e) => setProtocol(e.target.value)}
                    className="w-full px-4 py-2.5 text-sm border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors appearance-none bg-white"
                  >
                    <option value="OpenAI">OpenAI (/v1/chat/completions)</option>
                    <option value="Anthropic">Claude (/v1/messages)</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-4 h-4 text-[#9ca3af]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Request Parameters */}
        <div>
          <h3 className="text-base font-semibold text-[#111827] mb-3">请求参数</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-[#9ca3af] mb-1.5">Model</label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full px-4 py-2.5 text-sm font-mono border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#9ca3af] mb-1.5">Temperature</label>
                <input
                  type="text"
                  value={temperature}
                  onChange={(e) => setTemperature(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm font-mono border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-[#9ca3af] mb-1.5">Max Tokens</label>
                <input
                  type="text"
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm font-mono border border-[#e5e7eb] rounded-lg focus:border-[#1a5d3b] focus:ring-1 focus:ring-[#1a5d3b] outline-none transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Chat Terminal */}
      <div className="flex-1 flex flex-col bg-[#f9fafb] dot-grid-bg">
        {/* Liquid Glass Header */}
        <div className="liquid-glass px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <h3 className="text-sm font-semibold text-[#111827]">对话</h3>
          <div className="flex bg-white/50 rounded-full p-0.5 backdrop-blur-sm">
            <button
              onClick={() => setIsStreaming(true)}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                isStreaming ? 'bg-[#1a5d3b] text-white' : 'text-[#6b7280] hover:text-[#374151]'
              }`}
            >
              流式
            </button>
            <button
              onClick={() => setIsStreaming(false)}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                !isStreaming ? 'bg-[#1a5d3b] text-white' : 'text-[#6b7280] hover:text-[#374151]'
              }`}
            >
              非流式
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="mr-3 mt-1 flex-shrink-0">
                  <span className="text-xs font-medium text-[#1a5d3b] bg-[#e8f5ee] px-2 py-0.5 rounded">AI</span>
                </div>
              )}
              <div
                className={`max-w-[70%] px-4 py-3 rounded-xl ${
                  msg.role === 'user'
                    ? 'bg-white border border-[#e5e7eb] shadow-sm'
                    : 'bg-transparent'
                }`}
              >
                <p className={`text-sm leading-relaxed ${
                  msg.role === 'user' ? 'text-[#111827]' : 'text-[#374151]'
                }`}>
                  {msg.content}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="px-6 pb-4">
          <div className="flex items-center gap-3 bg-white rounded-xl border border-[#e5e7eb] shadow-sm px-4 py-3">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="输入消息..."
              className="flex-1 text-sm outline-none bg-transparent text-[#111827] placeholder:text-[#9ca3af]"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="w-9 h-9 rounded-lg bg-[#1a5d3b] flex items-center justify-center text-white transition-all hover:bg-[#145030] disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
            >
              <Play className="w-4 h-4 ml-0.5" fill="white" />
            </button>
          </div>
        </div>

        {/* Response Info - Dark Surface */}
        <div className="dark-surface px-6 py-4 mx-6 mb-4 rounded-lg">
          <h4 className="text-sm font-semibold text-white mb-3">响应信息</h4>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-[#9ca3af] mb-1">Token 使用</p>
              <p className="text-sm font-mono text-white">
                输入 <span className="font-semibold">{responseInfo.inputTokens}</span>
                <span className="mx-1.5 text-[#6b7280]">·</span>
                输出 <span className="font-semibold">{responseInfo.outputTokens}</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9ca3af] mb-1">耗时</p>
              <p className="text-sm font-mono text-white font-semibold">{responseInfo.duration}</p>
            </div>
            <div>
              <p className="text-xs text-[#9ca3af] mb-1">状态码</p>
              <span className="pill-badge bg-[#e8f5ee] text-[#1a5d3b] font-mono">
                {responseInfo.statusCode} {responseInfo.statusText}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
