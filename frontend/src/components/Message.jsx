
import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import {
  ChevronDown,
  GraduationCap,
  Copy,
  Check,
  FileText,
  User
} from 'lucide-react'

function Sources({ sources }) {
  const [open, setOpen] = useState(false)

  if (!sources?.length) return null

  const pages = [
    ...new Set(
      sources
        .map(s => s.page)
        .filter(page => page !== undefined && page !== null)
    )
  ].sort((a, b) => a - b)

  return (
    <div className="mt-4 border-t border-line pt-3">

      <button
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
        className="flex w-full items-center gap-2 rounded-lg py-1 text-left text-xs font-bold text-muted transition hover:text-brand"
      >
        <FileText size={14} className="text-brand" />

        <span className="flex-1">
          Sources ({sources.length})
          {pages.length > 0 && (
            <span className="ml-1 font-normal">
              · Pages {pages.join(', ')}
            </span>
          )}
        </span>

        <ChevronDown
          size={15}
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="mt-3 space-y-2">
          {sources.map((source, index) => (
            <div
              key={index}
              className="rounded-xl border border-line bg-raised p-3"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-lg bg-brand-soft text-brand">
                  <FileText size={13} />
                </span>

                <span className="text-xs font-bold">
                  Page {source.page ?? 'Unknown'}
                </span>

                <span className="ml-auto text-[10px] text-muted">
                  Reference {index + 1}
                </span>
              </div>

              <p className="whitespace-pre-wrap text-xs leading-relaxed text-muted">
                {source.text}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Message({ message }) {
  const [copied, setCopied] = useState(false)

  const isUser = message.role === 'user'

  async function copy() {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard unavailable
    }
  }

  if (isUser) {
    return (
      <div className="flex justify-end gap-3">

        <div className="max-w-[88%] sm:max-w-[75%]">
          <div className="rounded-2xl rounded-br-md bg-brand px-4 py-3 text-sm leading-7 text-white shadow-sm">
            <p className="whitespace-pre-wrap break-words">
              {message.content}
            </p>
          </div>
        </div>

        <div className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-raised text-muted">
          <User size={16} />
        </div>
      </div>
    )
  }

  return (
    <div className="group flex items-start gap-3">

      {/* Assistant icon */}
      <div className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-sm">
        <GraduationCap size={19} />
      </div>

      {/* Message content */}
      <div className={`min-w-0 max-w-[92%] flex-1 rounded-2xl rounded-tl-md border bg-surface p-4 shadow-panel sm:max-w-[85%] ${
        message.error
          ? 'border-bad/40'
          : 'border-line'
      }`}>

        <div className="mb-3 flex items-center gap-2">
          <span className="text-xs font-extrabold">
            College Assistant
          </span>

          <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[9px] font-bold text-brand">
            AI
          </span>
        </div>

        <div
          className={`prose prose-sm max-w-none break-words dark:prose-invert
            prose-headings:font-bold
            prose-headings:tracking-tight
            prose-p:leading-7
            prose-a:text-brand
            prose-li:leading-7
            prose-blockquote:border-brand
            prose-th:bg-raised
            prose-th:px-3
            prose-td:px-3
            prose-td:py-2
            prose-table:text-sm
            prose-pre:overflow-x-auto
            prose-pre:rounded-xl
            prose-pre:bg-raised
            prose-code:text-brand
            prose-strong:text-ink
            ${message.error ? 'text-bad' : ''}`}
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
          >
            {message.content}
          </ReactMarkdown>
        </div>

        <Sources sources={message.sources} />

        {!message.error && (
          <div className="mt-3 flex items-center border-t border-line pt-3">
            <button
              onClick={copy}
              className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-muted transition hover:bg-raised hover:text-brand"
              aria-label="Copy answer"
            >
              {copied ? (
                <Check size={14} className="text-ok" />
              ) : (
                <Copy size={14} />
              )}

              {copied ? 'Copied' : 'Copy answer'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
