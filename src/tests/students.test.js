
import { describe, it, expect } from 'vitest';
import studentsReducer, {
  addStudent,
  updateStudent,
  deleteStudent,
} from '../features/students/studentsSlice';

describe('Students Redux Slice', () => {
  const student = {
    studentId: 'TIU002',
    name: 'Priya Sharma',
    department: 'BCA',
    semester: '7',
    section: 'A',
    email: 'priya@gmail.com',
  };

  it('should add a student', () => {
    const state = studentsReducer(undefined, addStudent(student));

    expect(state.students).toHaveLength(1);
    expect(state.students[0].name).toBe('Priya Sharma');
  });

  it('should update a student', () => {
    let state = studentsReducer(undefined, addStudent(student));

    const studentId = state.students[0].id;

    state = studentsReducer(
      state,
      updateStudent({
        id: studentId,
        name: 'Priya Das',
      })
    );

    expect(state.students[0].name).toBe('Priya Das');
  });

  it('should delete a student', () => {
    let state = studentsReducer(undefined, addStudent(student));

    const studentId = state.students[0].id;

    state = studentsReducer(state, deleteStudent(studentId));

    expect(state.students).toHaveLength(0);
  });
});
