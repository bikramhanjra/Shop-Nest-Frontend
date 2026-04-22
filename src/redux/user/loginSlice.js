import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: {
    email: "",
    password: "",
  },
};

export const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    userLogin: (state, action) => {
      const { name, value } = action.payload;
      state.user[name] = value;
    },
     resetUser: (state) => {
      state.user = initialState.user;
    },
  },
});

export const { userLogin, resetUser } = loginSlice.actions;

export default loginSlice.reducer;
