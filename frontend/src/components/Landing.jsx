import {
  ArrowRight,
  Sparkles,
  GraduationCap,
  FileText,
  BrainCircuit,
  Search,
  ShieldCheck,
  Zap,
  MessageSquareText,
  Menu,
  X,
  CheckCircle2,
  Layers3
} from 'lucide-react'

import { useState } from 'react'

export default function Landing({ onLogin, onSignup }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const features = [
    {
      icon: FileText,
      title: 'Smart PDF Processing',
      description:
        'Upload academic documents and automatically extract and organize meaningful information.'
    },
    {
      icon: BrainCircuit,
      title: 'AI-Powered Answers',
      description:
        'Get intelligent answers using Gemini and Retrieval-Augmented Generation.'
    },
    {
      icon: Search,
      title: 'Semantic Search',
      description:
        'Find relevant information from your documents using vector embeddings and FAISS.'
    },
    {
      icon: ShieldCheck,
      title: 'Source-Based Responses',
      description:
        'Explore page references and supporting document extracts behind AI answers.'
    },
    {
      icon: Zap,
      title: 'Fast Information Access',
      description:
        'Reduce manual document searching and get useful information in seconds.'
    },
    {
      icon: MessageSquareText,
      title: 'Natural Conversations',
      description:
        'Ask questions in simple language and receive readable, contextual responses.'
    }
  ]

  const steps = [
    {
      number: '01',
      icon: FileText,
      title: 'Upload Documents',
      description: 'Upload your college PDF documents to the platform.'
    },
    {
      number: '02',
      icon: Layers3,
      title: 'AI Understands',
      description: 'Documents are processed, embedded and indexed for retrieval.'
    },
    {
      number: '03',
      icon: MessageSquareText,
      title: 'Ask Questions',
      description: 'Ask questions and receive answers with document references.'
    }
  ]

  return (
    <div className="h-full overflow-y-auto bg-bg text-ink">
      <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3"
          >
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-white shadow-lg shadow-brand/20">
              <GraduationCap size={25} />
            </div>
            <div className="text-left">
              <p className="text-base font-extrabold tracking-tight">College Assistant</p>
              <p className="text-[10px] font-medium text-muted">AI DOCUMENT INTELLIGENCE</p>
            </div>
          </button>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm font-semibold text-muted hover:text-brand">Features</a>
            <a href="#workflow" className="text-sm font-semibold text-muted hover:text-brand">How it works</a>
            <a href="#about" className="text-sm font-semibold text-muted hover:text-brand">About</a>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={onLogin}
              className="rounded-xl px-4 py-2.5 text-sm font-bold text-muted hover:bg-raised hover:text-ink"
            >
              Log in
            </button>
            <button
              onClick={onSignup}
              className="flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand/20 hover:opacity-90"
            >
              Get Started
              <ArrowRight size={16} />
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            className="rounded-xl border border-line p-2 md:hidden"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-line bg-surface p-5 md:hidden">
            <div className="flex flex-col gap-4">
              <a href="#features" onClick={() => setMenuOpen(false)} className="text-sm font-semibold">Features</a>
              <a href="#workflow" onClick={() => setMenuOpen(false)} className="text-sm font-semibold">How it works</a>
              <a href="#about" onClick={() => setMenuOpen(false)} className="text-sm font-semibold">About</a>
              <button onClick={onLogin} className="rounded-xl border border-line py-3 text-sm font-bold">Log in</button>
              <button onClick={onSignup} className="rounded-xl bg-brand py-3 text-sm font-bold text-white">Get Started</button>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="relative px-5 pb-20 pt-20 sm:px-8 sm:pt-28 lg:pb-28 lg:pt-32">
          <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-brand/10 blur-[100px]" />
          <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-brand/10 blur-[100px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-4 py-2 text-xs font-bold text-brand">
                <Sparkles size={14} />
                INTELLIGENT DOCUMENT ASSISTANT
                <span className="rounded-full bg-brand px-2 py-0.5 text-[9px] text-white">AI</span>
              </div>

              <h1 className="mt-7 text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                Your college knowledge,
                <span className="block text-brand">one conversation</span>
                away.
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
                Stop searching through hundreds of pages. Upload your college documents, ask questions
                naturally, and get intelligent answers powered by AI.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={onSignup}
                  className="flex items-center justify-center gap-3 rounded-xl bg-brand px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-brand/20 transition hover:-translate-y-1 hover:opacity-90"
                >
                  Start Exploring
                  <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => document.getElementById('workflow')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center justify-center gap-3 rounded-xl border border-line bg-surface px-7 py-4 text-sm font-bold transition hover:border-brand hover:bg-raised"
                >
                  Explore Features
                </button>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-muted">
                <span className="flex items-center gap-2"><CheckCircle2 size={15} className="text-ok" />Document-based answers</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={15} className="text-ok" />Intelligent search</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={15} className="text-ok" />Page references</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="absolute -inset-5 rounded-[40px] bg-brand/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl">
                <div className="flex items-center gap-3 border-b border-line px-5 py-4">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">
                    <GraduationCap size={19} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-extrabold">College Assistant</p>
                    <p className="text-[10px] text-muted">AI-powered document chat</p>
                  </div>
                  <span className="flex items-center gap-1.5 text-[10px] font-bold text-ok">
                    <span className="h-2 w-2 rounded-full bg-ok" />Online
                  </span>
                </div>

                <div className="space-y-5 p-5 sm:p-7">
                  <div className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-4 py-3 text-xs leading-6 text-white">
                      What is the minimum attendance required for examinations?
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand text-white">
                      <GraduationCap size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="mb-2 text-xs font-extrabold">AI Assistant</p>
                      <p className="text-xs leading-6 text-muted">
                        According to the uploaded college document, students must satisfy the prescribed
                        minimum attendance requirement to be eligible for examinations.
                      </p>
                      <div className="mt-4 rounded-xl border border-brand/20 bg-brand-soft p-3">
                        <div className="flex items-center gap-2 text-xs font-bold text-brand">
                          <FileText size={14} />Document Reference
                        </div>
                        <p className="mt-2 text-[11px] leading-5 text-muted">
                          Source: Academic Regulations · Page 12
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl border border-line bg-bg p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-muted">Ask anything...</span>
                      <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-white">
                        <ArrowRight size={15} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-line px-5 py-4">
                  {['Gemini AI', 'FAISS', 'RAG Pipeline'].map(tag => (
                    <span key={tag} className="rounded-full bg-raised px-3 py-1.5 text-[10px] font-bold text-muted">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="absolute -right-3 -top-5 flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 shadow-xl sm:-right-7">
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-soft text-brand">
                  <Sparkles size={16} />
                </div>
                <div>
                  <p className="text-xs font-extrabold">Smart AI Search</p>
                  <p className="text-[10px] text-muted">Context-aware answers</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="border-y border-line bg-surface px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand">Powerful capabilities</span>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
                Everything you need to<span className="text-brand"> find answers</span>
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted">
                Transform your static college documents into an intelligent and interactive knowledge assistant.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(feature => {
                const Icon = feature.icon
                return (
                  <div key={feature.title} className="group rounded-2xl border border-line bg-bg p-6 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                      <Icon size={22} />
                    </div>
                    <h3 className="mt-5 text-base font-extrabold">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{feature.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section id="workflow" className="px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand">Simple workflow</span>
              <h2 className="mt-4 text-3xl font-black sm:text-4xl">Three steps. Smarter answers.</h2>
              <p className="mt-4 text-sm text-muted">From document upload to intelligent conversations.</p>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {steps.map(step => {
                const Icon = step.icon
                return (
                  <div key={step.number} className="relative rounded-2xl border border-line bg-surface p-7 shadow-panel">
                    <div className="flex items-center justify-between">
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-soft text-brand">
                        <Icon size={23} />
                      </div>
                      <span className="text-3xl font-black text-brand/20">{step.number}</span>
                    </div>
                    <h3 className="mt-7 text-lg font-extrabold">{step.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{step.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section id="about" className="px-5 pb-24 sm:px-8">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-brand px-6 py-16 text-center text-white sm:px-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border-[50px] border-white/10" />
            <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full border-[60px] border-white/10" />
            <div className="relative mx-auto max-w-2xl">
              <Sparkles size={32} className="mx-auto" />
              <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">Make your college documents smarter.</h2>
              <p className="mt-5 text-sm leading-7 text-white/80">
                Experience a better way to explore academic information using AI-powered document intelligence.
              </p>
              <button
                onClick={onSignup}
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-brand transition hover:-translate-y-1 hover:shadow-xl"
              >
                Get Started Now
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-surface px-5 py-9 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white">
              <GraduationCap size={21} />
            </div>
            <div>
              <p className="text-sm font-extrabold">College Assistant</p>
              <p className="text-[10px] text-muted">AI Document Intelligence</p>
            </div>
          </div>
          <p className="text-center text-xs text-muted">
            © {new Date().getFullYear()} College Assistant. Built with AI.
          </p>
          <button onClick={onLogin} className="text-xs font-bold text-brand hover:underline">
            Access your assistant <ArrowRight size={13} className="ml-1 inline" />
          </button>
        </div>
      </footer>
    </div>
  )
}
