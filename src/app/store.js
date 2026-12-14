
import { configureStore } from '@reduxjs/toolkit';

import studentsReducer from '../features/students/studentsSlice';
import attendanceReducer from '../features/attendance/attendanceSlice';
import filtersReducer from '../features/filters/filtersSlice';
import loggerMiddleware from './logger';

const loadState = () => {
  try {
    const savedState = localStorage.getItem('attendanceAppState');
    return savedState ? JSON.parse(savedState) : undefined;
  } catch {
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    students: studentsReducer,
    attendance: attendanceReducer,
    filters: filtersReducer,
  },
  preloadedState: loadState(),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    'attendanceAppState',
    JSON.stringify({
      students: state.students,
      attendance: state.attendance,
      filters: state.filters,
    })
  );
});

export default store;
