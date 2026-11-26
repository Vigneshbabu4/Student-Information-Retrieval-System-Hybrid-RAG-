import { useRef, useState } from 'react'
import { FileText, UploadCloud, Loader2, AlertCircle, Cpu, Database, Sparkles } from 'lucide-react'
import { errorMessage, uploadPdf } from '../services/api'

export default function DocumentPanel({ status, onUploaded }) {
  const input = useRef(null)
  const [busy, setBusy] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState(null)
  const [drag, setDrag] = useState(false)
  const doc = status?.document

  async function handle(file) {
    if (!file) return
    setError(null); setBusy(true); setProgress(0)
    try { await uploadPdf(file, setProgress); await onUploaded() }
    catch (e) { setError(errorMessage(e)) }
    finally { setBusy(false); if (input.current) input.current.value = '' }
  }

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-line bg-surface p-4 shadow-panel">
        <h2 className="text-sm font-bold">Document</h2>
        {doc ? (
          <div className="mt-3 flex items-start gap-3 rounded-xl bg-brand-soft p-3">
            <FileText size={20} className="mt-0.5 shrink-0 text-brand" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold" title={doc.name}>{doc.name}</p>
              <p className="text-xs text-muted">{doc.pages} pages, {doc.chunks} searchable sections</p>
            </div>
          </div>
        ) : (
          <p className="mt-3 rounded-xl bg-raised p-3 text-sm text-muted">No document yet. Upload a PDF to start asking questions.</p>
        )}

        <button
          type="button"
          onClick={() => input.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files?.[0]) }}
          disabled={busy}
          className={`mt-3 flex w-full flex-col items-center gap-1 rounded-xl border-2 border-dashed px-3 py-5 text-sm font-semibold transition-colors ${drag ? 'border-brand bg-brand-soft' : 'border-line hover:border-brand'} disabled:opacity-60`}
        >
          {busy ? <Loader2 size={20} className="animate-spin text-brand" /> : <UploadCloud size={20} className="text-brand" />}
          {busy ? (progress < 100 ? `Uploading ${progress}%` : 'Reading and indexing the PDF…') : doc ? 'Replace PDF' : 'Choose a PDF'}
          {!busy && <span className="text-xs font-normal text-muted">or drop it here, up to 20 MB</span>}
        </button>
        <input ref={input} type="file" accept="application/pdf,.pdf" className="hidden" onChange={(e) => handle(e.target.files?.[0])} />
        {error && (
          <p role="alert" className="mt-3 flex gap-2 rounded-xl bg-bad/10 p-3 text-sm text-bad"><AlertCircle size={16} className="mt-0.5 shrink-0" />{error}</p>
        )}
      </section>

      <section className="rounded-2xl border border-line bg-surface p-4 shadow-panel">
        <h2 className="text-sm font-bold">How answers are made</h2>
        <ul className="mt-3 space-y-3 text-sm">
          <li className="flex gap-3"><Database size={16} className="mt-0.5 shrink-0 text-brand" /><span><b className="font-semibold">Search:</b> <span className="text-muted">{status?.embedding ?? 'all-MiniLM-L6-v2'} + {status?.vector_db ?? 'FAISS'}</span></span></li>
          <li className="flex gap-3"><Sparkles size={16} className="mt-0.5 shrink-0 text-brand" /><span><b className="font-semibold">Answer:</b> <span className="text-muted">{status?.model ?? 'Gemini'}</span></span></li>
          <li className="flex gap-3"><Cpu size={16} className="mt-0.5 shrink-0 text-brand" /><span className="text-muted">Answers use only text found in your document, with page references.</span></li>
        </ul>
      </section>
    </div>
  )
}
