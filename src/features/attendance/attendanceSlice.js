
import { createSlice, createSelector, nanoid } from '@reduxjs/toolkit';

const initialState = {
  records: [],
};

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,

  reducers: {
    markAttendance: {
      reducer: (state, action) => {
        const newRecord = action.payload;

        const existingIndex = state.records.findIndex(
          (record) =>
            record.studentId === newRecord.studentId &&
            record.subject === newRecord.subject &&
            record.date === newRecord.date
        );

        if (existingIndex !== -1) {
          state.records[existingIndex] = newRecord;
        } else {
          state.records.push(newRecord);
        }
      },

      prepare: (attendanceData) => ({
        payload: {
          id: nanoid(),
          ...attendanceData,
        },
      }),
    },

    updateAttendance: (state, action) => {
      const { id, status } = action.payload;

      const record = state.records.find((item) => item.id === id);

      if (record) {
        record.status = status;
      }
    },

    deleteAttendance: (state, action) => {
      state.records = state.records.filter(
        (record) => record.id !== action.payload
      );
    },

    clearAttendance: (state) => {
      state.records = [];
    },
  },
});

export const {
  markAttendance,
  updateAttendance,
  deleteAttendance,
  clearAttendance,
} = attendanceSlice.actions;

export const selectAllAttendance = (state) => state.attendance.records;

export const selectAttendanceByStudent = createSelector(
  [selectAllAttendance, (state, studentId) => studentId],
  (records, studentId) =>
    records.filter((record) => record.studentId === studentId)
);

export const selectAttendanceSummary = createSelector(
  [selectAllAttendance],
  (records) => {
    const total = records.length;
    const present = records.filter((record) => record.status === 'P').length;
    const absent = records.filter((record) => record.status === 'A').length;
    const placed = records.filter((record) => record.status === 'PL').length;
    const engagement = records.filter((record) => record.status === 'E').length;

    return {
      total,
      present,
      absent,
      placed,
      engagement,
    };
  }
);

export default attendanceSlice.reducer;
