
import { useRef, useState } from 'react'
import {
  FileText,
  UploadCloud,
  Loader2,
  AlertCircle,
  Cpu,
  Database,
  Sparkles,
  CheckCircle2,
  FileUp,
  ShieldCheck
} from 'lucide-react'

import { errorMessage, uploadPdf } from '../services/api'

export default function DocumentPanel({ status, onUploaded }) {
  const input = useRef(null)

  const [busy, setBusy] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState(null)
  const [drag, setDrag] = useState(false)

  const doc = status?.document

  async function handle(file) {
    if (!file || busy) return

    setError(null)

    if (file.type !== 'application/pdf' &&
        !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Please select a valid PDF file.')
      return
    }

    if (file.size > 20 * 1024 * 1024) {
      setError('File size must be less than 20 MB.')
      return
    }

    setBusy(true)
    setProgress(0)

    try {
      await uploadPdf(file, setProgress)
      await onUploaded()
    } catch (e) {
      setError(errorMessage(e))
    } finally {
      setBusy(false)
      if (input.current) input.current.value = ''
    }
  }

  return (
    <div className="space-y-5">

      {/* Document card */}
      <section className="overflow-hidden rounded-2xl border border-line bg-surface shadow-panel">

        <div className="flex items-center justify-between border-b border-line px-4 py-4">
          <div>
            <h2 className="text-sm font-extrabold">Your Documents</h2>
            <p className="mt-1 text-xs text-muted">
              Manage your knowledge source
            </p>
          </div>

          <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-soft text-brand">
            <FileText size={18} />
          </div>
        </div>

        <div className="p-4">

          {doc ? (
            <div className="rounded-xl border border-brand/20 bg-brand-soft p-3">

              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand text-white">
                  <FileText size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-ink" title={doc.name}>
                    {doc.name}
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    PDF Document
                  </p>
                </div>

                <CheckCircle2 size={17} className="shrink-0 text-ok" />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-surface/70 p-2">
                  <p className="text-lg font-extrabold text-ink">
                    {doc.pages}
                  </p>
                  <p className="text-[10px] text-muted">Total pages</p>
                </div>

                <div className="rounded-lg bg-surface/70 p-2">
                  <p className="text-lg font-extrabold text-ink">
                    {doc.chunks}
                  </p>
                  <p className="text-[10px] text-muted">Searchable chunks</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-raised px-4 py-6 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-surface text-muted">
                <FileUp size={23} />
              </div>

              <p className="mt-3 text-sm font-bold">
                No document uploaded
              </p>

              <p className="mt-1 text-xs leading-relaxed text-muted">
                Upload your college PDF to start asking questions.
              </p>
            </div>
          )}

          {/* Upload area */}
          <div
            onDragOver={(e) => {
              e.preventDefault()
              if (!busy) setDrag(true)
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setDrag(false)
              }
            }}
            onDrop={(e) => {
              e.preventDefault()
              setDrag(false)
              handle(e.dataTransfer.files?.[0])
            }}
            onClick={() => !busy && input.current?.click()}
            className={`upload-area mt-4 cursor-pointer rounded-xl border-2 border-dashed p-5 text-center ${
              drag
                ? 'border-brand bg-brand-soft'
                : 'border-line bg-bg hover:border-brand hover:bg-brand-soft/40'
            } ${busy ? 'cursor-wait opacity-70' : ''}`}
          >
            <input
              ref={input}
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => handle(e.target.files?.[0])}
            />

            <div className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand">
              {busy ? (
                <Loader2 size={22} className="animate-spin" />
              ) : (
                <UploadCloud size={22} />
              )}
            </div>

            <p className="mt-3 text-sm font-bold">
              {busy
                ? progress < 100
                  ? `Uploading ${progress}%`
                  : 'Processing your document...'
                : doc
                  ? 'Replace PDF document'
                  : 'Click to upload PDF'}
            </p>

            <p className="mt-1 text-xs text-muted">
              {!busy && 'Drag and drop your file here'}
            </p>

            {!busy && (
              <p className="mt-2 text-[10px] text-muted">
                PDF format · Maximum size 20 MB
              </p>
            )}

            {busy && (
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-raised">
                <div
                  className="h-full rounded-full bg-brand transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="mt-3 flex items-start gap-2 rounded-xl bg-bad/10 p-3 text-xs leading-relaxed text-bad"
            >
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-muted">
            <ShieldCheck size={13} />
            Your document is processed by the RAG pipeline
          </div>
        </div>
      </section>

      {/* RAG pipeline card */}
      <section className="rounded-2xl border border-line bg-surface p-4 shadow-panel">

        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-soft text-brand">
            <Sparkles size={18} />
          </div>

          <div>
            <h2 className="text-sm font-extrabold">
              AI Architecture
            </h2>
            <p className="text-[11px] text-muted">
              Your RAG technology stack
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-4">

          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-raised text-brand">
              <Database size={17} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold">Vector Database</p>
              <p className="mt-0.5 text-xs text-muted">
                {status?.vector_db ?? 'FAISS'}
              </p>
            </div>

            <span className="h-2 w-2 rounded-full bg-ok" />
          </div>

          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-raised text-brand">
              <Cpu size={17} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold">Embedding Model</p>
              <p className="mt-0.5 truncate text-xs text-muted">
                {status?.embedding ?? 'all-MiniLM-L6-v2'}
              </p>
            </div>

            <span className="h-2 w-2 rounded-full bg-ok" />
          </div>

          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-raised text-brand">
              <Sparkles size={17} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold">Language Model</p>
              <p className="mt-0.5 text-xs text-muted">
                {status?.model ?? 'Gemini'}
              </p>
            </div>

            <span className="h-2 w-2 rounded-full bg-ok" />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="rounded-2xl border border-line bg-surface p-4 shadow-panel">
        <h2 className="text-sm font-extrabold">
          How it works
        </h2>

        <div className="mt-4 space-y-3">
          {[
            ['01', 'Upload PDF', 'Extract document content'],
            ['02', 'Vector Search', 'Find relevant information'],
            ['03', 'AI Generation', 'Generate grounded answers']
          ].map(([number, title, description]) => (
            <div key={number} className="flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-soft text-xs font-extrabold text-brand">
                {number}
              </span>

              <div>
                <p className="text-xs font-bold">{title}</p>
                <p className="mt-0.5 text-[11px] text-muted">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
