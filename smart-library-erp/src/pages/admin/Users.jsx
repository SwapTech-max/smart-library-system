import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'

const S = {
  page: { minHeight: '100vh', background: '#0a0a0f', color: '#f1f5f9', fontFamily: 'sans-serif' },
  nav: { background: '#111118', borderBottom: '1px solid #1e1e2e', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '60px' },
  logo: { display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '700', fontSize: '18px' },
  badge: { background: '#2a0a0a', color: '#f87171', fontSize: '11px', padding: '2px 8px', borderRadius: '4px', fontWeight: '600' },
  backBtn: { background: 'transparent', border: '1px solid #2d2d44', color: '#94a3b8', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' },
  main: { padding: '32px', maxWidth: '1200px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  title: { fontSize: '24px', fontWeight: '700', margin: 0 },
  sub: { color: '#64748b', fontSize: '14px', marginTop: '4px' },
  searchRow: { display: 'flex', gap: '12px', marginBottom: '24px' },
  input: { background: '#111118', border: '1px solid #2d2d44', color: '#f1f5f9', padding: '10px 14px', borderRadius: '8px', fontSize: '14px', outline: 'none', flex: 1 },
  select: { background: '#111118', border: '1px solid #2d2d44', color: '#f1f5f9', padding: '10px 14px', borderRadius: '8px', fontSize: '14px', outline: 'none' },
  table: { width: '100%', borderCollapse: 'collapse', background: '#111118', borderRadius: '12px', overflow: 'hidden' },
  th: { padding: '12px 16px', textAlign: 'left', fontSize: '12px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', borderBottom: '1px solid #1e1e2e', background: '#0f0f1a' },
  td: { padding: '14px 16px', fontSize: '14px', borderBottom: '1px solid #1a1a2e', verticalAlign: 'middle' },
  roleAdmin: { background: '#2a0a0a', color: '#f87171', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600' },
  roleLib: { background: '#1e1e3f', color: '#818cf8', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600' },
  roleStu: { background: '#0f2a1a', color: '#4ade80', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600' },
  empty: { textAlign: 'center', padding: '60px', color: '#64748b' },
  statRow: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', marginBottom: '24px' },
  statCard: { background: '#111118', border: '1px solid #1e1e2e', borderRadius: '12px', padding: '16px 20px' },
  statLabel: { color: '#64748b', fontSize: '13px', marginBottom: '6px' },
  statVal: { fontSize: '24px', fontWeight: '700' },
}

export default function AdminUsers() {
  const navigate = useNavigate()
  const { profile } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')

  useEffect(() => { fetchUsers() }, [])

  async function fetchUsers() {
    setLoading(true)
    const { data } = await supabase.from('users').select('*').order('created_at', { ascending: false })
    setUsers(data || [])
    setLoading(false)
  }

  const filtered = users.filter(u => {
    const q = search.toLowerCase()
    const matchQ = !q || u.full_name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q)
    const matchR = !roleFilter || u.role === roleFilter
    return matchQ && matchR
  })

  const students = users.filter(u => u.role === 'STUDENT').length
  const librarians = users.filter(u => u.role === 'LIBRARIAN').length
  const admins = users.filter(u => u.role === 'SUPER_ADMIN').length

  function roleBadge(role) {
    if (role === 'SUPER_ADMIN') return <span style={S.roleAdmin}>Super Admin</span>
    if (role === 'LIBRARIAN') return <span style={S.roleLib}>Librarian</span>
    return <span style={S.roleStu}>Student</span>
  }

  return (
    <div style={S.page}>
      <nav style={S.nav}>
        <div style={S.logo}>
          <span style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', borderRadius: '8px', padding: '6px', fontSize: '18px' }}>📚</span>
          Smart Library ERP <span style={S.badge}>SUPER ADMIN</span>
        </div>
        <button style={S.backBtn} onClick={() => navigate('/admin/dashboard')}>← Dashboard</button>
      </nav>

      <div style={S.main}>
        <div style={S.header}>
          <div>
            <h1 style={S.title}>Manage Users</h1>
            <p style={S.sub}>{users.length} total users</p>
          </div>
        </div>

        <div style={S.statRow}>
          <div style={S.statCard}><div style={S.statLabel}>Students</div><div style={{ ...S.statVal, color: '#4ade80' }}>{students}</div></div>
          <div style={S.statCard}><div style={S.statLabel}>Librarians</div><div style={{ ...S.statVal, color: '#818cf8' }}>{librarians}</div></div>
          <div style={S.statCard}><div style={S.statLabel}>Admins</div><div style={{ ...S.statVal, color: '#f87171' }}>{admins}</div></div>
        </div>

        <div style={S.searchRow}>
          <input style={S.input} placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)} />
          <select style={S.select} value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
            <option value="">All Roles</option>
            <option value="STUDENT">Students</option>
            <option value="LIBRARIAN">Librarians</option>
            <option value="SUPER_ADMIN">Admins</option>
          </select>
        </div>

        {loading ? <div style={S.empty}>Loading users...</div> : filtered.length === 0 ? <div style={S.empty}>No users found.</div> : (
          <table style={S.table}>
            <thead>
              <tr>{['Name', 'Email', 'Role', 'Branch', 'Year', 'Library ID', 'Joined'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id}
                  onMouseEnter={e => e.currentTarget.style.background = '#13131f'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={S.td}><strong>{u.full_name}</strong></td>
                  <td style={{ ...S.td, color: '#94a3b8' }}>{u.email}</td>
                  <td style={S.td}>{roleBadge(u.role)}</td>
                  <td style={{ ...S.td, color: '#64748b' }}>{u.branch || '—'}</td>
                  <td style={{ ...S.td, color: '#64748b' }}>{u.year ? `Year ${u.year}` : '—'}</td>
                  <td style={{ ...S.td, color: '#64748b' }}>{u.library_id || '—'}</td>
                  <td style={{ ...S.td, color: '#64748b' }}>{new Date(u.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
