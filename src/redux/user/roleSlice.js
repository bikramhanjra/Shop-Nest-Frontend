import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  role: "",
};

const roleSlice = createSlice({
  name: "role",
  initialState,
  reducers: {
    addRole: (state, action) => {
      state.role = action.payload;
    },
  },
});
export const { addRole } = roleSlice.actions;
export default roleSlice.reducer;
