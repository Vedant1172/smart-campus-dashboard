import React from 'react';
import { Search, AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';

export default function StudentTable({
  students,
  totalCount,
  searchTerm,
  setSearchTerm,
  classFilter,
  setClassFilter,
  statusFilter,
  setStatusFilter,
  sortBy,
  setSortBy,
  onSelectStudent,
  onResetFilters,
}) {
  const getInitials = (name) =>
    name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  const hasActiveFilters =
    searchTerm !== '' || classFilter !== 'ALL' || statusFilter !== 'ALL' || sortBy !== 'id';

  return (
    <div className="card-panel">
      <div className="filter-bar-top">
        <div className="panel-header" style={{ marginBottom: 0 }}>
          <div>
            <h3>Student Academic Records</h3>
            <p>
              Showing <strong>{students.length}</strong> of {totalCount} students • Click any row for full diagnostics
            </p>
          </div>
        </div>

        {/* Segmented Standing Pills */}
        <div className="segmented-pills">
          <button
            className={`seg-btn ${statusFilter === 'ALL' ? 'active' : ''}`}
            onClick={() => setStatusFilter('ALL')}
          >
            All Students
          </button>
          <button
            className={`seg-btn ${statusFilter === 'SAFE' ? 'active' : ''}`}
            onClick={() => setStatusFilter('SAFE')}
          >
            On Track
          </button>
          <button
            className={`seg-btn ${statusFilter === 'AT_RISK' ? 'active-risk' : ''}`}
            onClick={() => setStatusFilter('AT_RISK')}
          >
            At Risk
          </button>
        </div>
      </div>

      {/* Search, Division & Sort Controls */}
      <div className="toolbar">
        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search by student name or ID (e.g., MCA2604)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="filter-select"
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
        >
          <option value="ALL">All Divisions</option>
          <option value="FYMCA-A">FYMCA-A</option>
          <option value="FYMCA-B">FYMCA-B</option>
          <option value="FYMCA-C">FYMCA-C</option>
          <option value="FYMCA-D">FYMCA-D</option>
        </select>

        <select
          className="filter-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="id">Sort: Student ID</option>
          <option value="marksDesc">Marks: High to Low</option>
          <option value="marksAsc">Marks: Low to High</option>
          <option value="attendanceDesc">Attendance: High to Low</option>
          <option value="attendanceAsc">Attendance: Low to High</option>
        </select>

        {hasActiveFilters && (
          <button className="reset-btn" onClick={onResetFilters} title="Clear all filters">
            <RotateCcw size={14} /> Reset
          </button>
        )}
      </div>

      {/* Data Table */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Division</th>
              <th>Attendance</th>
              <th>Avg Marks</th>
              <th>Assignments</th>
              <th>Standing</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '32px', color: '#64748b' }}>
                  No student records match your current search or filters.
                </td>
              </tr>
            ) : (
              students.map((student) => {
                const assignPct = Math.round(
                  (student.assignmentsCompleted / student.totalAssignments) * 100
                );
                return (
                  <tr
                    key={student.id}
                    className={student.isAtRisk ? 'row-at-risk' : ''}
                    onClick={() => onSelectStudent(student)}
                  >
                    <td>
                      <div className="student-cell">
                        <div className={`avatar-circle ${student.isAtRisk ? 'avatar-risk' : ''}`}>
                          {getInitials(student.name)}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, color: '#0f172a' }}>{student.name}</div>
                          <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#4f46e5' }}>
                            {student.id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="class-tag">{student.class}</span>
                    </td>
                    <td
                      style={{
                        fontWeight: student.attendance < 75 ? 700 : 500,
                        color: student.attendance < 75 ? '#e11d48' : 'inherit',
                      }}
                    >
                      {student.attendance}%
                    </td>
                    <td
                      style={{
                        fontWeight: 700,
                        color: student.averageMarks < 40 ? '#e11d48' : '#0f172a',
                      }}
                    >
                      {student.averageMarks.toFixed(1)}%
                    </td>
                    <td>
                      <div className="progress-mini">
                        <div className="progress-mini-fill" style={{ width: `${assignPct}%` }} />
                      </div>
                      <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#64748b' }}>
                        {student.assignmentsCompleted}/{student.totalAssignments}
                      </span>
                    </td>
                    <td>
                      {student.isAtRisk ? (
                        <span className="badge badge-risk">
                          <AlertCircle size={13} /> At Risk
                        </span>
                      ) : (
                        <span className="badge badge-safe">
                          <CheckCircle2 size={13} /> On Track
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}