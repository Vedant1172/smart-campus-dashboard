import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts';

export default function ChartsSection({ students }) {
  const subjects = ['DSA', 'DBMS', 'WebTech', 'LinearAlgebra'];
  const subjectData = subjects.map((subj) => {
    const avg = students.length
      ? (students.reduce((sum, s) => sum + s.marks[subj], 0) / students.length).toFixed(1)
      : 0;
    return { subject: subj, average: Number(avg) };
  });

  const atRiskCount = students.filter((s) => s.isAtRisk).length;
  const safeCount = students.length - atRiskCount;
  const standingData = [
    { name: 'On Track', value: safeCount },
    { name: 'At Risk', value: atRiskCount },
  ];
  const PIE_COLORS = ['#10b981', '#e11d48'];

  const classes = ['FYMCA-A', 'FYMCA-B', 'FYMCA-C', 'FYMCA-D'];
  const classTrendData = classes.map((cls) => {
    const group = students.filter((s) => s.class === cls);
    const avgAtt = group.length
      ? Number((group.reduce((sum, s) => sum + s.attendance, 0) / group.length).toFixed(1))
      : 0;
    const avgMrk = group.length
      ? Number((group.reduce((sum, s) => sum + s.averageMarks, 0) / group.length).toFixed(1))
      : 0;
    return { class: cls, Attendance: avgAtt, Marks: avgMrk };
  });

  const tooltipStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 8px 20px rgba(15, 23, 42, 0.08)',
    fontSize: '0.82rem',
  };

  return (
    <div className="charts-grid">
      {/* Bar Chart */}
      <div className="card-panel">
        <div className="panel-header">
          <div>
            <h3>Subject-Wise Performance</h3>
            <p>Mean score across all enrolled students</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={subjectData}>
            <defs>
              <linearGradient id="indigoBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4f46e5" stopOpacity={0.95} />
                <stop offset="100%" stopColor="#818cf8" stopOpacity={0.8} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="subject" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#f1f5f9' }} />
            <Bar dataKey="average" fill="url(#indigoBar)" radius={[8, 8, 0, 0]} barSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="card-panel">
        <div className="panel-header">
          <div>
            <h3>Student Risk Distribution</h3>
            <p>On-track vs. academic intervention ratio</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={standingData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="48%"
              innerRadius={56}
              outerRadius={84}
              paddingAngle={5}
            >
              {standingData.map((entry, idx) => (
                <Cell key={idx} fill={PIE_COLORS[idx]} stroke="none" />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: '0.82rem' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Line Chart */}
      <div className="card-panel">
        <div className="panel-header">
          <div>
            <h3>Division Attendance vs. Marks</h3>
            <p>Comparative trend across FYMCA divisions</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={classTrendData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="class" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: '0.82rem' }} />
            <Line
              type="monotone"
              dataKey="Attendance"
              stroke="#059669"
              strokeWidth={3}
              dot={{ r: 4, fill: '#059669', strokeWidth: 2, stroke: '#fff' }}
            />
            <Line
              type="monotone"
              dataKey="Marks"
              stroke="#4f46e5"
              strokeWidth={3}
              dot={{ r: 4, fill: '#4f46e5', strokeWidth: 2, stroke: '#fff' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}