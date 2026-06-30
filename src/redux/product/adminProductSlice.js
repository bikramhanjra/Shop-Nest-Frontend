import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  product: {
    name: "",
    price: "",
    thumbnail: "",
    images: [],
    discount: "",
    category: "",
    brand: "",
    description: "",
    stock: "",
    rating: "",
  },
};

const adminProductSlice = createSlice({
  name: "AdminProduct",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      const { name, value } = action.payload;
      state.product[name] = value;
    },

    setProductForEdit: (state, action) => {
      state.product = {
        ...action.payload,
        images: Array.isArray(action.payload.images)
          ? action.payload.images.join(", ")
          : action.payload.images || "",
      };
    },

    resetForm: (state) => {
      state.product = initialState.product;
    },
  },
});

export const { addProduct, setProductForEdit, resetForm } =
  adminProductSlice.actions;

export default adminProductSlice.reducer;