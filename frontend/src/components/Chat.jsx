
import { useEffect, useRef, useState } from 'react'

import {
  SendHorizontal,
  Trash2,
  GraduationCap,
  Sparkles,
  MessageSquare,
  BookOpen,
  ShieldCheck,
  ArrowUp
} from 'lucide-react'

import Message from './Message'

const SUGGESTIONS = [
  {
    icon: BookOpen,
    title: 'Attendance requirements',
    question: 'What is the minimum attendance required?',
    description: 'Understand attendance rules'
  },
  {
    icon: GraduationCap,
    title: 'Examination rules',
    question: 'Summarize the examination rules',
    description: 'Learn about examination policies'
  },
  {
    icon: MessageSquare,
    title: 'Fee refund policy',
    question: 'Explain the fee refund policy',
    description: 'Understand refund procedures'
  },
  {
    icon: ShieldCheck,
    title: 'Scholarship eligibility',
    question: 'What are the scholarship eligibility criteria?',
    description: 'Explore scholarship requirements'
  }
]

function Typing() {
  return (
    <div className="flex items-start gap-3" role="status" aria-label="Assistant is typing">

      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand text-white">
        <GraduationCap size={19} />
      </div>

      <div className="rounded-2xl rounded-tl-md border border-line bg-surface px-4 py-4 shadow-panel">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-muted">
            Thinking
          </span>

          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="dot h-1.5 w-1.5 rounded-full bg-brand"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Chat({ chat, hasDocument }) {
  const { messages, loading, send, clear } = chat

  const [text, setText] = useState('')
  const textareaRef = useRef(null)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end'
    })
  }, [messages, loading])

  const submit = (value = text) => {
    const question = value.trim()

    if (!question || loading || !hasDocument) return

    send(question)
    setText('')

    if (textareaRef.current) {
      textareaRef.current.style.height = '48px'
    }
  }

  const handleInput = (e) => {
    setText(e.target.value)

    e.target.style.height = '48px'
    e.target.style.height = `${Math.min(e.target.scrollHeight, 144)}px`
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <div className="flex h-full min-h-0 flex-col">

      {/* Conversation area */}
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">

        {messages.length === 0 ? (

          /* Welcome screen */
          <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-center py-8">

            <div className="mb-6 flex items-center gap-2">
              <span className="rounded-full border border-brand/20 bg-brand-soft px-3 py-1.5 text-[11px] font-bold text-brand">
                <Sparkles size={12} className="mr-1 inline" />
                YOUR AI COLLEGE ASSISTANT
              </span>
            </div>

            <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/20">
              <GraduationCap size={30} />
            </div>

            <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              What would you like to
              <span className="text-brand"> know today?</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-muted sm:text-base">
              Your intelligent college document assistant. Ask questions,
              explore academic policies, and find information directly
              from your uploaded documents.
            </p>

            {!hasDocument && (
              <div className="mt-6 flex max-w-lg items-start gap-3 rounded-xl border border-line bg-surface p-4">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                  <BookOpen size={18} />
                </div>

                <div>
                  <p className="text-sm font-bold">
                    Upload a document to get started
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Open the document panel and upload your college PDF.
                    The AI will index it for question answering.
                  </p>
                </div>
              </div>
            )}

            {/* Suggestions */}
            <div className="mt-9">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles size={15} className="text-brand" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted">
                  Suggested questions
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {SUGGESTIONS.map((item) => {
                  const Icon = item.icon

                  return (
                    <button
                      key={item.title}
                      disabled={!hasDocument || loading}
                      onClick={() => submit(item.question)}
                      className="group flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 text-left shadow-panel transition hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                        <Icon size={19} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>

                      <ArrowUp
                        size={15}
                        className="rotate-45 text-muted opacity-0 transition group-hover:opacity-100"
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            <p className="mt-8 flex items-center gap-2 text-[11px] text-muted">
              <ShieldCheck size={13} className="text-brand" />
              Answers are grounded in your uploaded document.
            </p>
          </div>

        ) : (

          /* Messages */
          <div className="mx-auto max-w-3xl space-y-6 pb-6">

            <div className="mb-6 flex items-center justify-between border-b border-line pb-4">
              <div>
                <h2 className="text-sm font-extrabold">
                  Conversation
                </h2>
                <p className="mt-1 text-[11px] text-muted">
                  {messages.length} messages
                </p>
              </div>

              <button
                onClick={clear}
                title="Clear conversation"
                aria-label="Clear conversation"
                disabled={loading}
                className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs font-semibold text-muted transition hover:border-bad/40 hover:bg-bad/10 hover:text-bad disabled:opacity-40"
              >
                <Trash2 size={14} />
                <span className="hidden sm:inline">Clear chat</span>
              </button>
            </div>

            {messages.map((message) => (
              <Message
                key={message.id}
                message={message}
              />
            ))}

            {loading && <Typing />}

            <div ref={endRef} />
          </div>
        )}
      </div>

      {/* Composer */}
      <div className="shrink-0 border-t border-line bg-bg px-3 py-4 sm:px-6 sm:py-5">

        <div className="mx-auto max-w-3xl">

          <div className={`flex items-end gap-2 rounded-2xl border bg-surface p-2 shadow-panel transition-all focus-within:border-brand focus-within:shadow-md ${
            !hasDocument || loading
              ? 'opacity-70'
              : ''
          }`}>

            <textarea
              ref={textareaRef}
              value={text}
              rows={1}
              maxLength={1000}
              disabled={!hasDocument || loading}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              placeholder={
                hasDocument
                  ? 'Ask anything about your college document...'
                  : 'Upload a PDF to start chatting'
              }
              aria-label="Your question"
              className="max-h-36 min-h-12 flex-1 resize-none overflow-y-auto bg-transparent px-3 py-3 text-sm leading-6 text-ink outline-none placeholder:text-muted disabled:cursor-not-allowed"
            />

            <button
              onClick={() => submit()}
              disabled={!text.trim() || loading || !hasDocument}
              aria-label="Send message"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-sm transition hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
            >
              {loading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <SendHorizontal size={19} />
              )}
            </button>
          </div>

          <div className="mt-2 flex items-center justify-between px-1">
            <p className="text-[10px] text-muted">
              Enter to send · Shift + Enter for a new line
            </p>

            <p className="text-[10px] text-muted">
              {text.length}/1000
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
