import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend
} from 'recharts';

const deptPerformance = [
  { dept: 'CS', avgGpa: 3.4, passRate: 94, attendance: 88 },
  { dept: 'EE', avgGpa: 3.1, passRate: 90, attendance: 85 },
  { dept: 'ME', avgGpa: 2.9, passRate: 86, attendance: 82 },
  { dept: 'BA', avgGpa: 3.3, passRate: 92, attendance: 86 },
  { dept: 'BIO', avgGpa: 3.6, passRate: 96, attendance: 92 },
  { dept: 'PHY', avgGpa: 3.2, passRate: 88, attendance: 84 },
];

const monthlyTrend = [
  { month: 'Sep', enrolled: 820, graduated: 0, withdrawn: 5 },
  { month: 'Oct', enrolled: 940, graduated: 0, withdrawn: 8 },
  { month: 'Nov', enrolled: 980, graduated: 0, withdrawn: 10 },
  { month: 'Dec', enrolled: 990, graduated: 0, withdrawn: 6 },
  { month: 'Jan', enrolled: 1050, graduated: 12, withdrawn: 4 },
  { month: 'Feb', enrolled: 1150, graduated: 25, withdrawn: 7 },
];

const feeStatus = [
  { name: 'Paid', value: 820, color: '#10b981' },
  { name: 'Pending', value: 210, color: '#f59e0b' },
  { name: 'Overdue', value: 120, color: '#ef4444' },
];

const attendanceTrend = [
  { month: 'Sep', avg: 92 },
  { month: 'Oct', avg: 89 },
  { month: 'Nov', avg: 85 },
  { month: 'Dec', avg: 80 },
  { month: 'Jan', avg: 86 },
  { month: 'Feb', avg: 88 },
];

const REPORT_TYPES = [
  { id: 'academic', label: 'Academic Performance', icon: '📊', desc: 'GPA, grades, pass/fail statistics' },
  { id: 'attendance', label: 'Attendance Report', icon: '📋', desc: 'Daily, monthly attendance trends' },
  { id: 'financial', label: 'Fee Collection', icon: '💰', desc: 'Payment status, pending dues' },
  { id: 'enrollment', label: 'Enrollment Report', icon: '👥', desc: 'Student enrollment by dept/year' },
  { id: 'faculty', label: 'Faculty Report', icon: '👨‍🏫', desc: 'Teacher performance, workload' },
  { id: 'exam', label: 'Exam Results', icon: '📝', desc: 'Semester-wise exam analytics' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--surface2)', border: '1px solid var(--border2)',
        borderRadius: '8px', padding: '10px 14px',
      }}>
        <p style={{ color: 'var(--text3)', fontSize: '12px', marginBottom: '6px' }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, fontFamily: 'Syne', fontWeight: 700, fontSize: '13px' }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Reports() {
  const [activeReport, setActiveReport] = useState('academic');
  const [dateRange, setDateRange] = useState({ from: '2024-09-01', to: '2025-02-28' });
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
      setTimeout(() => setGenerated(false), 3000);
    }, 1500);
  };

  return (
    <div className="page-enter">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Reports</h1>
          <p>Institutional analytics and data insights</p>
        </div>
        <button
          className="btn btn-secondary"
          onClick={handleGenerate}
          disabled={generating}
        >
          {generating ? '⏳ Generating...' : generated ? '✓ Generated!' : '📥 Export Report'}
        </button>
      </div>

      {/* Report Type Selector */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '12px', marginBottom: '28px',
      }}>
        {REPORT_TYPES.map(r => (
          <button
            key={r.id}
            onClick={() => setActiveReport(r.id)}
            style={{
              background: activeReport === r.id ? 'rgba(79,142,247,0.1)' : 'var(--surface)',
              border: `1px solid ${activeReport === r.id ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: '12px', padding: '14px 16px',
              cursor: 'pointer', textAlign: 'left',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              if (activeReport !== r.id) {
                e.currentTarget.style.borderColor = 'var(--border2)';
                e.currentTarget.style.background = 'var(--surface2)';
              }
            }}
            onMouseLeave={e => {
              if (activeReport !== r.id) {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.background = 'var(--surface)';
              }
            }}
          >
            <div style={{ fontSize: '22px', marginBottom: '8px' }}>{r.icon}</div>
            <div style={{
              fontFamily: 'Syne', fontWeight: 700, fontSize: '13px',
              color: activeReport === r.id ? 'var(--accent)' : 'var(--text)',
              marginBottom: '3px',
            }}>{r.label}</div>
            <div style={{ fontSize: '11px', color: 'var(--text3)' }}>{r.desc}</div>
          </button>
        ))}
      </div>

      {/* Date Range Filter */}
      <div className="card" style={{
        marginBottom: '24px', display: 'flex',
        gap: '20px', alignItems: 'center', flexWrap: 'wrap',
      }}>
        <span style={{ fontSize: '13px', color: 'var(--text3)', fontFamily: 'Syne', fontWeight: 600, flexShrink: 0 }}>
          Period:
        </span>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            type="date" value={dateRange.from}
            onChange={e => setDateRange(r => ({ ...r, from: e.target.value }))}
            style={{ width: 'auto' }}
          />
          <span style={{ color: 'var(--text3)' }}>→</span>
          <input
            type="date" value={dateRange.to}
            onChange={e => setDateRange(r => ({ ...r, to: e.target.value }))}
            style={{ width: 'auto' }}
          />
        </div>
        <button className="btn btn-primary btn-sm">Apply Filter</button>
      </div>

      {/* Academic Performance Report */}
      {activeReport === 'academic' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

          {/* Summary Stats */}
          <div className="stats-grid">
            {[
              { label: 'Overall Pass Rate', value: '92.1%', icon: '🏆', color: 'green' },
              { label: 'Avg GPA', value: '3.25', icon: '📈', color: 'blue' },
              { label: 'Top Performers', value: '245', icon: '⭐', color: 'purple' },
              { label: 'Failing Students', value: '40', icon: '⚠️', color: 'orange' },
            ].map(stat => (
              <div key={stat.label} className={`stat-card ${stat.color}`}>
                <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
                <div className="stat-number">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

            {/* Dept GPA Bar Chart */}
            <div className="card">
              <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>Avg GPA by Department</h3>
              <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '20px' }}>
                Average GPA comparison across departments
              </p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={deptPerformance} barSize={30}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="dept" stroke="var(--text3)" fontSize={12} />
                  <YAxis domain={[0, 4]} stroke="var(--text3)" fontSize={12} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="avgGpa" name="Avg GPA" radius={[4, 4, 0, 0]}>
                    {deptPerformance.map((_, i) => (
                      <Cell key={i} fill={['#4f8ef7', '#7c3aed', '#10b981', '#f59e0b', '#06b6d4', '#ef4444'][i]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pass Rate Bar Chart */}
            <div className="card">
              <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>Pass Rate by Department</h3>
              <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '20px' }}>
                Percentage of students passing all subjects
              </p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={deptPerformance} barSize={30}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="dept" stroke="var(--text3)" fontSize={12} />
                  <YAxis domain={[80, 100]} stroke="var(--text3)" fontSize={12} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="passRate" name="Pass Rate %" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Enrollment Trend Line Chart */}
          <div className="card">
            <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>Enrollment Trends</h3>
            <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '20px' }}>
              Monthly enrollment, graduations and withdrawals
            </p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--text3)" fontSize={12} />
                <YAxis stroke="var(--text3)" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line type="monotone" dataKey="enrolled" name="Enrolled" stroke="#4f8ef7" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="graduated" name="Graduated" stroke="#10b981" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="withdrawn" name="Withdrawn" stroke="#ef4444" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Attendance Report */}
      {activeReport === 'attendance' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

          <div className="stats-grid">
            {[
              { label: 'Overall Avg Attendance', value: '87.4%', icon: '📋', color: 'cyan' },
              { label: 'Perfect Attendance', value: '112', icon: '✅', color: 'green' },
              { label: 'Below 75%', value: '89', icon: '⚠️', color: 'orange' },
              { label: 'Chronic Absent', value: '23', icon: '🚨', color: 'purple' },
            ].map(stat => (
              <div key={stat.label} className={`stat-card ${stat.color}`}>
                <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
                <div className="stat-number">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="card">
            <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>Monthly Attendance Trend</h3>
            <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '20px' }}>
              Average attendance percentage per month
            </p>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={attendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--text3)" fontSize={12} />
                <YAxis domain={[70, 100]} stroke="var(--text3)" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone" dataKey="avg" name="Avg Attendance %"
                  stroke="#06b6d4" strokeWidth={2}
                  dot={{ fill: '#06b6d4', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Dept attendance table */}
          <div className="card">
            <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Attendance by Department</h3>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>Avg Attendance</th>
                    <th>Students Below 75%</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {deptPerformance.map(d => (
                    <tr key={d.dept}>
                      <td style={{ fontWeight: 500, color: 'var(--text)' }}>{d.dept}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{ width: '80px', height: '6px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                            <div style={{
                              height: '100%', width: `${d.attendance}%`,
                              background: d.attendance >= 85 ? 'var(--success)' : 'var(--warning)',
                              borderRadius: '3px',
                            }} />
                          </div>
                          <span style={{ fontFamily: 'Syne', fontWeight: 700 }}>{d.attendance}%</span>
                        </div>
                      </td>
                      <td>{Math.floor(Math.random() * 20) + 5}</td>
                      <td>
                        <span className={`badge ${d.attendance >= 85 ? 'badge-success' : 'badge-warning'}`}>
                          {d.attendance >= 85 ? 'Good' : 'Needs Attention'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Financial Report */}
      {activeReport === 'financial' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

          <div className="card">
            <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Fee Collection Status</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={feeStatus} cx="50%" cy="50%"
                  outerRadius={80} dataKey="value" paddingAngle={3}
                >
                  {feeStatus.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Fee Summary</h3>
            {feeStatus.map(f => (
              <div key={f.name} style={{
                display: 'flex', justifyContent: 'space-between',
                padding: '14px 0', borderBottom: '1px solid var(--border)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: f.color }} />
                  <span style={{ fontSize: '14px' }}>{f.name}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'Syne', fontWeight: 800, color: f.color }}>{f.value}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text3)' }}>students</div>
                </div>
              </div>
            ))}
            <div style={{
              marginTop: '16px', padding: '14px',
              background: 'var(--bg2)', borderRadius: '8px',
            }}>
              <div style={{ fontSize: '13px', color: 'var(--text3)', marginBottom: '4px' }}>Collection Rate</div>
              <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '28px', color: 'var(--success)' }}>
                {Math.round((820 / 1150) * 100)}%
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Other Reports Placeholder */}
      {(activeReport !== 'academic' && activeReport !== 'attendance' && activeReport !== 'financial') && (
        <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>
            {REPORT_TYPES.find(r => r.id === activeReport)?.icon}
          </div>
          <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>
            {REPORT_TYPES.find(r => r.id === activeReport)?.label}
          </h3>
          <p style={{ color: 'var(--text3)', marginBottom: '24px' }}>
            {REPORT_TYPES.find(r => r.id === activeReport)?.desc}
          </p>
          <button
            className="btn btn-primary"
            onClick={handleGenerate}
            disabled={generating}
          >
            {generating ? '⏳ Generating Report...' : '📊 Generate Report'}
          </button>
          {generated && (
            <p style={{ color: 'var(--success)', marginTop: '12px', fontSize: '14px' }}>
              ✓ Report generated successfully!
            </p>
          )}
        </div>
      )}

    </div>
  );
}