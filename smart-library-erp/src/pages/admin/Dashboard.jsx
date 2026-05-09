import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useAdminStats } from '../../hooks/useTransactions'
import { useBooks } from '../../hooks/useBooks'

const C = {
  bg: '#0a0a0f', surface: '#111118', surface2: '#0f0f1a',
  border: '#1e1e2e', border2: '#2d2d44', text: '#f1f5f9',
  muted: '#64748b', accent: '#6366f1', accentD: '#8b5cf6',
  green: '#4ade80', red: '#f87171', yellow: '#fbbf24', cyan: '#06b6d4',
}

function StatCard({ label, value, icon, color, sub }) {
  return (
    <div style={{
      background: C.surface, border: `1px solid ${C.border}`, borderRadius: '16px',
      padding: '22px 24px', transition: 'border-color 0.2s, transform 0.2s',
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'translateY(0)' }}
    >
      <div style={{ fontSize: '28px', marginBottom: '12px' }}>{icon}</div>
      <div style={{ fontSize: '30px', fontWeight: '800', color, marginBottom: '4px' }}>
        {value ?? '—'}
      </div>
      <div style={{ color: C.muted, fontSize: '13px', fontWeight: '500' }}>{label}</div>
      {sub && <div style={{ color: '#475569', fontSize: '12px', marginTop: '4px' }}>{sub}</div>}
    </div>
  )
}

function ActionCard({ title, desc, icon, color, path, navigate }) {
  return (
    <div
      onClick={() => navigate(path)}
      style={{
        background: C.surface, border: `1px solid ${C.border}`, borderRadius: '16px',
        padding: '22px 24px', cursor: 'pointer', transition: 'all 0.2s',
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
      <div style={{ fontSize: '28px', marginBottom: '12px' }}>{icon}</div>
      <div style={{ fontWeight: '700', fontSize: '15px', marginBottom: '6px' }}>{title}</div>
      <div style={{ color: C.muted, fontSize: '13px', lineHeight: '1.5' }}>{desc}</div>
      <div style={{ color, fontSize: '12px', marginTop: '12px', fontWeight: '600' }}>Open →</div>
    </div>
  )
}

export default function AdminDashboard() {
  const { profile, signOut } = useAuth()
  const navigate             = useNavigate()
  const { stats, loading: statsLoading } = useAdminStats()
  const { stats: bookStats } = useBooks()

  const statCards = [
    { label: 'Total Book Titles', value: stats?.totalTitles, icon: '📖', color: C.accent, sub: `${stats?.totalCopies ?? '—'} total copies` },
    { label: 'Books Issued',      value: stats?.issuedCopies, icon: '📤', color: C.yellow, sub: `${stats?.availableCopies ?? '—'} available` },
    { label: 'Total Students',    value: stats?.totalStudents, icon: '🎓', color: C.cyan },
    { label: 'Total Librarians',  value: stats?.totalLibrarians, icon: '👨‍💼', color: C.accentD },
    { label: 'Total Transactions', value: stats?.totalTxns, icon: '📋', color: '#10b981' },
    { label: 'Overdue Books',     value: stats?.overdueCount, icon: '⚠️', color: C.red, sub: 'Needs attention' },
    { label: 'Fines Collected',   value: stats ? `₹${stats.totalFine}` : '—', icon: '💰', color: '#f59e0b' },
  ]

  const actions = [
    { title: 'Manage Books',      desc: 'Add, edit, delete books and track inventory', icon: '📚', color: C.accent,  path: '/admin/books' },
    { title: 'All Transactions',  desc: 'View complete borrow/return transaction log',  icon: '📋', color: '#10b981', path: '/admin/transactions' },
    { title: 'Manage Users',      desc: 'View and manage librarians and students',       icon: '👥', color: C.cyan,    path: '/admin/users' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.text, fontFamily: "'Inter','system-ui',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
      `}</style>

      {/* Navbar */}
      <nav style={{
        background: 'rgba(17,17,24,0.95)', borderBottom: `1px solid ${C.border}`,
        padding: '0 28px', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: '64px',
        position: 'sticky', top: 0, zIndex: 100, backdropFilter: 'blur(12px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', borderRadius: '10px', padding: '8px', fontSize: '18px' }}>📚</div>
          <div>
            <div style={{ fontWeight: '800', fontSize: '16px' }}>Smart Library ERP</div>
            <div style={{ fontSize: '11px', color: C.accent, textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '700' }}>Super Admin Panel</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ color: '#9ca3af', fontSize: '14px' }}>👤 {profile?.full_name || 'Admin'}</span>
          <button
            onClick={signOut}
            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: C.red, borderRadius: '8px', padding: '8px 16px', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}
          >Sign Out</button>
        </div>
      </nav>

      {/* Content */}
      <div style={{ padding: '40px 28px', maxWidth: '1280px', margin: '0 auto' }}>

        {/* Welcome */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '800', margin: '0 0 8px' }}>
            Welcome back, {profile?.full_name || 'Admin'} 👋
          </h1>
          <p style={{ color: C.muted, fontSize: '15px', margin: 0 }}>
            Full control over the Smart Library platform. Here's today's overview.
          </p>
        </div>

        {/* Stats Grid */}
        <h2 style={{ fontSize: '12px', fontWeight: '800', color: C.muted, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
          Platform Overview
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '16px', marginBottom: '48px' }}>
          {statCards.map(s => (
            <StatCard key={s.label} {...s} value={statsLoading ? '...' : s.value} />
          ))}
        </div>

        {/* Quick Actions */}
        <h2 style={{ fontSize: '12px', fontWeight: '800', color: C.muted, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
          Quick Actions
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '16px' }}>
          {actions.map(a => <ActionCard key={a.path} {...a} navigate={navigate} />)}
        </div>

        {/* Overdue alert */}
        {stats && stats.overdueCount > 0 && (
          <div style={{
            marginTop: '32px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.3)',
            borderRadius: '14px', padding: '18px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '24px' }}>🚨</span>
              <div>
                <div style={{ fontWeight: '700', color: C.red, marginBottom: '2px' }}>
                  {stats.overdueCount} Overdue Book{stats.overdueCount > 1 ? 's' : ''}
                </div>
                <div style={{ color: '#94a3b8', fontSize: '13px' }}>Students have books past their due date.</div>
              </div>
            </div>
            <button
              onClick={() => navigate('/admin/transactions')}
              style={{ background: C.red, color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', fontSize: '13px' }}
            >View Overdue</button>
          </div>
        )}
      </div>
    </div>
  )
}