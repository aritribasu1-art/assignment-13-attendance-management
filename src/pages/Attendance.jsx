
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { markAttendance } from '../features/attendance/attendanceSlice';

function Attendance() {
  const dispatch = useDispatch();

  const students = useSelector((state) => state.students.students);

  const [date, setDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const [subject, setSubject] = useState('');
  const [semester, setSemester] = useState('All');
  const [section, setSection] = useState('All');
  const [statuses, setStatuses] = useState({});

  const filteredStudents = students.filter((student) => {
    const semesterMatch =
      semester === 'All' || student.semester === semester;

    const sectionMatch =
      section === 'All' || student.section === section;

    return semesterMatch && sectionMatch;
  });

  const handleStatusChange = (studentId, status) => {
    setStatuses((previous) => ({
      ...previous,
      [studentId]: status,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!subject) {
      alert('Please select a subject.');
      return;
    }

    const markedStudents = filteredStudents.filter(
      (student) => statuses[student.id]
    );

    if (markedStudents.length === 0) {
      alert('Please mark attendance for at least one student.');
      return;
    }

    markedStudents.forEach((student) => {
      dispatch(
        markAttendance({
          studentId: student.id,
          studentName: student.name,
          subject,
          date,
          semester: student.semester,
          section: student.section,
          status: statuses[student.id],
        })
      );
    });

    setStatuses({});
    alert('Attendance saved successfully!');
  };

  return (
    <section className="attendance-section">
      <h2>Mark Attendance</h2>

      <form onSubmit={handleSubmit}>
        <div className="attendance-filters">
          <div>
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            >
              <option value="">Select Subject</option>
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
              onChange={(e) => setSemester(e.target.value)}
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
            <label>Section</label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
            >
              <option value="All">All Sections</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
            </select>
          </div>
        </div>

        <h3>Student Attendance List</h3>

        {filteredStudents.length === 0 ? (
          <p>No students found. Please add students first.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Attendance Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.studentId}</td>
                    <td>{student.name}</td>
                    <td>
                      <select
                        value={statuses[student.id] || ''}
                        onChange={(e) =>
                          handleStatusChange(student.id, e.target.value)
                        }
                      >
                        <option value="">Select Status</option>
                        <option value="P">Present</option>
                        <option value="A">Absent</option>
                        <option value="PL">Internship Placed</option>
                        <option value="E">Official Engagement</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <button type="submit" disabled={filteredStudents.length === 0}>
          Save Attendance
        </button>
      </form>
    </section>
  );
}

export default Attendance;
