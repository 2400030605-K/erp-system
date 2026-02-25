import { useState } from 'react';
import { useAuth, ROLES } from '../context/AuthContext';

const SUBJECTS = [
  'Data Structures',
  'Algorithms',
  'Database Systems',
  'Computer Networks',
  'Operating Systems',
];

const INITIAL_GRADES = [
  { id: 1, student: 'Priya Sharma', rollNo: 'CS2021001', subject: 'Data Structures', midterm: 85, assignment: 92, final: 88, grade: 'A', gpa: 4.0 },
  { id: 2, student: 'Rahul Verma', rollNo: 'CS2021002', subject: 'Data Structures', midterm: 72, assignment: 78, final: 70, grade: 'B+', gpa: 3.3 },
  { id: 3, student: 'Arjun Singh', rollNo: 'CS2021003', subject: 'Data Structures', midterm: 55, assignment: 60, final: 58, grade: 'C', gpa: 2.0 },
  { id: 4, student: 'Kavya Reddy', rollNo: 'CS2021004', subject: 'Data Structures', midterm: 90, assignment: 95, final: 92, grade: 'A+', gpa: 4.0 },
  { id: 5, student: 'Nikhil Gupta', rollNo: 'CS2021005', subject: 'Data Structures', midterm: 65, assignment: 70, final: 68, grade: 'B-', gpa: 2.7 },
  { id: 6, student: 'Priya Sharma', rollNo: 'CS2021001', subject: 'Algorithms', midterm: 88, assignment: 90, final: 85, grade: 'A', gpa: 4.0 },
  { id: 7, student: 'Rahul Verma', rollNo: 'CS2021002', subject: 'Algorithms', midterm: 68, assignment: 72, final: 65, grade: 'B', gpa: 3.0 },
];

const calcGrade = (midterm, assignment, final) => {
  const total = (midterm * 0.3) + (assignment * 0.2) + (final * 0.5);
  if (total >= 90) return { grade: 'A+', gpa: 4.0 };
  if (total >= 85) return { grade: 'A', gpa: 4.0 };
  if (total >= 80) return { grade: 'A-', gpa: 3.7 };
  if (total >= 75) return { grade: 'B+', gpa: 3.3 };
  if (total >= 70) return { grade: 'B', gpa: 3.0 };
  if (total >= 65) return { grade: 'B-', gpa: 2.7 };
  if (total >= 60) return { grade: 'C+', gpa: 2.3 };
  if (total >= 55) return { grade: 'C', gpa: 2.0 };
  if (total >= 50) return { grade: 'C-', gpa: 1.7 };
  return { grade: 'F', gpa: 0.0 };
};

const gradeColor = (g) => {
  if (!g) return 'var(--text3)';
  if (g.startsWith('A')) return 'var(--success)';
  if (g.startsWith('B')) return 'var(--accent)';
  if (g.startsWith('C')) return 'var(--warning)';
  return 'var(--danger)';
};

function GradeModal({ grade, onClose, onSave }) {
  const [form, setForm] = useState(grade || {
    student: '', rollNo: '', subject: SUBJECTS[0],
    midterm: '', assignment: '', final: '',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const computed = (form.midterm && form.assignment && form.final)
    ? calcGrade(Number(form.midterm), Number(form.assignment), Number(form.final))
    : null;

  const handleSave = () => {
    const comp = calcGrade(
      Number(form.midterm),
      Number(form.assignment),
      Number(form.final)
    );
    onSave({ ...form, ...comp });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>{grade ? 'Edit Grade' : 'Add Grade Entry'}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="grid-2">
            <div className="form-group">
              <label>Student Name *</label>
              <input
                value={form.student}
                onChange={e => set('student', e.target.value)}
                placeholder="Student name"
              />
            </div>
            <div className="form-group">
              <label>Roll No.</label>
              <input
                value={form.rollNo}
                onChange={e => set('rollNo', e.target.value)}
                placeholder="CS2021001"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Subject</label>
            <select value={form.subject} onChange={e => set('subject', e.target.value)}>
              {SUBJECTS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="grid-3">
            <div className="form-group">
              <label>Midterm (30%)</label>
              <input
                value={form.midterm}
                onChange={e => set('midterm', e.target.value)}
                type="number" min="0" max="100"
                placeholder="0-100"
              />
            </div>
            <div className="form-group">
              <label>Assignment (20%)</label>
              <input
                value={form.assignment}
                onChange={e => set('assignment', e.target.value)}
                type="number" min="0" max="100"
                placeholder="0-100"
              />
            </div>
            <div className="form-group">
              <label>Final Exam (50%)</label>
              <input
                value={form.final}
                onChange={e => set('final', e.target.value)}
                type="number" min="0" max="100"
                placeholder="0-100"
              />
            </div>
          </div>

          {/* Auto calculated grade preview */}
          {computed && (
            <div style={{
              background: 'var(--bg2)', borderRadius: '10px',
              padding: '14px 16px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span style={{ fontSize: '13px', color: 'var(--text3)' }}>Calculated Grade</span>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{
                  fontFamily: 'Syne', fontWeight: 800,
                  fontSize: '24px', color: gradeColor(computed.grade),
                }}>{computed.grade}</span>
                <span style={{ fontSize: '13px', color: 'var(--text3)' }}>GPA: {computed.gpa}</span>
              </div>
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>Save Grade</button>
        </div>
      </div>
    </div>
  );
}

export default function Grades() {
  const { user } = useAuth();
  const [grades, setGrades] = useState(INITIAL_GRADES);
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null);
  const [activeTab, setActiveTab] = useState('grades');

  const isStudent = user?.role === ROLES.STUDENT;
  const canEdit = user?.role === ROLES.TEACHER || user?.role === ROLES.ADMIN;

  const filtered = grades.filter(g => {
    const matchSearch =
      g.student.toLowerCase().includes(search.toLowerCase()) ||
      g.rollNo.includes(search);
    const matchSub = subjectFilter === 'All' || g.subject === subjectFilter;
    return matchSearch && matchSub;
  });

  const handleSave = (form) => {
    if (modal === 'add') {
      setGrades(prev => [...prev, { ...form, id: Date.now() }]);
    } else {
      setGrades(prev => prev.map(g => g.id === modal.id ? { ...g, ...form } : g));
    }
    setModal(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this grade?')) {
      setGrades(prev => prev.filter(g => g.id !== id));
    }
  };

  // Student own grades view
  const myGrades = [
    { subject: 'Data Structures', midterm: 85, assignment: 92, final: 88, grade: 'A', gpa: 4.0, credits: 4 },
    { subject: 'Algorithms', midterm: 78, assignment: 82, final: 80, grade: 'A-', gpa: 3.7, credits: 4 },
    { subject: 'Database Systems', midterm: 90, assignment: 88, final: 85, grade: 'A', gpa: 4.0, credits: 3 },
    { subject: 'Computer Networks', midterm: 72, assignment: 75, final: 70, grade: 'B+', gpa: 3.3, credits: 3 },
    { subject: 'Operating Systems', midterm: 68, assignment: 72, final: 65, grade: 'B-', gpa: 2.7, credits: 4 },
  ];

  const totalCredits = myGrades.reduce((s, g) => s + g.credits, 0);
  const cgpa = (myGrades.reduce((s, g) => s + g.gpa * g.credits, 0) / totalCredits).toFixed(2);

  if (isStudent) {
    return (
      <div className="page-enter">
        <div className="page-header">
          <div>
            <h1>My Grades</h1>
            <p>Current semester academic performance</p>
          </div>
        </div>

        {/* CGPA Cards */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '28px', flexWrap: 'wrap' }}>
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: '12px', padding: '20px 28px', textAlign: 'center',
          }}>
            <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '36px', color: 'var(--accent)' }}>{cgpa}</div>
            <div style={{ color: 'var(--text3)', fontSize: '13px' }}>CGPA</div>
          </div>
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: '12px', padding: '20px 28px', textAlign: 'center',
          }}>
            <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '36px', color: 'var(--success)' }}>
              {myGrades.filter(g => g.grade.startsWith('A')).length}
            </div>
            <div style={{ color: 'var(--text3)', fontSize: '13px' }}>A Grades</div>
          </div>
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: '12px', padding: '20px 28px', textAlign: 'center',
          }}>
            <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '36px', color: 'var(--text2)' }}>{totalCredits}</div>
            <div style={{ color: 'var(--text3)', fontSize: '13px' }}>Total Credits</div>
          </div>
        </div>

        {/* Grades Table */}
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Midterm</th>
                <th>Assignment</th>
                <th>Final</th>
                <th>Grade</th>
                <th>GPA</th>
                <th>Credits</th>
              </tr>
            </thead>
            <tbody>
              {myGrades.map(g => (
                <tr key={g.subject}>
                  <td style={{ fontWeight: 500, color: 'var(--text)' }}>{g.subject}</td>
                  <td>{g.midterm}</td>
                  <td>{g.assignment}</td>
                  <td>{g.final}</td>
                  <td>
                    <span style={{
                      fontFamily: 'Syne', fontWeight: 800,
                      color: gradeColor(g.grade), fontSize: '15px',
                    }}>{g.grade}</span>
                  </td>
                  <td style={{ fontFamily: 'Syne', fontWeight: 700 }}>{g.gpa}</td>
                  <td>{g.credits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Teacher / Admin View
  return (
    <div className="page-enter">
      <div className="page-header">
        <div>
          <h1>Grades</h1>
          <p>Manage and view student grades</p>
        </div>
        {canEdit && (
          <button className="btn btn-primary" onClick={() => setModal('add')}>
            + Add Grade
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab-btn ${activeTab === 'grades' ? 'active' : ''}`} onClick={() => setActiveTab('grades')}>
          All Grades
        </button>
        <button className={`tab-btn ${activeTab === 'summary' ? 'active' : ''}`} onClick={() => setActiveTab('summary')}>
          Summary
        </button>
      </div>

      {/* All Grades Tab */}
      {activeTab === 'grades' && (
        <>
          <div className="toolbar">
            <div className="search-bar">
              <span className="search-icon">🔍</span>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by name or roll no..."
              />
            </div>
            <select
              value={subjectFilter}
              onChange={e => setSubjectFilter(e.target.value)}
              style={{ width: 'auto' }}
            >
              <option value="All">All Subjects</option>
              {SUBJECTS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Roll No.</th>
                  <th>Subject</th>
                  <th>Midterm</th>
                  <th>Assignment</th>
                  <th>Final</th>
                  <th>Grade</th>
                  <th>GPA</th>
                  {canEdit && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.map(g => (
                  <tr key={g.id}>
                    <td style={{ fontWeight: 500, color: 'var(--text)' }}>{g.student}</td>
                    <td style={{ fontFamily: 'Syne', fontSize: '12px' }}>{g.rollNo}</td>
                    <td>{g.subject}</td>
                    <td>{g.midterm}</td>
                    <td>{g.assignment}</td>
                    <td>{g.final}</td>
                    <td>
                      <span style={{
                        fontFamily: 'Syne', fontWeight: 800,
                        color: gradeColor(g.grade), fontSize: '15px',
                      }}>{g.grade}</span>
                    </td>
                    <td style={{ fontFamily: 'Syne', fontWeight: 700 }}>{g.gpa}</td>
                    {canEdit && (
                      <td>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button className="btn btn-sm btn-secondary" onClick={() => setModal(g)}>Edit</button>
                          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(g.id)}>Del</button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="9" style={{ textAlign: 'center', padding: '40px', color: 'var(--text3)' }}>
                      No grades found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Summary Tab */}
      {activeTab === 'summary' && (
        <div className="grid-auto">
          {SUBJECTS.map(subject => {
            const subGrades = grades.filter(g => g.subject === subject);
            const avg = subGrades.length
              ? (subGrades.reduce((s, g) => s + g.gpa, 0) / subGrades.length).toFixed(2)
              : 0;
            const aCount = subGrades.filter(g => g.grade.startsWith('A')).length;
            const bCount = subGrades.filter(g => g.grade.startsWith('B')).length;
            const cCount = subGrades.filter(g => g.grade.startsWith('C')).length;
            const fCount = subGrades.filter(g => g.grade === 'F').length;
            return (
              <div key={subject} className="card">
                <h4 style={{ fontSize: '15px', marginBottom: '16px' }}>{subject}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span style={{ color: 'var(--text3)', fontSize: '13px' }}>Avg GPA</span>
                  <span style={{
                    fontFamily: 'Syne', fontWeight: 800, fontSize: '20px',
                    color: avg >= 3.5 ? 'var(--success)' : avg >= 2.5 ? 'var(--warning)' : 'var(--danger)',
                  }}>{avg || '—'}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[
                    { label: 'A', val: aCount, color: 'var(--success)' },
                    { label: 'B', val: bCount, color: 'var(--accent)' },
                    { label: 'C', val: cCount, color: 'var(--warning)' },
                    { label: 'F', val: fCount, color: 'var(--danger)' },
                  ].map(item => (
                    <div key={item.label} style={{
                      flex: 1, textAlign: 'center',
                      background: 'var(--bg2)', borderRadius: '8px', padding: '8px 4px',
                    }}>
                      <div style={{ fontFamily: 'Syne', fontWeight: 800, color: item.color }}>{item.val}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text3)' }}>{item.label}</div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '10px', fontSize: '12px', color: 'var(--text3)' }}>
                  {subGrades.length} students graded
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {modal && (
        <GradeModal
          grade={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}