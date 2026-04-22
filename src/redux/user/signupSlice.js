import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: {
    name: "",
    email: "",
    password: "",
  },
};

export const singupSlice = createSlice({
  name: "signup",
  initialState,

  reducers: {
    userSignup: (state, action) => {
      const { name, value } = action.payload;
      state.user[name] = value;
    },
    resetUser: (state) => {
      state.user = initialState.user;
    },
  },
});

export const { userSignup, resetUser } = singupSlice.actions;

export default singupSlice.reducer;
