import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  students: [], // Added by admin via Excel
  loggedInStudent: null,
};

const studentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {
    addStudents: (state, action) => { state.students.push(...action.payload); },
    loginStudent: (state, action) => { state.loggedInStudent = action.payload; },
    logoutStudent: (state) => { state.loggedInStudent = null; },
  },
});

export const { addStudents, loginStudent, logoutStudent } = studentSlice.actions;
export default studentSlice.reducer;