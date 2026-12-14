
import { useSelector } from 'react-redux';
import Students from './pages/Students';
import Attendance from './pages/Attendance';
import Reports from './pages/Reports';

function App() {
  const students = useSelector((state) => state.students.students);
  const attendance = useSelector((state) => state.attendance.records);

  return (
    <div>
      <header>
        <h1>Student Attendance Management System</h1>
        <p>Manage students and track attendance efficiently.</p>
      </header>

      <main>
        <section>
          <h2>Dashboard Overview</h2>

          <div className="dashboard-cards">
            <div className="card">
              <h3>Total Students</h3>
              <p>{students.length}</p>
            </div>

            <div className="card">
              <h3>Attendance Records</h3>
              <p>{attendance.length}</p>
            </div>
          </div>
        </section>

        <Students />
        <Attendance />
        <Reports />
      </main>
    </div>
  );
}

export default App;
