
import { createSlice, createAsyncThunk, nanoid } from '@reduxjs/toolkit';

export const fetchStudents = createAsyncThunk(
  'students/fetchStudents',
  async () => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return [];
  }
);

const initialState = {
  students: [],
  status: 'idle',
  error: null,
};

const studentsSlice = createSlice({
  name: 'students',
  initialState,

  reducers: {
    addStudent: {
      reducer: (state, action) => {
        state.students.push(action.payload);
      },
      prepare: (studentData) => ({
        payload: {
          id: nanoid(),
          ...studentData,
        },
      }),
    },

    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (student) => student.id === action.payload.id
      );

      if (index !== -1) {
        state.students[index] = {
          ...state.students[index],
          ...action.payload,
        };
      }
    },

    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = 'succeeded';

        if (state.students.length === 0) {
          state.students = action.payload;
        }
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const {
  addStudent,
  updateStudent,
  deleteStudent,
} = studentsSlice.actions;

export default studentsSlice.reducer;
