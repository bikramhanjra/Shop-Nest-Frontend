import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mailDetails: {
    name: "",
    message: "",
    email: "",
  },
};

export const mailSlice = createSlice({
  name: "mail",
  initialState,
  reducers: {
    setMailer: (state, action) => {
        const {name , value} = action.payload;
        state.mailDetails[name] = value;
    },
    resetMail: (state) =>{
      state.mailDetails = initialState.mailDetails
    }
  },
});

export const { setMailer, resetMail } = mailSlice.actions;
export default mailSlice.reducer;
