import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PAGE_TITLES = {
  '/dashboard': { title: 'Dashboard', icon: '🏠' },
  '/students': { title: 'Students', icon: '👨‍🎓' },
  '/teachers': { title: 'Teachers', icon: '👨‍🏫' },
  '/attendance': { title: 'Attendance', icon: '📋' },
  '/grades': { title: 'Grades', icon: '📝' },
  '/schedule': { title: 'Schedule', icon: '📅' },
  '/reports': { title: 'Reports', icon: '📊' },
  '/settings': { title: 'Settings', icon: '⚙️' },
};

export default function Header() {
  const { user } = useAuth();
  const location = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);

  const page = PAGE_TITLES[location.pathname] || { title: 'ERP', icon: '🎓' };
  const dateStr = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const notifications = [
    { id: 1, text: 'New student registration request', time: '5 min ago', icon: '👤', unread: true },
    { id: 2, text: 'Grade submission deadline tomorrow', time: '1 hr ago', icon: '⚠️', unread: true },
    { id: 3, text: 'System backup completed', time: '3 hr ago', icon: '✅', unread: false },
    { id: 4, text: 'New message from Prof. Wilson', time: '1 day ago', icon: '💬', unread: false },
  ];
  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header style={{
      height: '70px', background: 'var(--bg2)',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px', position: 'sticky', top: 0, zIndex: 50,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ fontSize: '22px' }}>{page.icon}</span>
        <div>
          <h2 style={{ fontSize: '18px', fontFamily: 'Syne', fontWeight: 700 }}>{page.title}</h2>
          <p style={{ fontSize: '11px', color: 'var(--text3)' }}>{dateStr}</p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Notification Bell */}
        <div style={{ position: 'relative' }}>
          <button className="btn-icon" onClick={() => setNotifOpen(!notifOpen)} style={{ fontSize: '18px', position: 'relative' }}>
            🔔
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute', top: '-4px', right: '-4px',
                background: 'var(--danger)', color: '#fff',
                fontSize: '10px', fontWeight: 700,
                width: '16px', height: '16px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{unreadCount}</span>
            )}
          </button>

          {notifOpen && (
            <div style={{
              position: 'absolute', right: 0, top: '44px',
              width: '300px', background: 'var(--surface)',
              border: '1px solid var(--border2)', borderRadius: '12px',
              overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
              zIndex: 200, animation: 'slideUp 0.15s ease',
            }}>
              <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', fontFamily: 'Syne', fontWeight: 700, fontSize: '14px' }}>
                Notifications
              </div>
              {notifications.map(n => (
                <div key={n.id} style={{
                  padding: '12px 16px', display: 'flex', gap: '10px',
                  borderBottom: '1px solid var(--border)',
                  background: n.unread ? 'rgba(79,142,247,0.04)' : 'transparent',
                  cursor: 'pointer',
                }}>
                  <span style={{ fontSize: '16px' }}>{n.icon}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '13px', color: 'var(--text)' }}>{n.text}</p>
                    <p style={{ fontSize: '11px', color: 'var(--text3)', marginTop: '2px' }}>{n.time}</p>
                  </div>
                  {n.unread && <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--accent)', marginTop: '4px', flexShrink: 0 }} />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User chip */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: '10px', padding: '8px 14px',
        }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '50%',
            background: (user?.avatarColor || '#4f8ef7') + '22',
            color: user?.avatarColor || 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Syne', fontWeight: 700, fontSize: '12px',
          }}>{user?.avatar}</div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 600, fontFamily: 'Syne' }}>{user?.name}</div>
            <div style={{ fontSize: '11px', color: 'var(--text3)', textTransform: 'capitalize' }}>{user?.role}</div>
          </div>
        </div>
      </div>

      {notifOpen && <div style={{ position: 'fixed', inset: 0, zIndex: 100 }} onClick={() => setNotifOpen(false)} />}
    </header>
  );
}