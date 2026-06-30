import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selected: {
    category: "All",
    brand: "",
    price: [0, 5000],
  },
};

const ProductFilterSlice = createSlice({
  name: "sidebar",
  initialState,
  reducers: {
    setSelected: (state, action) => {
      const { name, value } = action.payload;
      state.selected[name] = value;
    },
    resetSelected: (state) => {
      state.selected = initialState.selected;
    },
  },
});

export const { setSelected, resetSelected } = ProductFilterSlice.actions;

export default ProductFilterSlice.reducer;
