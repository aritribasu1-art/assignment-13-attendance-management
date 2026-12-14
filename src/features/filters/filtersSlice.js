
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  search: '',
  department: 'All',
  semester: 'All',
  section: 'All',
  subject: 'All',
  selectedDate: new Date().toISOString().split('T')[0],
  startDate: '',
  endDate: '',
  attendanceThreshold: 45,
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,

  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setDepartment: (state, action) => {
      state.department = action.payload;
    },

    setSemester: (state, action) => {
      state.semester = action.payload;
    },

    setSection: (state, action) => {
      state.section = action.payload;
    },

    setSubject: (state, action) => {
      state.subject = action.payload;
    },

    setSelectedDate: (state, action) => {
      state.selectedDate = action.payload;
    },

    setDateRange: (state, action) => {
      state.startDate = action.payload.startDate;
      state.endDate = action.payload.endDate;
    },

    setAttendanceThreshold: (state, action) => {
      state.attendanceThreshold = action.payload;
    },

    resetFilters: () => initialState,
  },
});

export const {
  setSearch,
  setDepartment,
  setSemester,
  setSection,
  setSubject,
  setSelectedDate,
  setDateRange,
  setAttendanceThreshold,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
