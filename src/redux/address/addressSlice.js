import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  address: {
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    country: "",
    postCode: "",
    phoneCode: "",
    email: "",
    phoneNumber: "",
  },
};

export const addressSlice = createSlice({
  name: "address",
  initialState,
  reducers: {
    setAddress: (state, action) => {
      const { name, value } = action.payload;
      state.address = {
        ...state.address,
        [name]: value,
      };
    },
    resetAddress: (state) => {
      state.address = initialState.address;
    },
  },
});

export const { setAddress } = addressSlice.actions;
export default addressSlice.reducer;
