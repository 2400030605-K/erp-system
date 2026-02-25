import { useState } from 'react';
import { useAuth, ROLES } from '../context/AuthContext';

const INITIAL_STUDENTS = [
  { id: 1, name: 'Priya Sharma', rollNo: 'CS2021001', dept: 'Computer Science', year: '3rd Year', gpa: 3.8, attendance: 92, status: 'active', avatar: 'PS', avatarColor: '#4f8ef7', email: 'priya@edu.com', phone: '+91-9876543210' },
  { id: 2, name: 'Rahul Verma', rollNo: 'CS2021002', dept: 'Computer Science', year: '3rd Year', gpa: 3.2, attendance: 78, status: 'active', avatar: 'RV', avatarColor: '#10b981', email: 'rahul@edu.com', phone: '+91-9876543211' },
  { id: 3, name: 'Aisha Khan', rollNo: 'EE2022001', dept: 'Electrical Eng.', year: '2nd Year', gpa: 3.9, attendance: 95, status: 'active', avatar: 'AK', avatarColor: '#7c3aed', email: 'aisha@edu.com', phone: '+91-9876543212' },
  { id: 4, name: 'Dev Patel', rollNo: 'ME2020001', dept: 'Mechanical', year: '4th Year', gpa: 2.8, attendance: 65, status: 'warning', avatar: 'DP', avatarColor: '#f59e0b', email: 'dev@edu.com', phone: '+91-9876543213' },
  { id: 5, name: 'Sneha Reddy', rollNo: 'BA2023001', dept: 'Business Admin', year: '1st Year', gpa: 3.5, attendance: 88, status: 'active', avatar: 'SR', avatarColor: '#06b6d4', email: 'sneha@edu.com', phone: '+91-9876543214' },
  { id: 6, name: 'Arjun Singh', rollNo: 'CS2021003', dept: 'Computer Science', year: '3rd Year', gpa: 2.5, attendance: 60, status: 'at-risk', avatar: 'AS', avatarColor: '#ef4444', email: 'arjun@edu.com', phone: '+91-9876543215' },
  { id: 7, name: 'Meera Joshi', rollNo: 'BIO2022001', dept: 'Biotechnology', year: '2nd Year', gpa: 4.0, attendance: 98, status: 'active', avatar: 'MJ', avatarColor: '#10b981', email: 'meera@edu.com', phone: '+91-9876543216' },
  { id: 8, name: 'Kiran Kumar', rollNo: 'PHY2022002', dept: 'Physics', year: '2nd Year', gpa: 3.6, attendance: 85, status: 'active', avatar: 'KK', avatarColor: '#4f8ef7', email: 'kiran@edu.com', phone: '+91-9876543217' },
];

const DEPT_OPTIONS = ['All Departments', 'Computer Science', 'Electrical Eng.', 'Mechanical', 'Business Admin', 'Biotechnology', 'Physics'];

function StudentModal({ student, onClose, onSave }) {
  const [form, setForm] = useState(student || {
    name: '', rollNo: '', dept: 'Computer Science', year: '1st Year',
    email: '', phone: '', gpa: '', attendance: '', status: 'active',
    avatar: '', avatarColor: '#4f8ef7',
  });

  const handleChange = (k, v) => {
    if (k === 'name') {
      setForm(f => ({
        ...f, name: v,
        avatar: v.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
      }));
    } else {
      setForm(f => ({ ...f, [k]: v }));
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>{student ? 'Edit Student' : 'Add New Student'}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="grid-2">
            <div className="form-group">
              <label>Full Name *</label>
              <input value={form.name} onChange={e => handleChange('name', e.target.value)} placeholder="Student name" />
            </div>
            <div className="form-group">
              <label>Roll Number *</label>
              <input value={form.rollNo} onChange={e => handleChange('rollNo', e.target.value)} placeholder="e.g. CS2024001" />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Department</label>
              <select value={form.dept} onChange={e => handleChange('dept', e.target.value)}>
                {DEPT_OPTIONS.slice(1).map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Year</label>
              <select value={form.year} onChange={e => handleChange('year', e.target.value)}>
                {['1st Year', '2nd Year', '3rd Year', '4th Year'].map(y => <option key={y}>{y}</option>)}
              </select>
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Email</label>
              <input value={form.email} onChange={e => handleChange('email', e.target.value)} placeholder="student@edu.com" type="email" />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input value={form.phone} onChange={e => handleChange('phone', e.target.value)} placeholder="+91-XXXXXXXXXX" />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>GPA (0-4.0)</label>
              <input value={form.gpa} onChange={e => handleChange('gpa', e.target.value)} placeholder="3.5" type="number" min="0" max="4" step="0.1" />
            </div>
            <div className="form-group">
              <label>Attendance %</label>
              <input value={form.attendance} onChange={e => handleChange('attendance', e.target.value)} placeholder="85" type="number" min="0" max="100" />
            </div>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select value={form.status} onChange={e => handleChange('status', e.target.value)}>
              <option value="active">Active</option>
              <option value="warning">Warning</option>
              <option value="at-risk">At Risk</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onSave(form)}>
            {student ? 'Save Changes' : 'Add Student'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ViewModal({ student, onClose }) {
  const gpaColor = (gpa) => {
    if (gpa >= 3.5) return 'var(--success)';
    if (gpa >= 2.5) return 'var(--warning)';
    return 'var(--danger)';
  };

  const statusBadgeClass = (status) => {
    const map = { active: 'badge-success', warning: 'badge-warning', 'at-risk': 'badge-danger', inactive: 'badge-info' };
    return map[status] || 'badge-info';
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Student Profile</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '8px' }}>
            <div style={{
              width: '56px', height: '56px', borderRadius: '50%',
              background: student.avatarColor + '22', color: student.avatarColor,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Syne', fontWeight: 700, fontSize: '18px', flexShrink: 0,
            }}>{student.avatar}</div>
            <div>
              <h3 style={{ fontSize: '20px' }}>{student.name}</h3>
              <p style={{ color: 'var(--text3)', fontSize: '14px' }}>{student.rollNo}</p>
              <div style={{ marginTop: '6px' }}>
                <span className={`badge ${statusBadgeClass(student.status)}`}>{student.status}</span>
              </div>
            </div>
          </div>
          <div className="grid-2" style={{ marginTop: '12px' }}>
            {[
              { label: 'Department', value: student.dept },
              { label: 'Year', value: student.year },
              { label: 'Email', value: student.email },
              { label: 'Phone', value: student.phone },
              { label: 'GPA', value: student.gpa, color: gpaColor(student.gpa) },
              { label: 'Attendance', value: student.attendance + '%' },
            ].map(item => (
              <div key={item.label} style={{ background: 'var(--bg2)', borderRadius: '8px', padding: '12px 14px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text3)', marginBottom: '4px', fontFamily: 'Syne', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{item.label}</div>
                <div style={{ fontWeight: 600, color: item.color || 'var(--text)' }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default function Students() {
  const { user } = useAuth();
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All Departments');
  const [modal, setModal] = useState(null);
  const [viewStudent, setViewStudent] = useState(null);

  const canEdit = user?.role !== ROLES.STUDENT;

  const filtered = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNo.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'All Departments' || s.dept === deptFilter;
    return matchSearch && matchDept;
  });

  const handleSave = (form) => {
    if (modal === 'add') {
      setStudents(prev => [...prev, {
        ...form, id: Date.now(),
        avatar: form.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
      }]);
    } else {
      setStudents(prev => prev.map(s => s.id === modal.id ? { ...s, ...form } : s));
    }
    setModal(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this student?')) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  const statusBadge = (status) => {
    const map = { active: 'badge-success', warning: 'badge-warning', 'at-risk': 'badge-danger', inactive: 'badge-info' };
    return <span className={`badge ${map[status] || 'badge-info'}`}>{status}</span>;
  };

  const gpaColor = (gpa) => {
    if (gpa >= 3.5) return 'var(--success)';
    if (gpa >= 2.5) return 'var(--warning)';
    return 'var(--danger)';
  };

  return (
    <div className="page-enter">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Students</h1>
          <p>{filtered.length} students found</p>
        </div>
        {canEdit && (
          <button className="btn btn-primary" onClick={() => setModal('add')}>
            + Add Student
          </button>
        )}
      </div>

      {/* Mini Stats */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {[
          { label: 'Total', value: students.length, color: 'var(--accent)' },
          { label: 'Active', value: students.filter(s => s.status === 'active').length, color: 'var(--success)' },
          { label: 'At Risk', value: students.filter(s => s.status === 'at-risk').length, color: 'var(--danger)' },
          { label: 'Avg GPA', value: (students.reduce((sum, s) => sum + Number(s.gpa), 0) / students.length).toFixed(2), color: 'var(--warning)' },
        ].map(s => (
          <div key={s.label} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: '10px', padding: '12px 20px',
            display: 'flex', alignItems: 'center', gap: '12px',
          }}>
            <span style={{ fontSize: '22px', fontFamily: 'Syne', fontWeight: 800, color: s.color }}>{s.value}</span>
            <span style={{ fontSize: '13px', color: 'var(--text3)' }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or roll no..."
          />
        </div>
        <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)} style={{ width: 'auto' }}>
          {DEPT_OPTIONS.map(d => <option key={d}>{d}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll No.</th>
              <th>Department</th>
              <th>Year</th>
              <th>GPA</th>
              <th>Attendance</th>
              <th>Status</th>
              {canEdit && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map(student => (
              <tr key={student.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '50%',
                      background: student.avatarColor + '22', color: student.avatarColor,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'Syne', fontWeight: 700, fontSize: '12px', flexShrink: 0,
                    }}>{student.avatar}</div>
                    <div>
                      <div style={{ fontWeight: 500, color: 'var(--text)', fontSize: '14px' }}>{student.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text3)' }}>{student.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontFamily: 'Syne', fontSize: '13px' }}>{student.rollNo}</td>
                <td>{student.dept}</td>
                <td>{student.year}</td>
                <td>
                  <span style={{ fontFamily: 'Syne', fontWeight: 700, color: gpaColor(student.gpa) }}>
                    {student.gpa}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '60px', height: '6px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', width: `${student.attendance}%`,
                        background: student.attendance >= 85 ? 'var(--success)' : student.attendance >= 70 ? 'var(--warning)' : 'var(--danger)',
                        borderRadius: '3px',
                      }} />
                    </div>
                    <span style={{ fontSize: '13px', fontFamily: 'Syne', fontWeight: 600 }}>{student.attendance}%</span>
                  </div>
                </td>
                <td>{statusBadge(student.status)}</td>
                {canEdit && (
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="btn btn-sm btn-secondary" onClick={() => setViewStudent(student)}>View</button>
                      <button className="btn btn-sm btn-secondary" onClick={() => setModal(student)}>Edit</button>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(student.id)}>Del</button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '40px', color: 'var(--text3)' }}>
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {modal && (
        <StudentModal
          student={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}

      {/* View Modal */}
      {viewStudent && (
        <ViewModal student={viewStudent} onClose={() => setViewStudent(null)} />
      )}

    </div>
  );
}