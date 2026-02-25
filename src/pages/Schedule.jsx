import { useState } from 'react';
import { useAuth, ROLES } from '../context/AuthContext';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const TIME_SLOTS = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
];

const INITIAL_SCHEDULE = {
  Monday: [
    { time: '8:00 AM', subject: 'Data Structures', class: 'CS3A', room: 'R101', teacher: 'Prof. Wilson', color: '#4f8ef7' },
    { time: '10:00 AM', subject: 'Algorithms', class: 'CS3B', room: 'R102', teacher: 'Mr. Kumar', color: '#7c3aed' },
    { time: '2:00 PM', subject: 'Database Systems', class: 'CS3A', room: 'Lab-1', teacher: 'Dr. Rao', color: '#10b981' },
  ],
  Tuesday: [
    { time: '9:00 AM', subject: 'Computer Networks', class: 'CS3A', room: 'R103', teacher: 'Prof. Mehta', color: '#f59e0b' },
    { time: '11:00 AM', subject: 'Operating Systems', class: 'CS3B', room: 'R104', teacher: 'Ms. Nair', color: '#06b6d4' },
    { time: '3:00 PM', subject: 'Data Structures Lab', class: 'CS3A', room: 'Lab-2', teacher: 'Prof. Wilson', color: '#4f8ef7' },
  ],
  Wednesday: [
    { time: '8:00 AM', subject: 'Algorithms', class: 'CS3A', room: 'R102', teacher: 'Mr. Kumar', color: '#7c3aed' },
    { time: '10:00 AM', subject: 'Database Systems', class: 'CS3B', room: 'R105', teacher: 'Dr. Rao', color: '#10b981' },
    { time: '1:00 PM', subject: 'Networks Lab', class: 'CS3A', room: 'Lab-3', teacher: 'Prof. Mehta', color: '#f59e0b' },
  ],
  Thursday: [
    { time: '9:00 AM', subject: 'Data Structures', class: 'CS3B', room: 'R101', teacher: 'Prof. Wilson', color: '#4f8ef7' },
    { time: '11:00 AM', subject: 'Operating Systems', class: 'CS3A', room: 'R104', teacher: 'Ms. Nair', color: '#06b6d4' },
    { time: '2:00 PM', subject: 'Software Engineering', class: 'CS3A', room: 'R106', teacher: 'Mr. Kumar', color: '#ef4444' },
  ],
  Friday: [
    { time: '8:00 AM', subject: 'Computer Networks', class: 'CS3B', room: 'R103', teacher: 'Prof. Mehta', color: '#f59e0b' },
    { time: '10:00 AM', subject: 'Project Work', class: 'CS3A', room: 'Lab-1', teacher: 'All Faculty', color: '#7c3aed' },
    { time: '3:00 PM', subject: 'Seminar', class: 'All', room: 'Auditorium', teacher: 'Dr. Chen', color: '#10b981' },
  ],
};

function ScheduleModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    day: 'Monday', time: '8:00 AM',
    subject: '', class: '', room: '',
    teacher: '', color: '#4f8ef7',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>Add Schedule Entry</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="grid-2">
            <div className="form-group">
              <label>Day</label>
              <select value={form.day} onChange={e => set('day', e.target.value)}>
                {DAYS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Time Slot</label>
              <select value={form.time} onChange={e => set('time', e.target.value)}>
                {TIME_SLOTS.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Subject *</label>
            <input
              value={form.subject}
              onChange={e => set('subject', e.target.value)}
              placeholder="Subject name"
            />
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Class</label>
              <input
                value={form.class}
                onChange={e => set('class', e.target.value)}
                placeholder="e.g. CS3A"
              />
            </div>
            <div className="form-group">
              <label>Room</label>
              <input
                value={form.room}
                onChange={e => set('room', e.target.value)}
                placeholder="e.g. R101"
              />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Teacher</label>
              <input
                value={form.teacher}
                onChange={e => set('teacher', e.target.value)}
                placeholder="Teacher name"
              />
            </div>
            <div className="form-group">
              <label>Color</label>
              <input
                type="color"
                value={form.color}
                onChange={e => set('color', e.target.value)}
                style={{ height: '42px', padding: '4px', cursor: 'pointer' }}
              />
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button
            className="btn btn-primary"
            onClick={() => form.subject && onSave(form)}
          >Add Entry</button>
        </div>
      </div>
    </div>
  );
}

export default function Schedule() {
  const { user } = useAuth();
  const [schedule, setSchedule] = useState(INITIAL_SCHEDULE);
  const [view, setView] = useState('week');
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [modal, setModal] = useState(false);

  const canEdit = user?.role === ROLES.ADMIN || user?.role === ROLES.TEACHER;

  const handleSave = (form) => {
    setSchedule(prev => ({
      ...prev,
      [form.day]: [
        ...(prev[form.day] || []),
        form,
      ].sort((a, b) => TIME_SLOTS.indexOf(a.time) - TIME_SLOTS.indexOf(b.time)),
    }));
    setModal(false);
  };

  const handleDelete = (day, idx) => {
    if (window.confirm('Remove this class?')) {
      setSchedule(prev => ({
        ...prev,
        [day]: prev[day].filter((_, i) => i !== idx),
      }));
    }
  };

  return (
    <div className="page-enter">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Schedule</h1>
          <p>Weekly class timetable</p>
        </div>
        {canEdit && (
          <button className="btn btn-primary" onClick={() => setModal(true)}>
            + Add Class
          </button>
        )}
      </div>

      {/* View Toggle + Day Selector */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: '20px',
        flexWrap: 'wrap', gap: '12px',
      }}>
        <div className="tabs" style={{ marginBottom: 0 }}>
          <button
            className={`tab-btn ${view === 'week' ? 'active' : ''}`}
            onClick={() => setView('week')}
          >Week View</button>
          <button
            className={`tab-btn ${view === 'day' ? 'active' : ''}`}
            onClick={() => setView('day')}
          >Day View</button>
        </div>

        {view === 'day' && (
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {DAYS.map(d => (
              <button
                key={d}
                onClick={() => setSelectedDay(d)}
                style={{
                  padding: '6px 14px', borderRadius: '8px',
                  border: `1px solid ${selectedDay === d ? 'var(--accent)' : 'var(--border)'}`,
                  background: selectedDay === d ? 'rgba(79,142,247,0.12)' : 'transparent',
                  color: selectedDay === d ? 'var(--accent)' : 'var(--text3)',
                  cursor: 'pointer', fontSize: '13px',
                  fontFamily: 'Syne', fontWeight: 600,
                  transition: 'all 0.2s ease',
                }}
              >{d.slice(0, 3)}</button>
            ))}
          </div>
        )}
      </div>

      {/* Week View */}
      {view === 'week' && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${DAYS.length}, 1fr)`,
          gap: '14px',
          overflowX: 'auto',
        }}>
          {DAYS.map(day => (
            <div key={day}>
              {/* Day Header */}
              <div style={{
                background: 'var(--surface2)',
                borderRadius: '10px 10px 0 0',
                padding: '12px 14px',
                textAlign: 'center',
                fontFamily: 'Syne', fontWeight: 700, fontSize: '13px',
                borderBottom: '1px solid var(--border)',
              }}>{day}</div>

              {/* Classes */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px 0' }}>
                {(schedule[day] || []).map((entry, i) => (
                  <div
                    key={i}
                    style={{
                      background: entry.color + '18',
                      border: `1px solid ${entry.color}40`,
                      borderLeft: `3px solid ${entry.color}`,
                      borderRadius: '8px',
                      padding: '10px 12px',
                      position: 'relative',
                      transition: 'all 0.2s ease',
                      cursor: 'default',
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.01)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <div style={{ fontSize: '11px', color: 'var(--text3)', marginBottom: '2px', fontFamily: 'Syne' }}>
                      {entry.time}
                    </div>
                    <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '13px', color: entry.color }}>
                      {entry.subject}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text3)', marginTop: '3px' }}>
                      {entry.class} · {entry.room}
                    </div>

                    {/* Delete button */}
                    {canEdit && (
                      <button
                        onClick={() => handleDelete(day, i)}
                        style={{
                          position: 'absolute', top: '6px', right: '6px',
                          background: 'none', border: 'none',
                          color: 'var(--text3)', cursor: 'pointer',
                          fontSize: '14px', lineHeight: 1,
                          opacity: 0, transition: 'opacity 0.15s',
                          padding: '2px 4px',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.opacity = '1';
                          e.currentTarget.style.color = 'var(--danger)';
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.opacity = '0';
                        }}
                      >×</button>
                    )}
                  </div>
                ))}

                {(schedule[day] || []).length === 0 && (
                  <div style={{
                    textAlign: 'center', padding: '20px 10px',
                    color: 'var(--text3)', fontSize: '12px',
                  }}>No classes</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Day View */}
      {view === 'day' && (
        <div className="card">
          <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>
            {selectedDay}'s Schedule
          </h3>

          {(schedule[selectedDay] || []).length === 0 ? (
            <p style={{ color: 'var(--text3)', textAlign: 'center', padding: '40px' }}>
              No classes scheduled for {selectedDay}
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {(schedule[selectedDay] || []).map((entry, i) => (
                <div key={i} style={{ display: 'flex', gap: '20px', alignItems: 'stretch' }}>

                  {/* Time label */}
                  <div style={{
                    width: '80px', flexShrink: 0,
                    fontSize: '12px', color: 'var(--text3)',
                    fontFamily: 'Syne', fontWeight: 600,
                    paddingTop: '14px', textAlign: 'right',
                  }}>{entry.time}</div>

                  {/* Color line */}
                  <div style={{
                    width: '2px', background: entry.color,
                    borderRadius: '1px', flexShrink: 0,
                  }} />

                  {/* Entry card */}
                  <div style={{
                    flex: 1,
                    background: entry.color + '12',
                    border: `1px solid ${entry.color}30`,
                    borderRadius: '10px',
                    padding: '14px 18px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                    <div>
                      <div style={{
                        fontFamily: 'Syne', fontWeight: 700,
                        fontSize: '15px', color: entry.color,
                      }}>{entry.subject}</div>
                      <div style={{ fontSize: '13px', color: 'var(--text3)', marginTop: '4px' }}>
                        👨‍🏫 {entry.teacher} &nbsp;·&nbsp; 🏫 {entry.class} &nbsp;·&nbsp; 📍 {entry.room}
                      </div>
                    </div>
                    {canEdit && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(selectedDay, i)}
                      >Remove</button>
                    )}
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      {modal && (
        <ScheduleModal
          onClose={() => setModal(false)}
          onSave={handleSave}
        />
      )}

    </div>
  );
}