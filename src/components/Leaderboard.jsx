import React from 'react';
import { Trophy } from 'lucide-react';

export default function Leaderboard({ students, onSelectStudent }) {
  const topPerformers = [...students]
    .sort((a, b) => b.averageMarks - a.averageMarks)
    .slice(0, 5);

  const getRankClass = (idx) => {
    if (idx === 0) return 'rank-pill rank-1';
    if (idx === 1) return 'rank-pill rank-2';
    if (idx === 2) return 'rank-pill rank-3';
    return 'rank-pill';
  };

  return (
    <div className="card-panel">
      <div className="panel-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              background: '#fffbeb',
              padding: '8px',
              borderRadius: '10px',
              border: '1px solid #fde68a',
              display: 'flex',
            }}
          >
            <Trophy size={18} color="#d97706" />
          </div>
          <div>
            <h3>Top Performers</h3>
            <p>Merit leaderboard by aggregate score</p>
          </div>
        </div>
      </div>

      <div className="leaderboard-list">
        {topPerformers.map((student, index) => (
          <div
            className={`leader-item ${index === 0 ? 'leader-top-1' : ''}`}
            key={student.id}
            onClick={() => onSelectStudent(student)}
          >
            <div className="leader-left">
              <div className={getRankClass(index)}>#{index + 1}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#0f172a' }}>
                  {student.name}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#64748b' }}>
                  {student.id} • {student.class}
                </div>
              </div>
            </div>
            <div className="leader-score">{student.averageMarks.toFixed(1)}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}