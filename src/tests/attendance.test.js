
import { describe, it, expect } from 'vitest';

import attendanceReducer, {
  markAttendance,
  updateAttendance,
  deleteAttendance,
  selectAttendanceSummary,
} from '../features/attendance/attendanceSlice';

describe('Attendance Redux Slice', () => {
  const attendance = {
    studentId: 'student-1',
    studentName: 'Rahul Sharma',
    subject: 'Computer Science',
    date: '2026-12-14',
    semester: '7',
    section: 'A',
    status: 'P',
  };

  it('should mark attendance', () => {
    const state = attendanceReducer(
      undefined,
      markAttendance(attendance)
    );

    expect(state.records).toHaveLength(1);
    expect(state.records[0].status).toBe('P');
  });

  it('should update attendance status', () => {
    let state = attendanceReducer(
      undefined,
      markAttendance(attendance)
    );

    const recordId = state.records[0].id;

    state = attendanceReducer(
      state,
      updateAttendance({
        id: recordId,
        status: 'A',
      })
    );

    expect(state.records[0].status).toBe('A');
  });

  it('should delete an attendance record', () => {
    let state = attendanceReducer(
      undefined,
      markAttendance(attendance)
    );

    const recordId = state.records[0].id;

    state = attendanceReducer(
      state,
      deleteAttendance(recordId)
    );

    expect(state.records).toHaveLength(0);
  });

  it('should calculate attendance summary', () => {
    const state = attendanceReducer(
      undefined,
      markAttendance(attendance)
    );

    const summary = selectAttendanceSummary({
      attendance: state,
    });

    expect(summary.total).toBe(1);
    expect(summary.present).toBe(1);
    expect(summary.absent).toBe(0);
  });
});
