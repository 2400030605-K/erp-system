import { useState } from 'react';

const PERMISSION_MATRIX = {
  Students:      { Admin: true,  Teacher: true,  Student: false, Administrator: false },
  Teachers:      { Admin: true,  Teacher: false, Student: false, Administrator: true  },
  Grades:        { Admin: true,  Teacher: true,  Student: true,  Administrator: false },
  Attendance:    { Admin: true,  Teacher: true,  Student: true,  Administrator: false },
  Schedule:      { Admin: true,  Teacher: true,  Student: true,  Administrator: false },
  Reports:       { Admin: true,  Teacher: false, Student: false, Administrator: true  },
  Settings:      { Admin: true,  Teacher: false, Student: false, Administrator: false },
};

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general');
  const [saved, setSaved] = useState(false);
  const [permissions, setPermissions] = useState(PERMISSION_MATRIX);

  const [general, setGeneral] = useState({
    institutionName: 'Apex University',
    shortName: 'AU',
    email: 'admin@apexuniversity.edu',
    phone: '+91-40-12345678',
    address: 'Hyderabad, Telangana, India',
    academicYear: '2024-25',
    semester: 'Spring 2025',
    timezone: 'Asia/Kolkata',
    gradeSystem: 'GPA (0-4.0)',
    minAttendance: 75,
  });

  const [notifications, setNotifications] = useState({
    emailAttendance: true,
    emailGrades: true,
    emailAnnouncements: true,
    smsLowAttendance: false,
    smsFeeReminder: true,
    reportFrequency: 'weekly',
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const togglePermission = (feature, role) => {
    // Protect Admin access to Settings
    if (feature === 'Settings' && role === 'Admin') return;
    setPermissions(prev => ({
      ...prev,
      [feature]: { ...prev[feature], [role]: !prev[feature][role] },
    }));
  };

  const setGen = (k, v) => setGeneral(g => ({ ...g, [k]: v }));
  const setNotif = (k, v) => setNotifications(n => ({ ...n, [k]: v }));

  return (
    <div className="page-enter">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Configure system and institutional settings</p>
        </div>
        <button className="btn btn-primary" onClick={handleSave}>
          {saved ? '✓ Saved!' : '💾 Save Changes'}
        </button>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {['general', 'roles', 'notifications', 'academic', 'security'].map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* General Tab */}
      {activeTab === 'general' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '700px' }}>

          <div className="card">
            <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Institution Information</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="grid-2">
                <div className="form-group">
                  <label>Institution Name</label>
                  <input
                    value={general.institutionName}
                    onChange={e => setGen('institutionName', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Short Name</label>
                  <input
                    value={general.shortName}
                    onChange={e => setGen('shortName', e.target.value)}
                  />
                </div>
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label>Official Email</label>
                  <input
                    type="email"
                    value={general.email}
                    onChange={e => setGen('email', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    value={general.phone}
                    onChange={e => setGen('phone', e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Address</label>
                <input
                  value={general.address}
                  onChange={e => setGen('address', e.target.value)}
                />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label>Timezone</label>
                  <select
                    value={general.timezone}
                    onChange={e => setGen('timezone', e.target.value)}
                  >
                    <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                    <option value="UTC">UTC</option>
                    <option value="America/New_York">America/New_York</option>
                    <option value="Europe/London">Europe/London</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Grading System</label>
                  <select
                    value={general.gradeSystem}
                    onChange={e => setGen('gradeSystem', e.target.value)}
                  >
                    <option>GPA (0-4.0)</option>
                    <option>Percentage</option>
                    <option>Letter Grade</option>
                    <option>10-Point CGPA</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Academic Configuration</h3>
            <div className="grid-2" style={{ gap: '16px' }}>
              <div className="form-group">
                <label>Academic Year</label>
                <input
                  value={general.academicYear}
                  onChange={e => setGen('academicYear', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Current Semester</label>
                <select
                  value={general.semester}
                  onChange={e => setGen('semester', e.target.value)}
                >
                  <option>Spring 2025</option>
                  <option>Fall 2025</option>
                  <option>Summer 2025</option>
                </select>
              </div>
              <div className="form-group">
                <label>Minimum Attendance %</label>
                <input
                  type="number" min="50" max="100"
                  value={general.minAttendance}
                  onChange={e => setGen('minAttendance', e.target.value)}
                />
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Roles Tab */}
      {activeTab === 'roles' && (
        <div className="card">
          <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>Role-based Access Control</h3>
          <p style={{ fontSize: '13px', color: 'var(--text3)', marginBottom: '24px' }}>
            Configure which roles can access which features
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Feature / Module</th>
                  {['Admin', 'Teacher', 'Student', 'Administrator'].map(r => (
                    <th key={r} style={{ textAlign: 'center' }}>{r}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.entries(permissions).map(([feature, roles]) => (
                  <tr key={feature}>
                    <td style={{ fontWeight: 500, color: 'var(--text)' }}>{feature}</td>
                    {['Admin', 'Teacher', 'Student', 'Administrator'].map(role => (
                      <td key={role} style={{ textAlign: 'center' }}>
                        <button
                          onClick={() => togglePermission(feature, role)}
                          title={`${roles[role] ? 'Revoke' : 'Grant'} ${role} access to ${feature}`}
                          style={{
                            width: '28px', height: '28px',
                            borderRadius: '6px', border: 'none',
                            background: roles[role]
                              ? 'rgba(16,185,129,0.15)'
                              : 'rgba(239,68,68,0.1)',
                            color: roles[role] ? 'var(--success)' : 'var(--danger)',
                            cursor: (feature === 'Settings' && role === 'Admin')
                              ? 'not-allowed'
                              : 'pointer',
                            fontSize: '14px',
                            transition: 'all 0.2s ease',
                          }}
                        >
                          {roles[role] ? '✓' : '✗'}
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div className="card" style={{ maxWidth: '600px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '24px' }}>Notification Preferences</h3>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {[
              { key: 'emailAttendance',    label: 'Email: Low Attendance Alerts',  desc: 'Send email when student attendance drops below threshold' },
              { key: 'emailGrades',        label: 'Email: Grade Notifications',    desc: 'Notify students when grades are published' },
              { key: 'emailAnnouncements', label: 'Email: Announcements',          desc: 'General institutional announcements' },
              { key: 'smsLowAttendance',   label: 'SMS: Low Attendance',           desc: 'SMS alert to parents/students' },
              { key: 'smsFeeReminder',     label: 'SMS: Fee Reminders',            desc: 'Payment due date reminders' },
            ].map((item, idx, arr) => (
              <div key={item.key} style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', padding: '16px 0',
                borderBottom: idx < arr.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 500 }}>{item.label}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text3)', marginTop: '2px' }}>{item.desc}</div>
                </div>

                {/* Toggle Switch */}
                <button
                  onClick={() => setNotif(item.key, !notifications[item.key])}
                  style={{
                    width: '44px', height: '24px',
                    borderRadius: '12px', border: 'none',
                    background: notifications[item.key] ? 'var(--accent)' : 'var(--border2)',
                    cursor: 'pointer', position: 'relative',
                    transition: 'background 0.2s ease', flexShrink: 0,
                  }}
                >
                  <div style={{
                    width: '18px', height: '18px',
                    borderRadius: '50%', background: '#fff',
                    position: 'absolute', top: '3px',
                    left: notifications[item.key] ? '23px' : '3px',
                    transition: 'left 0.2s ease',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
                  }} />
                </button>
              </div>
            ))}

            {/* Report Frequency */}
            <div style={{ paddingTop: '20px' }}>
              <div className="form-group">
                <label>Report Generation Frequency</label>
                <select
                  value={notifications.reportFrequency}
                  onChange={e => setNotif('reportFrequency', e.target.value)}
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="never">Never</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Academic Tab */}
      {activeTab === 'academic' && (
        <div style={{ maxWidth: '700px' }}>
          <div className="card">
            <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Grading Scale Configuration</h3>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Grade</th>
                    <th>Min Score</th>
                    <th>Max Score</th>
                    <th>GPA Points</th>
                    <th>Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { grade: 'A+', min: 90, max: 100, gpa: 4.0, remark: 'Outstanding' },
                    { grade: 'A',  min: 85, max: 89,  gpa: 4.0, remark: 'Excellent' },
                    { grade: 'A-', min: 80, max: 84,  gpa: 3.7, remark: 'Very Good' },
                    { grade: 'B+', min: 75, max: 79,  gpa: 3.3, remark: 'Good' },
                    { grade: 'B',  min: 70, max: 74,  gpa: 3.0, remark: 'Above Average' },
                    { grade: 'B-', min: 65, max: 69,  gpa: 2.7, remark: 'Average' },
                    { grade: 'C+', min: 60, max: 64,  gpa: 2.3, remark: 'Below Average' },
                    { grade: 'C',  min: 55, max: 59,  gpa: 2.0, remark: 'Satisfactory' },
                    { grade: 'C-', min: 50, max: 54,  gpa: 1.7, remark: 'Pass' },
                    { grade: 'F',  min: 0,  max: 49,  gpa: 0.0, remark: 'Fail' },
                  ].map(row => (
                    <tr key={row.grade}>
                      <td>
                        <span style={{
                          fontFamily: 'Syne', fontWeight: 800,
                          color: row.gpa >= 3.5
                            ? 'var(--success)'
                            : row.gpa >= 2.5
                              ? 'var(--warning)'
                              : 'var(--danger)',
                        }}>{row.grade}</span>
                      </td>
                      <td>{row.min}%</td>
                      <td>{row.max}%</td>
                      <td style={{ fontFamily: 'Syne', fontWeight: 700 }}>{row.gpa}</td>
                      <td style={{ color: 'var(--text3)' }}>{row.remark}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <div className="card" style={{ maxWidth: '600px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Security Settings</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

            <div className="grid-2">
              <div className="form-group">
                <label>Min Password Length</label>
                <input type="number" defaultValue="8" min="6" max="20" style={{ maxWidth: '200px' }} />
              </div>
              <div className="form-group">
                <label>Session Timeout (minutes)</label>
                <input type="number" defaultValue="60" min="15" style={{ maxWidth: '200px' }} />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label>Max Login Attempts</label>
                <input type="number" defaultValue="5" min="3" max="10" style={{ maxWidth: '200px' }} />
              </div>
              <div className="form-group">
                <label>Lockout Duration (minutes)</label>
                <input type="number" defaultValue="15" min="5" style={{ maxWidth: '200px' }} />
              </div>
            </div>

            {/* Toggle options */}
            {[
              { label: 'Two-Factor Authentication', desc: 'Require 2FA for all admin accounts' },
              { label: 'Force Password Reset', desc: 'Require password change every 90 days' },
              { label: 'Audit Log', desc: 'Log all user actions for security review' },
            ].map((item, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', padding: '14px',
                background: 'var(--bg2)', borderRadius: '10px',
              }}>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 500 }}>{item.label}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text3)', marginTop: '2px' }}>{item.desc}</div>
                </div>
                <div style={{
                  width: '44px', height: '24px',
                  borderRadius: '12px',
                  background: i === 2 ? 'var(--accent)' : 'var(--border2)',
                  position: 'relative', cursor: 'pointer',
                  flexShrink: 0,
                }}>
                  <div style={{
                    width: '18px', height: '18px',
                    borderRadius: '50%', background: '#fff',
                    position: 'absolute', top: '3px',
                    left: i === 2 ? '23px' : '3px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
                  }} />
                </div>
              </div>
            ))}

            {/* Warning */}
            <div style={{
              padding: '14px', borderRadius: '10px',
              background: 'rgba(245,158,11,0.08)',
              border: '1px solid rgba(245,158,11,0.2)',
            }}>
              <p style={{ color: 'var(--warning)', fontSize: '13px' }}>
                ⚠️ Security settings affect all users. Changes take effect immediately.
              </p>
            </div>

            <button className="btn btn-danger btn-sm" style={{ width: 'fit-content' }}>
              🔄 Force All Users to Re-login
            </button>

          </div>
        </div>
      )}

    </div>
  );
}