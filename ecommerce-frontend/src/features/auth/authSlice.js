import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  currentUser: null,
  users: [], // Stores registered users
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup: (state, action) => {
      state.users.push(action.payload);
      // state.currentUser = action.payload; // Automatically logs in after signup
    },
    login: (state, action) => {
      const foundUser = state.users.find(
        (u) =>
          u.email === action.payload.email &&
          u.password === action.payload.password
      );
      if (foundUser) {
        state.currentUser = foundUser;
      }
    },
    logout: (state) => {
      state.currentUser = null;
    },
  },
});

export const { signup, login, logout } = authSlice.actions;
export default authSlice.reducer;
