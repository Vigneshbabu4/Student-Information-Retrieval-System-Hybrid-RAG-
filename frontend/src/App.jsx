
import { useCallback, useEffect, useState } from 'react'
import {
  GraduationCap,
  Moon,
  Sun,
  PanelLeft,
  X,
  WifiOff,
  Sparkles
} from 'lucide-react'

import Chat from './components/Chat'
import DocumentPanel from './components/DocumentPanel'
import Landing from './components/Landing'
import Login from './components/Login'
import Signup from './components/Signup'
import { useChat } from './hooks/useChat'
import { errorMessage, getStatus } from './services/api'

export default function App() {
  const [screen, setScreen] = useState('landing')
  const [status, setStatus] = useState(null)
  const [offline, setOffline] = useState(null)
  const [panel, setPanel] = useState(false)

  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('theme')
      return saved
        ? saved === 'dark'
        : window.matchMedia('(prefers-color-scheme: dark)').matches
    } catch {
      return false
    }
  })

  const chat = useChat()

  const refresh = useCallback(async () => {
    try {
      const result = await getStatus()
      setStatus(result)
      setOffline(null)
    } catch (error) {
      setOffline(errorMessage(error))
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)

    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      // Storage unavailable
    }
  }, [dark])

  const handleUpload = async () => {
    await refresh()
    chat.clear()
    setPanel(false)
  }

  const panelBody = (
    <DocumentPanel
      status={status}
      onUploaded={handleUpload}
    />
  )

  if (screen === 'landing') {
    return (
      <Landing
        onLogin={() => setScreen('login')}
        onSignup={() => setScreen('signup')}
      />
    )
  }

  if (screen === 'login') {
    return (
      <Login
        onLogin={() => setScreen('assistant')}
        onSignup={() => setScreen('signup')}
        onBack={() => setScreen('landing')}
      />
    )
  }

  if (screen === 'signup') {
    return (
      <Signup
        onSignup={() => setScreen('assistant')}
        onLogin={() => setScreen('login')}
        onBack={() => setScreen('landing')}
      />
    )
  }

  return (
    <div className="flex h-full flex-col overflow-hidden bg-bg text-ink">

      {/* Header */}
      <header className="z-20 flex h-[68px] shrink-0 items-center gap-3 border-b border-line bg-surface px-4 sm:px-6">

        <button
          onClick={() => setPanel(true)}
          aria-label="Open document panel"
          className="rounded-xl p-2 text-muted transition hover:bg-raised lg:hidden"
        >
          <PanelLeft size={20} />
        </button>

        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-sm">
          <GraduationCap size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[15px] font-extrabold tracking-tight">
            College Assistant
          </h1>
          <p className="hidden text-[11px] text-muted sm:block">
            AI-powered document intelligence
          </p>
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-line bg-raised px-3 py-1.5 sm:flex">
          <span className={`h-2 w-2 rounded-full ${offline ? 'bg-bad' : 'bg-ok'}`} />
          <span className="text-xs font-semibold text-muted">
            {offline ? 'Disconnected' : 'AI Assistant'}
          </span>
        </div>

        <button
          onClick={() => setDark(value => !value)}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          title={dark ? 'Light theme' : 'Dark theme'}
          className="flex h-10 items-center gap-2 rounded-xl border border-line bg-surface px-3 text-muted transition hover:bg-raised hover:text-ink"
        >
          {dark ? <Sun size={17} /> : <Moon size={17} />}
          <span className="hidden text-xs font-semibold sm:inline">
            {dark ? 'Light' : 'Dark'}
          </span>
        </button>
      </header>

      {/* Connection error */}
      {offline && (
        <div
          role="alert"
          className="flex shrink-0 items-center gap-2 border-b border-bad/20 bg-bad/10 px-5 py-2.5 text-sm text-bad"
        >
          <WifiOff size={16} />
          <span className="flex-1">{offline}</span>
          <button
            onClick={refresh}
            className="font-bold underline underline-offset-2"
          >
            Retry
          </button>
        </div>
      )}

      {/* Main layout */}
      <div className="flex min-h-0 flex-1">

        {/* Desktop sidebar */}
        <aside className="hidden w-[320px] shrink-0 overflow-y-auto border-r border-line bg-bg p-5 lg:block">
          {panelBody}
        </aside>

        {/* Mobile sidebar */}
        {panel && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Document panel"
          >
            <button
              className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
              onClick={() => setPanel(false)}
              aria-label="Close document panel"
            />

            <div className="absolute left-0 top-0 flex h-full w-[320px] max-w-[90%] flex-col overflow-y-auto border-r border-line bg-bg p-5 shadow-2xl">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-bold">Document Library</span>
                <button
                  onClick={() => setPanel(false)}
                  aria-label="Close panel"
                  className="rounded-lg p-2 text-muted hover:bg-raised"
                >
                  <X size={18} />
                </button>
              </div>
              {panelBody}
            </div>
          </div>
        )}

        {/* Chat area */}
        <main className="flex min-w-0 flex-1 flex-col">
          <Chat
            chat={chat}
            hasDocument={!!status?.document}
          />
        </main>
      </div>

      {/* Small footer indicator */}
      <div className="hidden h-7 shrink-0 items-center justify-center gap-1.5 border-t border-line bg-surface text-[10px] text-muted sm:flex">
        <Sparkles size={11} />
        Powered by Retrieval-Augmented Generation
      </div>
    </div>
  )
}
