
import { useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import {
  setSubject,
  setSemester,
  setDateRange,
  setAttendanceThreshold,
} from '../features/filters/filtersSlice';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

function Reports() {
  const dispatch = useDispatch();

  const students = useSelector((state) => state.students.students);
  const records = useSelector((state) => state.attendance.records);

  const {
    subject,
    semester,
    startDate,
    endDate,
    attendanceThreshold,
  } = useSelector((state) => state.filters);

  const [filteredStudentId, setFilteredStudentId] = useState('All');

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      return (
        (subject === 'All' || record.subject === subject) &&
        (semester === 'All' || record.semester === semester) &&
        (!startDate || record.date >= startDate) &&
        (!endDate || record.date <= endDate)
      );
    });
  }, [records, subject, semester, startDate, endDate]);

  const studentReports = students
    .filter(
      (student) =>
        filteredStudentId === 'All' ||
        student.id === filteredStudentId
    )
    .map((student) => {
      const studentRecords = filteredRecords.filter(
        (record) =>
          record.studentId === student.id &&
          ['P', 'A'].includes(record.status)
      );

      const present = studentRecords.filter(
        (record) => record.status === 'P'
      ).length;

      const total = studentRecords.length;

      return {
        ...student,
        total,
        present,
        percentage:
          total > 0
            ? Number(((present / total) * 100).toFixed(1))
            : 0,
      };
    });

  const lowAttendance = studentReports.filter(
    (student) =>
      student.total > 0 &&
      student.percentage < attendanceThreshold
  );

  const selectedRecords = filteredRecords.filter(
    (record) =>
      filteredStudentId === 'All' ||
      record.studentId === filteredStudentId
  );

  const filteredSummary = {
    total: selectedRecords.length,
    present: selectedRecords.filter((r) => r.status === 'P').length,
    absent: selectedRecords.filter((r) => r.status === 'A').length,
    placed: selectedRecords.filter((r) => r.status === 'PL').length,
    engagement: selectedRecords.filter((r) => r.status === 'E').length,
  };

  const chartData = [
    { status: 'Present', count: filteredSummary.present },
    { status: 'Absent', count: filteredSummary.absent },
    { status: 'Placed', count: filteredSummary.placed },
    { status: 'Engagement', count: filteredSummary.engagement },
  ];

  const exportCSV = () => {
    const headers = [
      'Student ID',
      'Name',
      'Department',
      'Semester',
      'Section',
      'Total Classes',
      'Present',
      'Attendance Percentage',
    ];

    const rows = studentReports.map((student) => [
      student.studentId,
      student.name,
      student.department,
      student.semester,
      student.section,
      student.total,
      student.present,
      `${student.percentage}%`,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? '').replace(/"/g, '""')}"`
          )
          .join(',')
      )
      .join('\r\n');

    const blob = new Blob(['\uFEFF', csvContent], {
      type: 'text/csv;charset=utf-8;',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'attendance-report.csv';

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section className="reports-section">
      <h2>Attendance Reports</h2>

      <h3>Report Filters</h3>

      <div className="attendance-filters">
        <div>
          <label>Student</label>
          <select
            value={filteredStudentId}
            onChange={(e) => setFilteredStudentId(e.target.value)}
          >
            <option value="All">All Students</option>

            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.name} ({student.studentId})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Subject</label>
          <select
            value={subject}
            onChange={(e) => dispatch(setSubject(e.target.value))}
          >
            <option value="All">All Subjects</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Database Management">Database Management</option>
            <option value="Web Development">Web Development</option>
            <option value="Artificial Intelligence">Artificial Intelligence</option>
          </select>
        </div>

        <div>
          <label>Semester</label>
          <select
            value={semester}
            onChange={(e) => dispatch(setSemester(e.target.value))}
          >
            <option value="All">All Semesters</option>

            {[1, 2, 3, 4, 5, 6, 7, 8].map((value) => (
              <option key={value} value={String(value)}>
                Semester {value}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) =>
              dispatch(setDateRange({ startDate: e.target.value, endDate }))
            }
          />
        </div>

        <div>
          <label>End Date</label>
          <input
            type="date"
            value={endDate}
            min={startDate || undefined}
            onChange={(e) =>
              dispatch(setDateRange({ startDate, endDate: e.target.value }))
            }
          />
        </div>
      </div>

      <h3>Attendance Summary</h3>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Records</h3>
          <p>{filteredSummary.total}</p>
        </div>

        <div className="card">
          <h3>Present</h3>
          <p>{filteredSummary.present}</p>
        </div>

        <div className="card">
          <h3>Absent</h3>
          <p>{filteredSummary.absent}</p>
        </div>

        <div className="card">
          <h3>Internship Placed</h3>
          <p>{filteredSummary.placed}</p>
        </div>

        <div className="card">
          <h3>Official Engagement</h3>
          <p>{filteredSummary.engagement}</p>
        </div>
      </div>

      <h3>Attendance Status Chart</h3>

      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="status" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#263b63" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h3>Individual Attendance Percentage</h3>

      <button
        type="button"
        onClick={exportCSV}
        style={{
          backgroundColor: '#263b63',
          color: 'white',
          padding: '12px 20px',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          margin: '10px 0 20px',
          fontWeight: 'bold',
        }}
      >
        Export Attendance Report (CSV)
      </button>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Total Classes</th>
              <th>Present</th>
              <th>Attendance %</th>
            </tr>
          </thead>

          <tbody>
            {studentReports.map((student) => (
              <tr key={student.id}>
                <td>{student.studentId}</td>
                <td>{student.name}</td>
                <td>{student.total}</td>
                <td>{student.present}</td>
                <td>{student.percentage}%</td>
              </tr>
            ))}

            {studentReports.length === 0 && (
              <tr>
                <td colSpan="5">No students found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <h3>Low Attendance Alert</h3>

      <div className="attendance-filters">
        <div>
          <label>Minimum Attendance Threshold (%)</label>
          <input
            type="number"
            min="0"
            max="100"
            value={attendanceThreshold}
            onChange={(e) =>
              dispatch(
                setAttendanceThreshold(
                  Math.min(100, Math.max(0, Number(e.target.value)))
                )
              )
            }
          />
        </div>
      </div>

      {lowAttendance.length === 0 ? (
        <p>No students are below the attendance threshold.</p>
      ) : (
        <ul>
          {lowAttendance.map((student) => (
            <li key={student.id}>
              {student.name} ({student.studentId}) — {student.percentage}%
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Reports;
