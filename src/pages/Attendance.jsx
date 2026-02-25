import { useState } from 'react';
import { useAuth, ROLES } from '../context/AuthContext';

const CLASSES = [
  'CS3A - Data Structures',
  'CS3B - Algorithms',
  'EE2A - Circuit Theory',
  'ME4A - Thermodynamics',
  'BA1A - Business Communication',
];

const STUDENTS_BY_CLASS = {
  'CS3A - Data Structures': [
    { id: 1, name: 'Priya Sharma', rollNo: 'CS2021001' },
    { id: 2, name: 'Rahul Verma', rollNo: 'CS2021002' },
    { id: 3, name: 'Arjun Singh', rollNo: 'CS2021003' },
    { id: 4, name: 'Kavya Reddy', rollNo: 'CS2021004' },
    { id: 5, name: 'Nikhil Gupta', rollNo: 'CS2021005' },
  ],
  'CS3B - Algorithms': [
    { id: 6, name: 'Neha Patel', rollNo: 'CS2021006' },
    { id: 7, name: 'Rohit Sharma', rollNo: 'CS2021007' },
    { id: 8, name: 'Divya Nair', rollNo: 'CS2021008' },
  ],
  'EE2A - Circuit Theory': [
    { id: 9, name: 'Aisha Khan', rollNo: 'EE2022001' },
    { id: 10, name: 'Vikram Rao', rollNo: 'EE2022002' },
    { id: 11, name: 'Pooja Singh', rollNo: 'EE2022003' },
  ],
  'ME4A - Thermodynamics': [
    { id: 12, name: 'Dev Patel', rollNo: 'ME2020001' },
    { id: 13, name: 'Sana Mirza', rollNo: 'ME2020002' },
  ],
  'BA1A - Business Communication': [
    { id: 14, name: 'Sneha Reddy', rollNo: 'BA2023001' },
    { id: 15, name: 'Raj Verma', rollNo: 'BA2023002' },
    { id: 16, name: 'Anjali Menon', rollNo: 'BA2023003' },
    { id: 17, name: 'Tanvi Shah', rollNo: 'BA2023004' },
  ],
};

const HISTORY_DATA = [
  { date: '2025-02-20', class: 'CS3A - Data Structures', present: 4, absent: 1, total: 5 },
  { date: '2025-02-19', class: 'CS3B - Algorithms', present: 3, absent: 0, total: 3 },
  { date: '2025-02-18', class: 'EE2A - Circuit Theory', present: 2, absent: 1, total: 3 },
  { date: '2025-02-17', class: 'CS3A - Data Structures', present: 5, absent: 0, total: 5 },
  { date: '2025-02-14', class: 'ME4A - Thermodynamics', present: 1, absent: 1, total: 2 },
];

const MY_ATTENDANCE = [
  { subject: 'Data Structures', present: 38, total: 42, percent: 90 },
  { subject: 'Algorithms', present: 30, total: 40, percent: 75 },
  { subject: 'Database Systems', present: 35, total: 38, percent: 92 },
  { subject: 'Computer Networks', present: 28, total: 36, percent: 78 },
  { subject: 'Operating Systems', present: 32, total: 40, percent: 80 },
];

export default function Attendance() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('mark');
  const [selectedClass, setSelectedClass] = useState(CLASSES[0]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));
  const [attendance, setAttendance] = useState({});
  const [saved, setSaved] = useState(false);

  const isStudent = user?.role === ROLES.STUDENT;
  const students = STUDENTS_BY_CLASS[selectedClass] || [];

  const presentCount = students.filter(s => attendance[s.id] === 'present').length;
  const absentCount = students.filter(s => attendance[s.id] === 'absent').length;
  const unmarkedCount = students.filter(s => !attendance[s.id]).length;

  const markAll = (status) => {
    const all = {};
    students.forEach(s => { all[s.id] = status; });
    setAttendance(all);
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  // Student View
  if (isStudent) {
    return (
      <div className="page-enter">
        <div className="page-header">
          <div>
            <h1>My Attendance</h1>
            <p>Track your attendance across all subjects</p>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '28px' }}>
          <div className="stat-card cyan">
            <div className="stat-icon cyan">📋</div>
            <div className="stat-number">83%</div>
            <div className="stat-label">Overall Attendance</div>
          </div>
          <div className="stat-card green">
            <div className="stat-icon green">✅</div>
            <div className="stat-number">163</div>
            <div className="stat-label">Total Present Days</div>
          </div>
          <div className="stat-card orange">
            <div className="stat-icon orange">⚠️</div>
            <div className="stat-number">33</div>
            <div className="stat-label">Total Absent Days</div>
          </div>
        </div>

        {/* Subject wise */}
        <div className="card">
          <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Subject-wise Attendance</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {MY_ATTENDANCE.map(item => (
              <div key={item.subject}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', fontWeight: 500 }}>{item.subject}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text3)' }}>{item.present}/{item.total} classes</span>
                    <span style={{
                      fontFamily: 'Syne', fontWeight: 700, fontSize: '14px',
                      color: item.percent >= 85 ? 'var(--success)' : item.percent >= 75 ? 'var(--warning)' : 'var(--danger)',
                    }}>{item.percent}%</span>
                  </div>
                </div>
                <div style={{ height: '8px', background: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${item.percent}%`,
                    background: item.percent >= 85 ? 'var(--success)' : item.percent >= 75 ? 'var(--warning)' : 'var(--danger)',
                    borderRadius: '4px', transition: 'width 0.5s ease',
                  }} />
                </div>
                {item.percent < 75 && (
                  <p style={{ fontSize: '12px', color: 'var(--danger)', marginTop: '4px' }}>
                    ⚠️ Below minimum 75% — attend more classes to meet requirement
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Teacher / Admin View
  return (
    <div className="page-enter">
      <div className="page-header">
        <div>
          <h1>Attendance</h1>
          <p>Mark and track class attendance</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab-btn ${activeTab === 'mark' ? 'active' : ''}`} onClick={() => setActiveTab('mark')}>
          Mark Attendance
        </button>
        <button className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`} onClick={() => setActiveTab('history')}>
          History
        </button>
        <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
          Overview
        </button>
      </div>

      {/* Mark Attendance Tab */}
      {activeTab === 'mark' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Selection */}
          <div className="card">
            <div className="grid-2">
              <div className="form-group">
                <label>Select Class</label>
                <select
                  value={selectedClass}
                  onChange={e => { setSelectedClass(e.target.value); setAttendance({}); }}
                >
                  {CLASSES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={e => setSelectedDate(e.target.value)}
                  max={new Date().toISOString().slice(0, 10)}
                />
              </div>
            </div>

            {/* Summary bar */}
            <div style={{
              display: 'flex', gap: '20px', marginTop: '16px',
              padding: '14px', background: 'var(--bg2)', borderRadius: '10px',
              flexWrap: 'wrap', alignItems: 'center',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--success)' }} />
                <span style={{ fontSize: '13px', color: 'var(--text3)' }}>
                  Present: <strong style={{ color: 'var(--success)', fontFamily: 'Syne' }}>{presentCount}</strong>
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--danger)' }} />
                <span style={{ fontSize: '13px', color: 'var(--text3)' }}>
                  Absent: <strong style={{ color: 'var(--danger)', fontFamily: 'Syne' }}>{absentCount}</strong>
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--border2)' }} />
                <span style={{ fontSize: '13px', color: 'var(--text3)' }}>
                  Unmarked: <strong style={{ color: 'var(--text3)', fontFamily: 'Syne' }}>{unmarkedCount}</strong>
                </span>
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
                <button className="btn btn-success btn-sm" onClick={() => markAll('present')}>✓ All Present</button>
                <button className="btn btn-danger btn-sm" onClick={() => markAll('absent')}>✗ All Absent</button>
              </div>
            </div>
          </div>

          {/* Students Table */}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Roll No.</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, i) => {
                  const status = attendance[student.id];
                  return (
                    <tr key={student.id} style={{
                      background: status === 'present'
                        ? 'rgba(16,185,129,0.03)'
                        : status === 'absent'
                          ? 'rgba(239,68,68,0.03)'
                          : 'transparent',
                    }}>
                      <td style={{ color: 'var(--text3)', fontFamily: 'Syne' }}>{i + 1}</td>
                      <td>
                        <div style={{ fontWeight: 500, color: 'var(--text)' }}>{student.name}</div>
                      </td>
                      <td style={{ fontFamily: 'Syne', fontSize: '13px' }}>{student.rollNo}</td>
                      <td>
                        {status ? (
                          <span className={`badge ${status === 'present' ? 'badge-success' : 'badge-danger'}`}>
                            {status === 'present' ? '✓ Present' : '✗ Absent'}
                          </span>
                        ) : (
                          <span style={{ color: 'var(--text3)', fontSize: '13px' }}>— Not marked</span>
                        )}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            className="btn btn-success btn-sm"
                            style={{ opacity: status === 'present' ? 1 : 0.5 }}
                            onClick={() => { setAttendance(prev => ({ ...prev, [student.id]: 'present' })); setSaved(false); }}
                          >✓ Present</button>
                          <button
                            className="btn btn-danger btn-sm"
                            style={{ opacity: status === 'absent' ? 1 : 0.5 }}
                            onClick={() => { setAttendance(prev => ({ ...prev, [student.id]: 'absent' })); setSaved(false); }}
                          >✗ Absent</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Save Button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', alignItems: 'center' }}>
            {unmarkedCount > 0 && (
              <p style={{ fontSize: '12px', color: 'var(--warning)' }}>
                ⚠️ {unmarkedCount} student(s) not yet marked
              </p>
            )}
            <button className="btn btn-secondary" onClick={() => setAttendance({})}>Reset</button>
            <button className="btn btn-primary" onClick={handleSave}>
              {saved ? '✓ Saved!' : `Save Attendance (${students.length - unmarkedCount}/${students.length})`}
            </button>
          </div>
        </div>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Class</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Total</th>
                <th>Percentage</th>
              </tr>
            </thead>
            <tbody>
              {HISTORY_DATA.map((row, i) => {
                const pct = Math.round((row.present / row.total) * 100);
                return (
                  <tr key={i}>
                    <td style={{ fontFamily: 'Syne', fontSize: '13px' }}>{row.date}</td>
                    <td>{row.class}</td>
                    <td><span className="badge badge-success">{row.present}</span></td>
                    <td><span className="badge badge-danger">{row.absent}</span></td>
                    <td>{row.total}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '80px', height: '6px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{
                            height: '100%', width: `${pct}%`,
                            background: pct >= 85 ? 'var(--success)' : pct >= 70 ? 'var(--warning)' : 'var(--danger)',
                            borderRadius: '3px',
                          }} />
                        </div>
                        <span style={{
                          fontFamily: 'Syne', fontWeight: 700,
                          color: pct >= 85 ? 'var(--success)' : pct >= 70 ? 'var(--warning)' : 'var(--danger)',
                        }}>{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid-auto">
          {CLASSES.map(cls => {
            const history = HISTORY_DATA.filter(h => h.class === cls);
            const totalPresent = history.reduce((s, h) => s + h.present, 0);
            const totalStudents = history.reduce((s, h) => s + h.total, 0);
            const avgPct = totalStudents ? Math.round((totalPresent / totalStudents) * 100) : 0;
            return (
              <div key={cls} className="card">
                <h4 style={{ fontSize: '14px', marginBottom: '14px' }}>{cls}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text3)' }}>Avg Attendance</span>
                  <span style={{
                    fontFamily: 'Syne', fontWeight: 700,
                    color: avgPct >= 85 ? 'var(--success)' : avgPct >= 70 ? 'var(--warning)' : avgPct === 0 ? 'var(--text3)' : 'var(--danger)',
                  }}>{avgPct || '—'}{avgPct ? '%' : ''}</span>
                </div>
                <div style={{ height: '8px', background: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${avgPct}%`,
                    background: avgPct >= 85 ? 'var(--success)' : avgPct >= 70 ? 'var(--warning)' : 'var(--danger)',
                    borderRadius: '4px',
                  }} />
                </div>
                <div style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text3)' }}>
                  {STUDENTS_BY_CLASS[cls]?.length || 0} students · {history.length} sessions recorded
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}