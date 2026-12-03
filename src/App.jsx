import React, { useState, useEffect } from 'react';
import { GraduationCap } from 'lucide-react';
import rawStudents from './data/students.json';
import SummaryCards from './components/SummaryCards';
import ChartsSection from './components/ChartsSection';
import Leaderboard from './components/Leaderboard';
import StudentTable from './components/StudentTable';
import StudentDetailModal from './components/StudentDetailModal';
import './App.css';

export default function App() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [classFilter, setClassFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('id');
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    const enrichedData = rawStudents.map((student) => {
      const scores = Object.values(student.marks);
      const averageMarks = scores.reduce((sum, val) => sum + val, 0) / scores.length;
      const isAtRisk = student.attendance < 75 || averageMarks < 40;

      return {
        ...student,
        averageMarks,
        isAtRisk,
      };
    });
    setStudents(enrichedData);
  }, []);

  const handleResetFilters = () => {
    setSearchTerm('');
    setClassFilter('ALL');
    setStatusFilter('ALL');
    setSortBy('id');
  };

  const filteredStudents = students
    .filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesClass = classFilter === 'ALL' || student.class === classFilter;

      const matchesStatus =
        statusFilter === 'ALL' ||
        (statusFilter === 'AT_RISK' && student.isAtRisk) ||
        (statusFilter === 'SAFE' && !student.isAtRisk);

      return matchesSearch && matchesClass && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'marksDesc') return b.averageMarks - a.averageMarks;
      if (sortBy === 'marksAsc') return a.averageMarks - b.averageMarks;
      if (sortBy === 'attendanceDesc') return b.attendance - a.attendance;
      if (sortBy === 'attendanceAsc') return a.attendance - b.attendance;
      return a.id.localeCompare(b.id);
    });

  return (
    <>
      {/* Sticky Top Navbar */}
      <nav className="top-navbar">
        <div className="navbar-inner">
          <div className="brand-group">
            <div className="brand-logo">
              <GraduationCap size={22} />
            </div>
            <div>
              <h1>Smart Campus Analytics</h1>
              <p>Academic Performance, Attendance &amp; Risk Intelligence</p>
            </div>
          </div>

          <div className="nav-pills">
            <span className="live-pill">
              <span className="live-dot" /> Live JSON Sync
            </span>
            <span className="semester-pill">MCA • 2026–27</span>
          </div>
        </div>
      </nav>

      <div className="dashboard-container">
        <SummaryCards students={students} />

        <ChartsSection students={students} />

        <div className="main-split">
          <StudentTable
            students={filteredStudents}
            totalCount={students.length}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            classFilter={classFilter}
            setClassFilter={setClassFilter}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
            onSelectStudent={setSelectedStudent}
            onResetFilters={handleResetFilters}
          />

          <Leaderboard students={students} onSelectStudent={setSelectedStudent} />
        </div>

        <StudentDetailModal
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      </div>
    </>
  );
}