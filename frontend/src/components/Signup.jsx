import { useState } from 'react'

import {
  GraduationCap,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2
} from 'lucide-react'

export default function Signup({ onSignup, onLogin, onBack }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [terms, setTerms] = useState(true)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Please complete all required fields.')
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

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (!terms) {
      setError('Please accept the terms to continue.')
      return
    }

    onSignup(name.trim(), email.trim())
  }

  return (
    <div className="flex min-h-full overflow-y-auto bg-bg">
      <div className="relative hidden overflow-hidden bg-brand p-12 lg:flex lg:w-[48%] lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-36 top-10 h-96 w-96 rounded-full border-[70px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border-[70px] border-white/10" />

        <button
          onClick={onBack}
          className="relative flex w-fit items-center gap-3 text-white"
        >
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/15">
            <GraduationCap size={25} />
          </div>
          <div className="text-left">
            <p className="font-extrabold">College Assistant</p>
            <p className="text-[10px] text-white/70">AI DOCUMENT INTELLIGENCE</p>
          </div>
        </button>

        <div className="relative max-w-lg">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-white">
            <Sparkles size={14} />
            GET STARTED
          </span>
          <h1 className="mt-7 text-5xl font-black leading-tight text-white">
            Discover a smarter
            way to learn.
          </h1>
          <p className="mt-6 text-base leading-8 text-white/75">
            Create your account and transform your college
            documents into an intelligent knowledge assistant.
          </p>
          <div className="mt-10 space-y-5">
            {[
              'Upload and explore academic documents',
              'Ask questions using natural language',
              'Get answers with relevant page references'
            ].map(item => (
              <div key={item} className="flex items-center gap-3 text-sm font-semibold text-white/90">
                <CheckCircle2 size={18} />
                {item}
              </div>
            ))}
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
            onClick={onLogin}
            className="text-xs font-bold text-brand hover:underline lg:hidden"
          >
            Sign in
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 pb-10 sm:px-10">
          <div className="w-full max-w-md">
            <div className="mb-6 lg:hidden">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand text-white">
                <GraduationCap size={25} />
              </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1.5 text-[10px] font-extrabold text-brand">
              <Sparkles size={12} />
              CREATE YOUR ACCOUNT
            </span>
            <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
              Get started
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Create an account to experience intelligent
              document conversations.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div>
                <label className="mb-2 block text-xs font-bold">Full name</label>
                <div className="flex h-11 items-center gap-3 rounded-xl border border-line bg-surface px-4 focus-within:border-brand">
                  <User size={16} className="shrink-0 text-muted" />
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold">Email address</label>
                <div className="flex h-11 items-center gap-3 rounded-xl border border-line bg-surface px-4 focus-within:border-brand">
                  <Mail size={16} className="shrink-0 text-muted" />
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
                <label className="mb-2 block text-xs font-bold">Password</label>
                <div className="flex h-11 items-center gap-3 rounded-xl border border-line bg-surface px-4 focus-within:border-brand">
                  <Lock size={16} className="shrink-0 text-muted" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                    className="text-muted hover:text-brand"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <p className="mt-1.5 text-[10px] text-muted">Use at least 6 characters.</p>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold">Confirm password</label>
                <div className="flex h-11 items-center gap-3 rounded-xl border border-line bg-surface px-4 focus-within:border-brand">
                  <Lock size={16} className="shrink-0 text-muted" />
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    aria-label="Toggle confirm password visibility"
                    className="text-muted hover:text-brand"
                  >
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-muted">
                <input
                  type="checkbox"
                  checked={terms}
                  onChange={e => setTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[rgb(var(--brand))]"
                />
                <span>
                  I agree to the demo terms and understand
                  that this application currently uses
                  frontend-only authentication.
                </span>
              </label>

              {error && (
                <p role="alert" className="rounded-xl bg-bad/10 p-3 text-xs font-medium text-bad">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand text-sm font-extrabold text-white shadow-lg shadow-brand/20 transition hover:-translate-y-0.5 hover:opacity-90"
              >
                Create Account
                <ArrowRight size={17} />
              </button>
            </form>

            <div className="mt-6 text-center text-xs text-muted">
              Already have an account?{' '}
              <button
                onClick={onLogin}
                className="font-extrabold text-brand hover:underline"
              >
                Sign in
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
