import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axiosInstance";


export const fetchCart = createAsyncThunk(
  "cartItem/fetchCart",
  async () => {
    const res = await api.get("/cart");
    return res.data.data;
  }
);

export const addCartItem = createAsyncThunk(
  "cartItem/addCartItem",
  async (item) => {
    console.log('this is addCart', item)
    const res = await api.post("/cart", item);
    return res.data.data;
  }
);

export const updateCartItem = createAsyncThunk(
  "cartItem/updateCartItem",
  async ({ id, qty }) => {
    const res = await api.put(`/cart/${id}`, { qty });
    return res.data.data;
  }
);

export const deleteCartItem = createAsyncThunk(
  "cartItem/deleteCartItem",
  async (id) => {
    await api.delete(`/cart/${id}`);
    return id;
  }
);


const initialState = {
  cartItem: [],
};

const cartItemSlice = createSlice({
  name: "cartItem",
  initialState,

  reducers: {

    // setCartItem: (state, action) => {
    //   const item = action.payload;
    //   const existing = state.cartItem.find(
    //     (i) => i.productId === item.productId
    //   );

    //   if (existing) {
    //     existing.qty += 1;
    //   } else {
    //     state.cartItem.push({ ...item, qty: 1 });
    //   }
    // },

    increaseQty: (state, action) => {
      const id = action.payload;
      const item = state.cartItem.find((i) => i._id === id);
      if (item) item.qty += 1;
    },

    decreaseQty: (state, action) => {
      const id = action.payload;
      const item = state.cartItem.find((i) => i._id === id);
      if (item && item.qty > 1) item.qty -= 1;
    },

    removeItem: (state, action) => {
      state.cartItem = state.cartItem.filter(
        (i) => i._id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchCart.fulfilled, (state, action) => {
        state.cartItem = action.payload;
      })

      .addCase(addCartItem.fulfilled, (state, action) => {
        const item = action.payload;

        const existing = state.cartItem.find(
          (i) => i.productId === item.productId
        );

        if (existing) {
          existing.qty = item.qty;
        } else {
          state.cartItem.push(item);
        }
      })

      .addCase(updateCartItem.fulfilled, (state, action) => {
        const updated = action.payload;

        const item = state.cartItem.find(
          (i) => i._id === updated._id
        );

        if (item) {
          item.qty = updated.qty;
        }
      })

      .addCase(deleteCartItem.fulfilled, (state, action) => {
        state.cartItem = state.cartItem.filter(
          (i) => i._id !== action.payload
        );
      });
  },
});

export const {
  increaseQty,
  decreaseQty,
  removeItem,
} = cartItemSlice.actions;

export default cartItemSlice.reducer;