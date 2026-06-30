import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  product: [],
};

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    appendProduct: (state, action) => {
      const merged = [...state.product, ...action.payload];
      state.product = merged.filter(
        (item, index, arr) =>
          index === arr.findIndex((p) => p._id === item._id),
      );
    },
    setProduct: (state, action) => {
      state.product = action.payload;
    },
  },
});

export const { setProduct, appendProduct} = productSlice.actions;

export default productSlice.reducer;
