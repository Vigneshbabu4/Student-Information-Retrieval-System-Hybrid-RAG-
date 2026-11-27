import { useState } from 'react'

import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  ArrowLeft,
  ShieldCheck
} from 'lucide-react'

export default function Login({ onLogin, onSignup, onBack }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.')
      return
    }

    onLogin(email, remember)
  }

  return (
    <div className="flex min-h-full overflow-y-auto bg-bg">
      <div className="relative hidden overflow-hidden bg-brand lg:flex lg:w-[48%] lg:flex-col lg:justify-between lg:p-12">
        <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full border-[70px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border-[70px] border-white/10" />

        <button
          onClick={onBack}
          className="relative flex w-fit items-center gap-3 text-left text-white"
        >
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/15">
            <GraduationCap size={25} />
          </div>
          <div>
            <p className="font-extrabold">College Assistant</p>
            <p className="text-[10px] text-white/70">AI DOCUMENT INTELLIGENCE</p>
          </div>
        </button>

        <div className="relative max-w-lg">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-white">
            <Sparkles size={14} />
            WELCOME BACK
          </div>
          <h1 className="text-5xl font-black leading-tight text-white">
            Your knowledge.
            <br />
            Your documents.
            <br />
            Your AI assistant.
          </h1>
          <p className="mt-6 text-base leading-8 text-white/75">
            Continue exploring your college documents with
            intelligent AI-powered conversations.
          </p>
          <div className="mt-10 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
            <ShieldCheck size={25} className="shrink-0 text-white" />
            <p className="text-xs leading-6 text-white/80">
              Get contextual answers with document references
              through an intelligent RAG-powered assistant.
            </p>
          </div>
        </div>

        <p className="relative text-xs text-white/60">
          © {new Date().getFullYear()} College Assistant
        </p>
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between p-5 sm:p-8 lg:justify-end">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-bold text-muted hover:text-brand"
          >
            <ArrowLeft size={15} />
            Back to home
          </button>
          <button
            onClick={onSignup}
            className="text-xs font-bold text-brand hover:underline lg:hidden"
          >
            Create account
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 pb-12 sm:px-10">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-brand text-white">
                <GraduationCap size={25} />
              </div>
              <p className="text-sm font-extrabold">College Assistant</p>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1.5 text-[10px] font-extrabold text-brand">
              <Sparkles size={12} />
              AI DOCUMENT ASSISTANT
            </span>
            <h2 className="mt-6 text-3xl font-black tracking-tight sm:text-4xl">
              Welcome back
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Sign in to continue your intelligent document
              conversations.
            </p>

            <form onSubmit={handleSubmit} className="mt-9 space-y-5">
              <div>
                <label className="mb-2 block text-xs font-bold">Email address</label>
                <div className="flex h-12 items-center gap-3 rounded-xl border border-line bg-surface px-4 transition focus-within:border-brand">
                  <Mail size={17} className="shrink-0 text-muted" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-bold">Password</label>
                </div>
                <div className="flex h-12 items-center gap-3 rounded-xl border border-line bg-surface px-4 transition focus-within:border-brand">
                  <Lock size={17} className="shrink-0 text-muted" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="text-muted hover:text-brand"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-2 text-xs text-muted">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={e => setRemember(e.target.checked)}
                    className="h-4 w-4 accent-[rgb(var(--brand))]"
                  />
                  Remember me
                </label>
                <span className="text-[10px] text-muted">Demo authentication</span>
              </div>

              {error && (
                <p role="alert" className="rounded-xl bg-bad/10 p-3 text-xs font-medium text-bad">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand text-sm font-extrabold text-white shadow-lg shadow-brand/20 transition hover:-translate-y-0.5 hover:opacity-90"
              >
                Sign In
                <ArrowRight size={17} />
              </button>
            </form>

            <div className="my-7 flex items-center gap-3">
              <div className="h-px flex-1 bg-line" />
              <span className="text-[10px] font-semibold text-muted">
                NEW TO COLLEGE ASSISTANT?
              </span>
              <div className="h-px flex-1 bg-line" />
            </div>

            <button
              onClick={onSignup}
              className="h-12 w-full rounded-xl border border-line bg-surface text-sm font-bold transition hover:border-brand hover:bg-brand-soft"
            >
              Create a new account
            </button>
            <p className="mt-8 text-center text-[10px] leading-6 text-muted">
              Demo only: any valid email and password with at least
              6 characters will open the dashboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
