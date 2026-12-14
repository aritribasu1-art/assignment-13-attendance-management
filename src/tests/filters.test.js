
import { describe, it, expect } from 'vitest';

import filtersReducer, {
  setSearch,
  setDepartment,
  setSemester,
  setSection,
  setSubject,
  setAttendanceThreshold,
  resetFilters,
} from '../features/filters/filtersSlice';

describe('Filters Redux Slice', () => {
  it('should update search text', () => {
    const state = filtersReducer(undefined, setSearch('Rahul'));

    expect(state.search).toBe('Rahul');
  });

  it('should update department filter', () => {
    const state = filtersReducer(
      undefined,
      setDepartment('BCA')
    );

    expect(state.department).toBe('BCA');
  });

  it('should update semester filter', () => {
    const state = filtersReducer(
      undefined,
      setSemester('7')
    );

    expect(state.semester).toBe('7');
  });

  it('should update section filter', () => {
    const state = filtersReducer(
      undefined,
      setSection('A')
    );

    expect(state.section).toBe('A');
  });

  it('should update subject filter', () => {
    const state = filtersReducer(
      undefined,
      setSubject('Mathematics')
    );

    expect(state.subject).toBe('Mathematics');
  });

  it('should update attendance threshold', () => {
    const state = filtersReducer(
      undefined,
      setAttendanceThreshold(75)
    );

    expect(state.attendanceThreshold).toBe(75);
  });

  it('should reset filters', () => {
    let state = filtersReducer(
      undefined,
      setSearch('Rahul')
    );

    state = filtersReducer(state, resetFilters());

    expect(state.search).toBe('');
    expect(state.department).toBe('All');
  });
});
