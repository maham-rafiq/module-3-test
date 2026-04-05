import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  admins: [{ name: "Super Admin", username: "admin@smit.com", password: "123456" }],
  loggedInAdmin: null,
};

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    loginAdmin: (state, action) => { state.loggedInAdmin = action.payload; },
    logoutAdmin: (state) => { state.loggedInAdmin = null; },
    addAdmin: (state, action) => { state.admins.push(action.payload); },
    resetPassword: (state, action) => {
      const { username, newPassword } = action.payload;
      const admin = state.admins.find(a => a.username === username);
      if (admin) admin.password = newPassword;
    },
  },
});

export const { loginAdmin, logoutAdmin, addAdmin, resetPassword } = adminSlice.actions;
export default adminSlice.reducer;