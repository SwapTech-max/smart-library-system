import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useStudentBooks } from '../../hooks/useTransactions'
import { calculateFine } from '../../services/transactionService'

const C = {
  bg: '#0a0a0f', surface: '#111118', border: '#1e1e2e',
  text: '#f1f5f9', muted: '#64748b',
  green: '#4ade80', greenD: '#059669',
  red: '#f87171', yellow: '#fbbf24', violet: '#8b5cf6',
}

function StatCard({ label, value, icon, color }) {
  return (
    <div style={{
      background: C.surface, border: `1px solid ${C.border}`, borderRadius: '16px',
      padding: '22px 24px', transition: 'border-color 0.2s',
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = color}
      onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
    >
      <div style={{ fontSize: '26px', marginBottom: '10px' }}>{icon}</div>
      <div style={{ fontSize: '30px', fontWeight: '800', color, marginBottom: '4px' }}>{value ?? '—'}</div>
      <div style={{ color: C.muted, fontSize: '13px', fontWeight: '500' }}>{label}</div>
    </div>
  )
}

function ActionCard({ title, desc, icon, color, path, navigate: nav, badge }) {
  return (
    <div
      onClick={() => nav(path)}
      style={{
        background: C.surface, border: `1px solid ${C.border}`, borderRadius: '16px',
        padding: '22px 24px', cursor: 'pointer', transition: 'all 0.2s', position: 'relative',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = color
        e.currentTarget.style.background = `${color}12`
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = C.border
        e.currentTarget.style.background = C.surface
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {badge > 0 && (
        <div style={{
          position: 'absolute', top: '16px', right: '16px',
          background: C.red, color: '#fff', fontSize: '11px', fontWeight: '800',
          padding: '2px 8px', borderRadius: '20px',
        }}>{badge}</div>
      )}
      <div style={{ fontSize: '28px', marginBottom: '12px' }}>{icon}</div>
      <div style={{ fontWeight: '700', fontSize: '15px', marginBottom: '6px' }}>{title}</div>
      <div style={{ color: C.muted, fontSize: '13px', lineHeight: '1.5' }}>{desc}</div>
      <div style={{ color, fontSize: '12px', marginTop: '12px', fontWeight: '600' }}>Open →</div>
    </div>
  )
}

export default function StudentDashboard() {
  const { profile, user, signOut } = useAuth()
  const navigate                   = useNavigate()
  const { active, stats, loading } = useStudentBooks(user?.id)

  const today = new Date(); today.setHours(0,0,0,0)
  const overdueBooks = active.filter(t => new Date(t.due_date) < today)

  const statCards = [
    { label: 'Books Borrowed',  value: stats?.borrowed,     icon: '📖', color: C.green },
    { label: 'Due This Week',   value: stats?.dueThisWeek,  icon: '📅', color: C.yellow },
    { label: 'Overdue Books',   value: stats?.overdue,      icon: '⚠️', color: C.red },
    { label: 'Total Fines',     value: stats ? `₹${stats.totalFine}` : '—', icon: '💰', color: C.violet },
  ]

  const actions = [
    { title: 'Browse Books',     desc: 'Search and explore the full book catalog',         icon: '🔍', color: C.green,  path: '/student/browse' },
    { title: 'My Borrowed Books',desc: 'View currently borrowed books and due dates',       icon: '📚', color: C.yellow, path: '/student/my-books', badge: stats?.borrowed },
    { title: 'My Fines',         desc: 'Check outstanding fines and overdue charges',       icon: '💳', color: C.red,    path: '/student/my-fines', badge: stats?.overdue },
  ]

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.text, fontFamily: "'Inter','system-ui',sans-serif" }}>
      {/* Navbar */}
      <nav style={{
        background: 'rgba(17,17,24,0.95)', borderBottom: `1px solid ${C.border}`,
        padding: '0 28px', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: '64px',
        position: 'sticky', top: 0, zIndex: 100, backdropFilter: 'blur(12px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: `linear-gradient(135deg,${C.green},${C.greenD})`, borderRadius: '10px', padding: '8px', fontSize: '18px' }}>📚</div>
          <div>
            <div style={{ fontWeight: '800', fontSize: '16px' }}>Smart Library ERP</div>
            <div style={{ fontSize: '11px', color: C.green, textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '700' }}>Student Portal</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ color: '#9ca3af', fontSize: '14px' }}>👤 {profile?.full_name || 'Student'}</span>
          <button
            onClick={signOut}
            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: C.red, borderRadius: '8px', padding: '8px 16px', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}
          >Sign Out</button>
        </div>
      </nav>

      <div style={{ padding: '40px 28px', maxWidth: '1100px', margin: '0 auto' }}>

        {/* Welcome */}
        <div style={{ marginBottom: '36px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '800', margin: '0 0 8px' }}>
            Hello, {profile?.full_name || 'Student'} 👋
          </h1>
          <p style={{ color: C.muted, fontSize: '15px', margin: 0 }}>
            Browse books, track your borrows and manage your account.
          </p>
        </div>

        {/* Stats */}
        <h2 style={{ fontSize: '12px', fontWeight: '800', color: C.muted, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
          My Account Summary
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '16px', marginBottom: '40px' }}>
          {statCards.map(s => (
            <StatCard key={s.label} {...s} value={loading ? '...' : s.value} />
          ))}
        </div>

        {/* Actions */}
        <h2 style={{ fontSize: '12px', fontWeight: '800', color: C.muted, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
          Quick Access
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '16px', marginBottom: '40px' }}>
          {actions.map(a => <ActionCard key={a.path} {...a} navigate={navigate} />)}
        </div>

        {/* Overdue Alert */}
        {!loading && overdueBooks.length > 0 && (
          <div style={{
            background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.3)',
            borderRadius: '14px', padding: '20px 24px', marginBottom: '28px',
          }}>
            <div style={{ fontWeight: '800', color: C.red, marginBottom: '12px', fontSize: '15px' }}>
              ⚠️ Overdue Books — Please Return Immediately!
            </div>
            {overdueBooks.map(t => {
              const { overdueDays, fine } = calculateFine(t.due_date)
              return (
                <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', background: 'rgba(239,68,68,0.06)', borderRadius: '8px', padding: '10px 14px' }}>
                  <div>
                    <strong>{t.books?.title}</strong>
                    <div style={{ color: C.red, fontSize: '12px' }}>Overdue by {overdueDays} day(s)</div>
                  </div>
                  <div style={{ color: C.red, fontWeight: '800', fontSize: '16px' }}>₹{fine}</div>
                </div>
              )
            })}
          </div>
        )}

        {/* Current Books Preview */}
        {!loading && active.length > 0 && (
          <>
            <h2 style={{ fontSize: '12px', fontWeight: '800', color: C.muted, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
              Currently Borrowed ({active.length})
            </h2>
            <div style={{ display: 'grid', gap: '12px' }}>
              {active.slice(0, 3).map(t => {
                const { overdueDays, fine, isOverdue } = calculateFine(t.due_date)
                const daysLeft = Math.max(0, Math.ceil((new Date(t.due_date) - new Date()) / (1000 * 60 * 60 * 24)))
                return (
                  <div key={t.id} style={{
                    background: C.surface, border: `1px solid ${isOverdue ? 'rgba(239,68,68,0.3)' : C.border}`,
                    borderRadius: '12px', padding: '16px 20px', display: 'flex',
                    justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px',
                  }}>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '15px', marginBottom: '4px' }}>{t.books?.title}</div>
                      <div style={{ color: C.muted, fontSize: '13px' }}>by {t.books?.author} · Due: {t.due_date}</div>
                    </div>
                    {isOverdue
                      ? <span style={{ background: 'rgba(239,68,68,0.15)', color: C.red, padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '700' }}>
                          Overdue {overdueDays}d · ₹{fine} fine
                        </span>
                      : <span style={{ background: 'rgba(74,222,128,0.1)', color: C.green, padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '700' }}>
                          {daysLeft}d left
                        </span>
                    }
                  </div>
                )
              })}
              {active.length > 3 && (
                <button
                  onClick={() => navigate('/student/my-books')}
                  style={{ background: 'transparent', border: `1px solid #2d2d44`, color: '#818cf8', padding: '10px', borderRadius: '10px', cursor: 'pointer', fontWeight: '600', fontSize: '13px' }}
                >
                  View all {active.length} books →
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}