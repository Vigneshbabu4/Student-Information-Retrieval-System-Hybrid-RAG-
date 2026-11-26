import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ChevronDown, GraduationCap, Copy, Check } from 'lucide-react'

function Sources({ sources }) {
  const [open, setOpen] = useState(false)
  if (!sources?.length) return null
  const pages = [...new Set(sources.map((s) => s.page))].sort((a, b) => a - b)
  return (
    <div className="mt-3 border-t border-line pt-3">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center gap-2 text-xs font-semibold text-muted hover:text-ink">
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        Sources from page{pages.length > 1 ? 's' : ''} {pages.join(', ')}
      </button>
      {open && (
        <ul className="mt-3 space-y-2">
          {sources.map((s, i) => (
            <li key={i} className="rounded-xl bg-raised p-3 text-xs leading-relaxed">
              <p className="mb-1 font-semibold">Page {s.page}</p>
              <p className="whitespace-pre-wrap text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Message({ message }) {
  const [copied, setCopied] = useState(false)
  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-brand px-4 py-3 text-sm font-medium text-white sm:max-w-[70%]">{message.content}</p>
      </div>
    )
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(message.content); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* clipboard blocked */ }
  }
  return (
    <div className="flex gap-3">
      <div className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand"><GraduationCap size={17} /></div>
      <div className={`min-w-0 max-w-[90%] rounded-2xl rounded-tl-md border bg-surface p-4 shadow-panel sm:max-w-[80%] ${message.error ? 'border-bad/40' : 'border-line'}`}>
        <div className={`prose prose-sm max-w-none dark:prose-invert prose-p:leading-relaxed prose-th:text-left ${message.error ? 'text-bad' : ''}`}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
        </div>
        <Sources sources={message.sources} />
        {!message.error && (
          <button onClick={copy} className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-ink">
            {copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy answer'}
          </button>
        )}
      </div>
    </div>
  )
}
