
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addStudent,
  updateStudent,
  deleteStudent,
} from '../features/students/studentsSlice';
import { setSearch } from '../features/filters/filtersSlice';

function Students() {
  const dispatch = useDispatch();

  const students = useSelector((state) => state.students.students);
  const search = useSelector((state) => state.filters.search);

  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [semesterFilter, setSemesterFilter] = useState('All');
  const [sectionFilter, setSectionFilter] = useState('All');

  const [form, setForm] = useState({
    studentId: '',
    name: '',
    department: '',
    semester: '',
    section: '',
    email: '',
  });

  const [editingId, setEditingId] = useState(null);

  const departments = [
    ...new Set(students.map((student) => student.department)),
  ];

  const filteredStudents = students.filter((student) => {
    const query = search.toLowerCase();

    const searchMatch =
      student.name.toLowerCase().includes(query) ||
      student.studentId.toLowerCase().includes(query);

    const departmentMatch =
      departmentFilter === 'All' ||
      student.department === departmentFilter;

    const semesterMatch =
      semesterFilter === 'All' ||
      student.semester === semesterFilter;

    const sectionMatch =
      sectionFilter === 'All' ||
      student.section === sectionFilter;

    return (
      searchMatch &&
      departmentMatch &&
      semesterMatch &&
      sectionMatch
    );
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      dispatch(
        updateStudent({
          id: editingId,
          ...form,
        })
      );

      setEditingId(null);
    } else {
      dispatch(addStudent(form));
    }

    setForm({
      studentId: '',
      name: '',
      department: '',
      semester: '',
      section: '',
      email: '',
    });
  };

  const handleEdit = (student) => {
    setForm({
      studentId: student.studentId,
      name: student.name,
      department: student.department,
      semester: student.semester,
      section: student.section,
      email: student.email,
    });

    setEditingId(student.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      dispatch(deleteStudent(id));
    }
  };

  const resetFilters = () => {
    dispatch(setSearch(''));
    setDepartmentFilter('All');
    setSemesterFilter('All');
    setSectionFilter('All');
  };

  return (
    <section className="students-section">
      <h2>Student Management</h2>

      <form className="student-form" onSubmit={handleSubmit}>
        <h3>{editingId ? 'Edit Student' : 'Add New Student'}</h3>

        <input
          name="studentId"
          placeholder="Student ID"
          value={form.studentId}
          onChange={handleChange}
          required
        />

        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />

        <input
          name="semester"
          placeholder="Semester"
          value={form.semester}
          onChange={handleChange}
          required
        />

        <input
          name="section"
          placeholder="Section"
          value={form.section}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editingId ? 'Update Student' : 'Add Student'}
        </button>
      </form>

      <div className="student-list">
        <h3>Student Records</h3>

        <input
          className="search-input"
          placeholder="Search by student ID or name"
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />

        <div className="student-filters">
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            <option value="All">All Departments</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>

          <select
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
          >
            <option value="All">All Semesters</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
              <option key={semester} value={String(semester)}>
                Semester {semester}
              </option>
            ))}
          </select>

          <select
            value={sectionFilter}
            onChange={(e) => setSectionFilter(e.target.value)}
          >
            <option value="All">All Sections</option>
            {['A', 'B', 'C', 'D'].map((section) => (
              <option key={section} value={section}>
                Section {section}
              </option>
            ))}
          </select>

          <button type="button" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>

        {filteredStudents.length === 0 ? (
          <p>No students found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Section</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.studentId}</td>
                    <td>{student.name}</td>
                    <td>{student.department}</td>
                    <td>{student.semester}</td>
                    <td>{student.section}</td>
                    <td>{student.email}</td>
                    <td>
                      <button type="button" onClick={() => handleEdit(student)}>
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default Students;
