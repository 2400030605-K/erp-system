import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const DEMO_CARDS = [
  { role: 'Admin', email: 'admin@edu.com', password: 'admin123', color: '#4f8ef7', icon: '⚙️' },
  { role: 'Teacher', email: 'teacher@edu.com', password: 'teacher123', color: '#7c3aed', icon: '📚' },
  { role: 'Student', email: 'student@edu.com', password: 'student123', color: '#10b981', icon: '🎓' },
  { role: 'Manager', email: 'mgr@edu.com', password: 'mgr123', color: '#f59e0b', icon: '📊' },
];

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTimeout(() => {
      const result = login(form.email, form.password);
      if (!result.success) setError(result.error);
      setLoading(false);
    }, 500);
  };

  const quickLogin = (email, password) => {
    login(email, password);
  };

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg)',
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '20px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background blobs */}
      <div style={{ position: 'absolute', top: '-200px', right: '-200px', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,142,247,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-200px', left: '-200px', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: '460px', animation: 'slideUp 0.3s ease' }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            width: '64px', height: '64px',
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            borderRadius: '16px', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '32px',
            margin: '0 auto 16px', boxShadow: '0 8px 32px rgba(79,142,247,0.3)',
          }}>🎓</div>
          <h1 style={{ fontSize: '28px', fontFamily: 'Syne', marginBottom: '6px' }}>ERP</h1>
          <p style={{ color: 'var(--text3)', fontSize: '14px' }}>Educational Resource Planning System</p>
        </div>

        {/* Login Card */}
        <div className="card" style={{ padding: '32px' }}>
          <h2 style={{ fontSize: '20px', marginBottom: '24px' }}>Sign in to your account</h2>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email" placeholder="Enter your email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password" placeholder="Enter your password"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                required
              />
            </div>

            {error && (
              <div style={{
                background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
                borderRadius: '8px', padding: '10px 14px',
                color: 'var(--danger)', fontSize: '13px',
              }}>⚠️ {error}</div>
            )}

            <button
              type="submit" className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: '15px', marginTop: '4px' }}
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>

        {/* Demo Quick Login */}
        <div style={{ marginTop: '24px' }}>
          <p style={{ textAlign: 'center', color: 'var(--text3)', fontSize: '12px', marginBottom: '12px', fontFamily: 'Syne', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Quick Demo Login
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {DEMO_CARDS.map(({ role, email, password, color, icon }) => (
              <button
                key={role}
                onClick={() => quickLogin(email, password)}
                style={{
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: '10px', padding: '12px 14px',
                  cursor: 'pointer', display: 'flex', alignItems: 'center',
                  gap: '10px', textAlign: 'left', transition: 'var(--transition)',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.background = 'var(--surface2)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--surface)'; }}
              >
                <span style={{ fontSize: '20px' }}>{icon}</span>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', fontFamily: 'Syne', color: color }}>{role}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text3)' }}>{email}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}