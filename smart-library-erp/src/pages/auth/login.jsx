import { useState, useEffect } from 'react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { BookOpen, Mail, Lock, Loader2, Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const [email, setEmail]             = useState('')
  const [password, setPassword]       = useState('')
  const [error, setError]             = useState('')
  const [submitting, setSubmitting]   = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const { signIn, profile, loading } = useAuth()
  const navigate  = useNavigate()
  const location  = useLocation()
  const registered = Boolean(location.state?.registered)

  // ── Redirect after login (inside useEffect, never inline) ──
  useEffect(() => {
    if (loading) return        // wait for auth to resolve
    if (!profile) return       // not logged in yet

    console.log('[Login] Profile detected, redirecting. Role:', profile.role)
    if (profile.role === 'SUPER_ADMIN') navigate('/admin/dashboard',    { replace: true })
    else if (profile.role === 'LIBRARIAN') navigate('/librarian/dashboard', { replace: true })
    else navigate('/student/dashboard', { replace: true })
  }, [profile, loading, navigate])

  // ── Validation ─────────────────────────────────────────────
  const validate = () => {
    if (!email.trim())    return 'Email is required.'
    if (!password.trim()) return 'Password is required.'
    return null
  }

  // ── Submit ─────────────────────────────────────────────────
  const handleLogin = async (e) => {
    e.preventDefault()
    const validationError = validate()
    if (validationError) return setError(validationError)

    setSubmitting(true)
    setError('')

    const { error: signInError } = await signIn(email, password)
    if (signInError) {
      setError(signInError.message || 'Invalid email or password.')
      setSubmitting(false)
    }
    // on success: onAuthStateChange fires → profile loads → useEffect above redirects
  }

  // ── Styles ─────────────────────────────────────────────────
  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '10px',
    padding: '11px 14px 11px 40px',
    color: 'white',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0f',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(99,102,241,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99,102,241,0.05) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        zIndex: 0,
      }} />

      {/* Glow */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%',
        transform: 'translateX(-50%)',
        width: '600px', height: '300px',
        background: 'radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%)',
        zIndex: 0, pointerEvents: 'none',
      }} />

      {/* Card */}
      <div style={{
        position: 'relative', zIndex: 10,
        width: '100%', maxWidth: '420px',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(99,102,241,0.2)',
        borderRadius: '20px',
        padding: '40px 36px',
        boxShadow: '0 0 40px rgba(99,102,241,0.1), 0 25px 50px rgba(0,0,0,0.4)',
      }}>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            borderRadius: '12px', padding: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(99,102,241,0.4)',
          }}>
            <BookOpen size={22} color="white" />
          </div>
          <div>
            <div style={{ fontSize: '18px', fontWeight: '700', color: 'white', letterSpacing: '-0.3px' }}>
              Smart Library
            </div>
            <div style={{ fontSize: '11px', color: '#6366f1', letterSpacing: '1px', textTransform: 'uppercase' }}>
              ERP System
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '26px', fontWeight: '700', color: 'white', marginBottom: '6px', margin: 0 }}>
            Welcome back
          </h2>
          <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '6px' }}>
            Sign in to access your library dashboard
          </p>
        </div>

        {/* Success message from register */}
        {registered && (
          <div style={{
            background: 'rgba(34,197,94,0.08)',
            border: '1px solid rgba(34,197,94,0.25)',
            borderRadius: '10px', padding: '12px 14px',
            color: '#4ade80', fontSize: '13px', marginBottom: '20px',
          }}>
            ✓ Account created! Please verify your email then sign in.
          </div>
        )}

        {/* Error */}
        {error && (
          <div style={{
            background: 'rgba(239,68,68,0.08)',
            border: '1px solid rgba(239,68,68,0.25)',
            borderRadius: '10px', padding: '12px 14px',
            color: '#f87171', fontSize: '13px', marginBottom: '20px',
          }}>
            ⚠ {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

          {/* Email */}
          <div>
            <label style={{ color: '#9ca3af', fontSize: '13px', fontWeight: '500', marginBottom: '8px', display: 'block' }}>
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={15} color="#6366f1" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              <input
                id="login-email"
                type="text"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError('') }}
                placeholder="you@college.edu"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(99,102,241,0.5)'}
                onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label style={{ color: '#9ca3af', fontSize: '13px', fontWeight: '500', marginBottom: '8px', display: 'block' }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={15} color="#6366f1" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError('') }}
                placeholder="••••••••"
                style={{ ...inputStyle, paddingRight: '40px' }}
                onFocus={e => e.target.style.borderColor = 'rgba(99,102,241,0.5)'}
                onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              >
                {showPassword
                  ? <EyeOff size={15} color="#6b7280" />
                  : <Eye    size={15} color="#6b7280" />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            id="login-submit"
            type="submit"
            disabled={submitting}
            style={{
              background: submitting ? 'rgba(99,102,241,0.5)' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              border: 'none', borderRadius: '10px', padding: '13px',
              color: 'white', fontSize: '15px', fontWeight: '600',
              cursor: submitting ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              marginTop: '4px',
              boxShadow: submitting ? 'none' : '0 0 20px rgba(99,102,241,0.3)',
              transition: 'all 0.2s',
            }}
          >
            {submitting && <Loader2 size={17} style={{ animation: 'spin 1s linear infinite' }} />}
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Divider */}
        <div style={{ margin: '24px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.06)' }} />
          <span style={{ color: '#4b5563', fontSize: '12px' }}>or</span>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.06)' }} />
        </div>

        {/* Register link */}
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>
            Don&apos;t have an account?{' '}
            <Link to="/register" style={{ color: '#6366f1', fontWeight: '600', textDecoration: 'none' }}>
              Create Account
            </Link>
          </p>
        </div>

        <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
          <p style={{ color: '#4b5563', fontSize: '12px' }}>
            Smart Digital Library ERP • Engineering College
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        input::placeholder { color: #4b5563; }
        select option { background: #1a1a2e; color: white; }
      `}</style>
    </div>
  )
}