import React from 'react';
import { Users, CalendarCheck, Award, AlertTriangle } from 'lucide-react';

export default function SummaryCards({ students }) {
  const totalStudents = students.length;

  const avgAttendance = totalStudents
    ? (students.reduce((sum, s) => sum + s.attendance, 0) / totalStudents).toFixed(1)
    : 0;

  const avgMarks = totalStudents
    ? (students.reduce((sum, s) => sum + s.averageMarks, 0) / totalStudents).toFixed(1)
    : 0;

  const atRiskCount = students.filter((s) => s.isAtRisk).length;

  const cards = [
    {
      label: 'Total Students',
      value: totalStudents,
      sub: 'Enrolled across 4 divisions',
      icon: <Users size={20} color="#4f46e5" />,
      iconBg: '#eef2ff',
    },
    {
      label: 'Average Attendance',
      value: `${avgAttendance}%`,
      sub: 'Minimum threshold: 75%',
      icon: <CalendarCheck size={20} color="#059669" />,
      iconBg: '#ecfdf5',
    },
    {
      label: 'Average Marks',
      value: `${avgMarks}%`,
      sub: 'Across 4 core subjects',
      icon: <Award size={20} color="#0284c7" />,
      iconBg: '#e0f2fe',
    },
    {
      label: 'At-Risk Students',
      value: atRiskCount,
      sub: 'Attendance < 75% or Marks < 40%',
      icon: <AlertTriangle size={20} color="#dc2626" />,
      iconBg: '#fef2f2',
    },
  ];

  return (
    <div className="kpi-grid">
      {cards.map((card, index) => (
        <div className="kpi-card" key={index}>
          <div>
            <div className="kpi-label">{card.label}</div>
            <div className="kpi-value">{card.value}</div>
            <div className="kpi-sub">{card.sub}</div>
          </div>
          <div className="kpi-icon" style={{ backgroundColor: card.iconBg }}>
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
}