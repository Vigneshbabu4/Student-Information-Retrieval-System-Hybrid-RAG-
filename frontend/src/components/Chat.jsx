import { useEffect, useRef, useState } from 'react'
import { SendHorizonal, Trash2, GraduationCap } from 'lucide-react'
import Message from './Message'

const SUGGESTIONS = [
  'What is the minimum attendance required?',
  'Summarize the examination rules',
  'Explain the fee refund policy',
  'What are the scholarship eligibility criteria?',
]

function Typing() {
  return (
    <div className="flex gap-3" role="status" aria-label="Assistant is typing">
      <div className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand"><GraduationCap size={17} /></div>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-line bg-surface px-4 py-4 shadow-panel">
        {[0, 1, 2].map((i) => <span key={i} className="dot h-2 w-2 rounded-full bg-muted" style={{ animationDelay: `${i * 0.15}s` }} />)}
      </div>
    </div>
  )
}

export default function Chat({ chat, hasDocument }) {
  const { messages, loading, send, clear } = chat
  const [text, setText] = useState('')
  const end = useRef(null)

  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [messages, loading])

  const submit = (value = text) => {
    if (!value.trim() || loading || !hasDocument) return
    send(value); setText('')
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
        {messages.length === 0 ? (
          <div className="mx-auto flex h-full max-w-xl flex-col justify-center">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">What would you like to know from the college document?</h1>
            <p className="mt-3 text-muted">{hasDocument ? 'Pick a question or type your own.' : 'Upload a PDF on the left to begin.'}</p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} disabled={!hasDocument || loading} onClick={() => submit(s)}
                  className="rounded-xl border border-line bg-surface px-4 py-3 text-left text-sm font-semibold shadow-panel transition-colors hover:border-brand disabled:opacity-50">
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-6">
            {messages.map((m) => <Message key={m.id} message={m} />)}
            {loading && <Typing />}
            <div ref={end} />
          </div>
        )}
      </div>

      <div className="border-t border-line bg-bg px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-3xl items-end gap-2">
          <textarea
            value={text} rows={1} maxLength={1000} disabled={!hasDocument}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit() } }}
            placeholder={hasDocument ? 'Ask a question about the document' : 'Upload a PDF first'}
            aria-label="Your question"
            className="max-h-36 min-h-[48px] flex-1 resize-none rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-brand disabled:opacity-60"
          />
          <button onClick={() => submit()} disabled={!text.trim() || loading || !hasDocument} aria-label="Send question"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand text-white transition-opacity disabled:opacity-40">
            <SendHorizonal size={18} />
          </button>
          {messages.length > 0 && (
            <button onClick={clear} aria-label="Clear conversation" title="Clear conversation"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-surface text-muted hover:text-bad"><Trash2 size={18} /></button>
          )}
        </div>
        <p className="mx-auto mt-2 max-w-3xl text-xs text-muted">Enter to send, Shift+Enter for a new line.</p>
      </div>
    </div>
  )
}
