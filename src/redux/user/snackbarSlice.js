import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  snackbar: {
    open: false,
    message: "",
    vertical: "top",
    horizontal: "right",
  },
};

export const snackbarSlice = createSlice({
  name: "snackbar",
  initialState,
  reducers: {
    snackbarOpen: (state, action) => {
      const { message } = action.payload;
      state.snackbar.open = true;
      state.snackbar.message = message;
    },
    snackbarClose: (state) => {
      state.snackbar.open = false;
    },
    resetSnackbar: (state) =>{
      state.snackbar = initialState.snackbar
    }
  },
});

export const { snackbarOpen, snackbarClose, resetSnackbar } = snackbarSlice.actions;

export default snackbarSlice.reducer;
