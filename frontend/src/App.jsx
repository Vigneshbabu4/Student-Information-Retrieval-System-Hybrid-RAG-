import { useCallback, useEffect, useState } from 'react'
import { GraduationCap, Moon, Sun, PanelLeft, X, WifiOff } from 'lucide-react'
import Chat from './components/Chat'
import DocumentPanel from './components/DocumentPanel'
import { useChat } from './hooks/useChat'
import { errorMessage, getStatus } from './services/api'

export default function App() {
  const [status, setStatus] = useState(null)
  const [offline, setOffline] = useState(null)
  const [panel, setPanel] = useState(false)
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const chat = useChat()

  const refresh = useCallback(async () => {
    try { setStatus(await getStatus()); setOffline(null) } catch (e) { setOffline(errorMessage(e)) }
  }, [])
  useEffect(() => { refresh() }, [refresh])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* storage unavailable */ }
  }, [dark])

  const panelBody = <DocumentPanel status={status} onUploaded={async () => { await refresh(); chat.clear(); setPanel(false) }} />

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-3 border-b border-line bg-surface px-4 py-3 sm:px-6">
        <button onClick={() => setPanel(true)} aria-label="Open document panel" className="rounded-lg p-2 text-muted hover:bg-raised lg:hidden"><PanelLeft size={20} /></button>
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white"><GraduationCap size={20} /></div>
        <p className="flex-1 text-[15px] font-extrabold tracking-tight">College Assistant</p>
        <button onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm font-semibold text-muted hover:text-ink">
          {dark ? <Sun size={16} /> : <Moon size={16} />}<span className="hidden sm:inline">{dark ? 'Light' : 'Dark'}</span>
        </button>
      </header>

      {offline && (
        <div role="alert" className="flex items-center gap-2 bg-bad/10 px-4 py-2 text-sm font-medium text-bad"><WifiOff size={16} />{offline}</div>
      )}

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-80 shrink-0 overflow-y-auto border-r border-line p-5 lg:block">{panelBody}</aside>
        {panel && (
          <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
            <button className="absolute inset-0 bg-black/50" aria-label="Close panel" onClick={() => setPanel(false)} />
            <div className="absolute left-0 top-0 h-full w-80 max-w-[90%] overflow-y-auto bg-bg p-5">
              <button onClick={() => setPanel(false)} aria-label="Close panel" className="mb-3 ml-auto block rounded-lg p-2 text-muted hover:bg-raised"><X size={18} /></button>
              {panelBody}
            </div>
          </div>
        )}
        <main className="min-w-0 flex-1"><Chat chat={chat} hasDocument={!!status?.document} /></main>
      </div>
    </div>
  )
}
