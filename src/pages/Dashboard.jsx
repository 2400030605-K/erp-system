import { useAuth, ROLES } from '../context/AuthContext';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';

const enrollmentData = [
  { month: 'Aug', students: 820 },
  { month: 'Sep', students: 940 },
  { month: 'Oct', students: 980 },
  { month: 'Nov', students: 1020 },
  { month: 'Dec', students: 990 },
  { month: 'Jan', students: 1100 },
  { month: 'Feb', students: 1150 },
];

const gradeData = [
  { grade: 'A', count: 245 },
  { grade: 'B', count: 380 },
  { grade: 'C', count: 210 },
  { grade: 'D', count: 95 },
  { grade: 'F', count: 40 },
];

const deptData = [
  { name: 'Science', value: 320, color: '#4f8ef7' },
  { name: 'Arts', value: 280, color: '#7c3aed' },
  { name: 'Commerce', value: 240, color: '#10b981' },
  { name: 'Engineering', value: 310, color: '#f59e0b' },
];

const recentActivity = [
  { id: 1, action: 'New student enrolled', name: 'Priya Sharma', dept: 'Computer Science', time: '2 min ago', icon: '👤', color: '#4f8ef7' },
  { id: 2, action: 'Grade submitted', name: 'Prof. Wilson', dept: 'Mathematics', time: '15 min ago', icon: '📝', color: '#10b981' },
  { id: 3, action: 'Attendance marked', name: 'Class 10-A', dept: '42 students', time: '1 hr ago', icon: '✅', color: '#06b6d4' },
  { id: 4, action: 'Schedule updated', name: 'Spring 2025', dept: 'All departments', time: '3 hr ago', icon: '📅', color: '#f59e0b' },
  { id: 5, action: 'Report generated', name: 'Q1 Academic Report', dept: 'Administration', time: '1 day ago', icon: '📊', color: '#7c3aed' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--surface2)', border: '1px solid var(--border2)',
        borderRadius: '8px', padding: '10px 14px',
      }}>
        <p style={{ color: 'var(--text3)', fontSize: '12px', marginBottom: '4px' }}>{label}</p>
        <p style={{ color: 'var(--accent)', fontFamily: 'Syne', fontWeight: 700 }}>{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { user } = useAuth();

  const getWelcomeMsg = () => {
    if (user?.role === ROLES.STUDENT) return "Here's your academic overview";
    if (user?.role === ROLES.TEACHER) return "Manage your classes and students";
    return "Here's what's happening in your institution today";
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Morning' : hour < 17 ? 'Afternoon' : 'Evening';

  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

      {/* Welcome Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--surface) 0%, var(--surface2) 100%)',
        border: '1px solid var(--border)', borderRadius: '16px',
        padding: '28px 32px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '-40px', right: '-40px',
          width: '200px', height: '200px',
          background: 'radial-gradient(circle, rgba(79,142,247,0.1) 0%, transparent 70%)',
        }} />
        <h2 style={{ fontSize: '24px', marginBottom: '6px' }}>
          Good {greeting}, {user?.name?.split(' ')[0]}! 👋
        </h2>
        <p style={{ color: 'var(--text3)' }}>{getWelcomeMsg()}</p>

        <div style={{ display: 'flex', gap: '20px', marginTop: '20px', flexWrap: 'wrap' }}>
          {[
            { label: "Today's Classes", value: '6', icon: '📚' },
            { label: 'Pending Tasks', value: '4', icon: '⏰' },
            { label: 'Messages', value: '12', icon: '💬' },
          ].map(item => (
            <div key={item.label} style={{
              background: 'var(--bg2)', borderRadius: '10px',
              padding: '12px 20px', display: 'flex',
              alignItems: 'center', gap: '10px',
              border: '1px solid var(--border)',
            }}>
              <span style={{ fontSize: '20px' }}>{item.icon}</span>
              <div>
                <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '20px', lineHeight: 1 }}>{item.value}</div>
                <div style={{ fontSize: '12px', color: 'var(--text3)' }}>{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {[
          { label: 'Total Students', value: '1,150', change: '+5.2%', up: true, icon: '👨‍🎓', color: 'blue' },
          { label: 'Active Teachers', value: '68', change: '+2', up: true, icon: '👨‍🏫', color: 'purple' },
          { label: 'Avg Attendance', value: '87.4%', change: '+1.2%', up: true, icon: '📋', color: 'cyan' },
          { label: 'Pass Rate', value: '92.1%', change: '+0.8%', up: true, icon: '🏆', color: 'green' },
          { label: 'Courses', value: '124', change: '+8', up: true, icon: '📚', color: 'orange' },
        ].map(stat => (
          <div key={stat.label} className={`stat-card ${stat.color}`}>
            <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
            <div className="stat-number">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
            <div className={`stat-change ${stat.up ? 'up' : 'down'}`}>
              {stat.up ? '↑' : '↓'} {stat.change} this month
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '20px' }}>

        {/* Enrollment Area Chart */}
        <div className="card">
          <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>Student Enrollment Trend</h3>
          <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '20px' }}>Monthly enrollment over the academic year</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={enrollmentData}>
              <defs>
                <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f8ef7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4f8ef7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" stroke="var(--text3)" fontSize={12} />
              <YAxis stroke="var(--text3)" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="students" stroke="#4f8ef7" fill="url(#colorStudents)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Department Pie Chart */}
        <div className="card">
          <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>By Department</h3>
          <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '16px' }}>Student distribution</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={deptData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {deptData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value, name) => [value, name]} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '8px' }}>
            {deptData.map(d => (
              <div key={d.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: d.color }} />
                  <span style={{ fontSize: '12px', color: 'var(--text3)' }}>{d.name}</span>
                </div>
                <span style={{ fontSize: '12px', fontFamily: 'Syne', fontWeight: 600 }}>{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grade Distribution + Recent Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

        {/* Bar Chart */}
        <div className="card">
          <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>Grade Distribution</h3>
          <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '20px' }}>Current semester results</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={gradeData} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="grade" stroke="var(--text3)" fontSize={12} />
              <YAxis stroke="var(--text3)" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {gradeData.map((entry, i) => (
                  <Cell key={i} fill={['#4f8ef7', '#10b981', '#f59e0b', '#f97316', '#ef4444'][i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Recent Activity</h3>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {recentActivity.map((activity, i) => (
              <div key={activity.id} style={{
                display: 'flex', alignItems: 'flex-start', gap: '14px',
                padding: '12px 0',
                borderBottom: i < recentActivity.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '9px',
                  background: activity.color + '18',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '16px', flexShrink: 0,
                }}>
                  {activity.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '13px', fontWeight: 500 }}>{activity.action}</p>
                  <p style={{ fontSize: '12px', color: 'var(--text3)', marginTop: '1px' }}>
                    {activity.name} · {activity.dept}
                  </p>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text3)', flexShrink: 0 }}>{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}