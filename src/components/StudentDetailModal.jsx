import React from 'react';
import { X, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function StudentDetailModal({ student, onClose }) {
  if (!student) return null;

  const reasons = [];
  if (student.attendance < 75) reasons.push(`Low attendance (${student.attendance}% < 75% required)`);
  if (student.averageMarks < 40) reasons.push(`Low aggregate marks (${student.averageMarks.toFixed(1)}% < 40% passing)`);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top">
          <div>
            <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#4f46e5' }}>
              {student.id} • {student.class}
            </span>
            <h2 style={{ fontSize: '1.35rem', marginTop: '2px' }}>{student.name}</h2>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <span className={student.isAtRisk ? 'badge badge-risk' : 'badge badge-safe'}>
            {student.isAtRisk ? <AlertTriangle size={14} /> : <CheckCircle2 size={14} />}
            {student.isAtRisk ? 'Requires Academic Attention' : 'Good Academic Standing'}
          </span>
          <span className="badge" style={{ background: '#f1f5f9', color: '#334155' }}>
            Attendance: {student.attendance}%
          </span>
          <span className="badge" style={{ background: '#f1f5f9', color: '#334155' }}>
            Assignments: {student.assignmentsCompleted}/{student.totalAssignments}
          </span>
        </div>

        <h4 style={{ fontSize: '0.88rem', marginTop: '18px', color: '#475569' }}>
          Subject-Wise Marks Breakdown
        </h4>
        <div className="subject-grid">
          {Object.entries(student.marks).map(([subject, score]) => (
            <div className="subject-box" key={subject}>
              <span>{subject}</span>
              <strong style={{ color: score < 40 ? '#dc2626' : '#0f172a' }}>{score} / 100</strong>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600 }}>
          <span>Overall Aggregate Percentage:</span>
          <span style={{ color: '#4f46e5' }}>{student.averageMarks.toFixed(2)}%</span>
        </div>

        {reasons.length > 0 && (
          <div className="alert-banner">
            <strong>Intervention Triggers:</strong>
            <ul style={{ marginLeft: '18px', marginTop: '4px' }}>
              {reasons.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}