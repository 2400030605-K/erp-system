import { useState } from 'react';

const INITIAL_TEACHERS = [
  { id: 1, name: 'Prof. James Wilson', empId: 'T001', dept: 'Mathematics', subjects: ['Calculus', 'Linear Algebra'], experience: 12, classes: 4, rating: 4.8, status: 'active', avatar: 'JW', avatarColor: '#4f8ef7', email: 'wilson@edu.com', phone: '+91-9876540001', qualification: 'Ph.D Mathematics' },
  { id: 2, name: 'Dr. Anita Rao', empId: 'T002', dept: 'Physics', subjects: ['Mechanics', 'Optics'], experience: 8, classes: 3, rating: 4.6, status: 'active', avatar: 'AR', avatarColor: '#7c3aed', email: 'anita@edu.com', phone: '+91-9876540002', qualification: 'Ph.D Physics' },
  { id: 3, name: 'Mr. Suresh Kumar', empId: 'T003', dept: 'Computer Science', subjects: ['Data Structures', 'Algorithms'], experience: 6, classes: 5, rating: 4.5, status: 'active', avatar: 'SK', avatarColor: '#10b981', email: 'suresh@edu.com', phone: '+91-9876540003', qualification: 'M.Tech CSE' },
  { id: 4, name: 'Ms. Priya Nair', empId: 'T004', dept: 'English', subjects: ['Technical Writing', 'Literature'], experience: 10, classes: 4, rating: 4.7, status: 'active', avatar: 'PN', avatarColor: '#f59e0b', email: 'priya@edu.com', phone: '+91-9876540004', qualification: 'M.A English' },
  { id: 5, name: 'Dr. Rajan Mehta', empId: 'T005', dept: 'Chemistry', subjects: ['Organic Chemistry', 'Biochemistry'], experience: 15, classes: 2, rating: 4.9, status: 'active', avatar: 'RM', avatarColor: '#06b6d4', email: 'rajan@edu.com', phone: '+91-9876540005', qualification: 'Ph.D Chemistry' },
  { id: 6, name: 'Mrs. Lakshmi Iyer', empId: 'T006', dept: 'Economics', subjects: ['Microeconomics', 'Macroeconomics'], experience: 7, classes: 3, rating: 4.3, status: 'on-leave', avatar: 'LI', avatarColor: '#ef4444', email: 'lakshmi@edu.com', phone: '+91-9876540006', qualification: 'M.A Economics' },
];

const DEPT_LIST = ['Mathematics', 'Physics', 'Computer Science', 'English', 'Chemistry', 'Economics', 'Biology', 'History'];

function TeacherModal({ teacher, onClose, onSave }) {
  const [form, setForm] = useState(teacher || {
    name: '', empId: '', dept: 'Mathematics', qualification: '',
    email: '', phone: '', experience: '', classes: '',
    status: 'active', subjects: [], avatar: '', avatarColor: '#4f8ef7',
  });
  const [subInput, setSubInput] = useState('');

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleName = (v) => {
    setForm(f => ({
      ...f, name: v,
      avatar: v.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
    }));
  };

  const addSubject = () => {
    if (subInput.trim() && !form.subjects.includes(subInput.trim())) {
      setForm(f => ({ ...f, subjects: [...f.subjects, subInput.trim()] }));
      setSubInput('');
    }
  };

  const removeSubject = (s) => {
    setForm(f => ({ ...f, subjects: f.subjects.filter(x => x !== s) }));
  };

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '560px' }}>
        <div className="modal-header">
          <h3>{teacher ? 'Edit Teacher' : 'Add New Teacher'}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="grid-2">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                value={form.name}
                onChange={e => handleName(e.target.value)}
                placeholder="Teacher name"
              />
            </div>
            <div className="form-group">
              <label>Employee ID *</label>
              <input
                value={form.empId}
                onChange={e => set('empId', e.target.value)}
                placeholder="T001"
              />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Department</label>
              <select value={form.dept} onChange={e => set('dept', e.target.value)}>
                {DEPT_LIST.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Qualification</label>
              <input
                value={form.qualification}
                onChange={e => set('qualification', e.target.value)}
                placeholder="Ph.D / M.Tech / M.A"
              />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Email</label>
              <input
                value={form.email}
                onChange={e => set('email', e.target.value)}
                type="email"
                placeholder="teacher@edu.com"
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                value={form.phone}
                onChange={e => set('phone', e.target.value)}
                placeholder="+91-XXXXXXXXXX"
              />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Experience (years)</label>
              <input
                value={form.experience}
                onChange={e => set('experience', e.target.value)}
                type="number" min="0"
                placeholder="5"
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={form.status} onChange={e => set('status', e.target.value)}>
                <option value="active">Active</option>
                <option value="on-leave">On Leave</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Subjects Taught</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                value={subInput}
                onChange={e => setSubInput(e.target.value)}
                placeholder="Add subject..."
                onKeyDown={e => e.key === 'Enter' && addSubject()}
              />
              <button
                className="btn btn-secondary btn-sm"
                onClick={addSubject}
                style={{ flexShrink: 0 }}
              >Add</button>
            </div>
            {form.subjects.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                {form.subjects.map(s => (
                  <span key={s} style={{
                    background: 'var(--surface2)', border: '1px solid var(--border)',
                    borderRadius: '6px', padding: '4px 10px',
                    fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px',
                  }}>
                    {s}
                    <span
                      onClick={() => removeSubject(s)}
                      style={{ cursor: 'pointer', color: 'var(--danger)', fontWeight: 700 }}
                    >×</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onSave(form)}>
            {teacher ? 'Save Changes' : 'Add Teacher'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Teachers() {
  const [teachers, setTeachers] = useState(INITIAL_TEACHERS);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [modal, setModal] = useState(null);

  const depts = ['All', ...new Set(teachers.map(t => t.dept))];

  const filtered = teachers.filter(t => {
    const matchSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.empId.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'All' || t.dept === deptFilter;
    return matchSearch && matchDept;
  });

  const handleSave = (form) => {
    if (modal === 'add') {
      setTeachers(prev => [...prev, {
        ...form,
        id: Date.now(),
        rating: form.rating || 4.0,
        classes: form.classes || 0,
      }]);
    } else {
      setTeachers(prev => prev.map(t => t.id === modal.id ? { ...t, ...form } : t));
    }
    setModal(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Remove this teacher?')) {
      setTeachers(prev => prev.filter(t => t.id !== id));
    }
  };

  return (
    <div className="page-enter">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Teachers</h1>
          <p>{filtered.length} faculty members</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal('add')}>
          + Add Teacher
        </button>
      </div>

      {/* Mini Stats */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {[
          { label: 'Total Faculty', value: teachers.length, color: 'var(--accent)' },
          { label: 'Active', value: teachers.filter(t => t.status === 'active').length, color: 'var(--success)' },
          { label: 'On Leave', value: teachers.filter(t => t.status === 'on-leave').length, color: 'var(--warning)' },
          { label: 'Avg Rating', value: (teachers.reduce((s, t) => s + Number(t.rating), 0) / teachers.length).toFixed(1), color: '#f59e0b' },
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
            placeholder="Search by name or ID..."
          />
        </div>
        <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)} style={{ width: 'auto' }}>
          {depts.map(d => <option key={d}>{d}</option>)}
        </select>
      </div>

      {/* Cards Grid */}
      <div className="grid-auto">
        {filtered.map(teacher => (
          <div key={teacher.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

            {/* Top Row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: '50%',
                  background: teacher.avatarColor + '22', color: teacher.avatarColor,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'Syne', fontWeight: 700, fontSize: '16px', flexShrink: 0,
                }}>{teacher.avatar}</div>
                <div>
                  <div style={{ fontWeight: 700, fontFamily: 'Syne', fontSize: '15px' }}>{teacher.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text3)' }}>{teacher.empId} · {teacher.dept}</div>
                </div>
              </div>
              <span className={`badge ${teacher.status === 'active' ? 'badge-success' : teacher.status === 'on-leave' ? 'badge-warning' : 'badge-danger'}`}>
                {teacher.status}
              </span>
            </div>

            {/* Qualification */}
            <div style={{
              background: 'var(--bg2)', borderRadius: '8px',
              padding: '10px 12px', fontSize: '13px', color: 'var(--text2)',
            }}>
              🎓 {teacher.qualification}
            </div>

            {/* Subjects */}
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'Syne', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>
                Subjects
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {teacher.subjects.map(s => (
                  <span key={s} className="badge badge-info">{s}</span>
                ))}
              </div>
            </div>

            {/* Stats Row */}
            <div style={{
              display: 'flex', gap: '0',
              padding: '12px 0',
              borderTop: '1px solid var(--border)',
              borderBottom: '1px solid var(--border)',
            }}>
              <div style={{ textAlign: 'center', flex: 1 }}>
                <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '18px', color: 'var(--accent)' }}>
                  {teacher.experience}yr
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text3)' }}>Experience</div>
              </div>
              <div style={{ textAlign: 'center', flex: 1, borderLeft: '1px solid var(--border)' }}>
                <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '18px', color: 'var(--accent2)' }}>
                  {teacher.classes}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text3)' }}>Classes</div>
              </div>
              <div style={{ textAlign: 'center', flex: 1, borderLeft: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                  <span style={{ color: '#f59e0b', fontSize: '14px' }}>★</span>
                  <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '14px' }}>{teacher.rating}</span>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text3)' }}>Rating</div>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                className="btn btn-secondary btn-sm"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => setModal(teacher)}
              >✏️ Edit</button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(teacher.id)}
              >🗑</button>
            </div>

          </div>
        ))}

        {filtered.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px', color: 'var(--text3)' }}>
            No teachers found
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <TeacherModal
          teacher={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}

    </div>
  );
}