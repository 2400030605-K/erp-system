import { NavLink, useLocation } from 'react-router-dom';
import { useAuth, ROLES } from '../context/AuthContext';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: '🏠', roles: 'all' },
  { path: '/students', label: 'Students', icon: '👨‍🎓', roles: [ROLES.ADMIN, ROLES.TEACHER, ROLES.ADMINISTRATOR] },
  { path: '/teachers', label: 'Teachers', icon: '👨‍🏫', roles: [ROLES.ADMIN, ROLES.ADMINISTRATOR] },
  { path: '/attendance', label: 'Attendance', icon: '📋', roles: 'all' },
  { path: '/grades', label: 'Grades', icon: '📝', roles: 'all' },
  { path: '/schedule', label: 'Schedule', icon: '📅', roles: 'all' },
  { path: '/reports', label: 'Reports', icon: '📊', roles: [ROLES.ADMIN, ROLES.ADMINISTRATOR] },
  { path: '/settings', label: 'Settings', icon: '⚙️', roles: [ROLES.ADMIN] },
];

export default function Sidebar({ collapsed, onToggle }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  const visibleItems = NAV_ITEMS.filter(item => {
    if (item.roles === 'all') return true;
    return item.roles.includes(user?.role);
  });

  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, bottom: 0,
      width: collapsed ? '70px' : '260px',
      background: 'var(--bg2)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      transition: 'width 0.3s ease',
      zIndex: 100, overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? '20px 0' : '20px',
        display: 'flex', alignItems: 'center', gap: '12px',
        borderBottom: '1px solid var(--border)',
        justifyContent: collapsed ? 'center' : 'space-between',
        minHeight: '70px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px', height: '38px',
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            borderRadius: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '20px', flexShrink: 0,
          }}>🎓</div>
          {!collapsed && (
            <div>
              <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '16px' }}>ERP</div>
              <div style={{ fontSize: '10px', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>v2.0</div>
            </div>
          )}
        </div>
        {!collapsed && (
          <button onClick={onToggle} className="btn-icon" style={{ flexShrink: 0 }}>◀</button>
        )}
      </div>

      {collapsed && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
          <button onClick={onToggle} className="btn-icon">▶</button>
        </div>
      )}

      {/* User info */}
      {!collapsed && (
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{
            background: 'var(--surface)', borderRadius: '8px',
            padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '10px',
          }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%',
              background: (user?.avatarColor || '#4f8ef7') + '22',
              color: user?.avatarColor || 'var(--accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Syne', fontWeight: 700, fontSize: '13px', flexShrink: 0,
            }}>{user?.avatar}</div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: '13px', fontWeight: 600, fontFamily: 'Syne', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
              <div style={{ fontSize: '11px', color: 'var(--accent)', textTransform: 'capitalize', fontWeight: 600 }}>{user?.role}</div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '12px 0', overflowY: 'auto' }}>
        {visibleItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            title={collapsed ? item.label : ''}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: collapsed ? '12px 0' : '11px 20px',
              margin: '2px 8px', borderRadius: '9px',
              textDecoration: 'none',
              color: isActive ? 'var(--text)' : 'var(--text3)',
              background: isActive ? 'var(--surface2)' : 'transparent',
              borderLeft: isActive && !collapsed ? '3px solid var(--accent)' : '3px solid transparent',
              transition: 'all 0.2s ease',
              justifyContent: collapsed ? 'center' : 'flex-start',
            })}
          >
            <span style={{ fontSize: '18px', flexShrink: 0 }}>{item.icon}</span>
            {!collapsed && (
              <span style={{ fontSize: '14px', fontWeight: 500, fontFamily: 'Syne', whiteSpace: 'nowrap' }}>
                {item.label}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div style={{ padding: '12px 8px', borderTop: '1px solid var(--border)' }}>
        <button
          onClick={logout}
          title={collapsed ? 'Logout' : ''}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: '12px',
            padding: collapsed ? '12px 0' : '11px 12px',
            background: 'transparent', border: 'none', borderRadius: '9px',
            color: 'var(--text3)', cursor: 'pointer', transition: 'all 0.2s ease',
            justifyContent: collapsed ? 'center' : 'flex-start',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.08)'; e.currentTarget.style.color = 'var(--danger)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text3)'; }}
        >
          <span style={{ fontSize: '18px' }}>🚪</span>
          {!collapsed && <span style={{ fontSize: '14px', fontWeight: 500, fontFamily: 'Syne' }}>Logout</span>}
        </button>
      </div>
    </aside>
  );
}