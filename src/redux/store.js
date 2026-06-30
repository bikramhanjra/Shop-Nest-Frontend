import { configureStore } from "@reduxjs/toolkit";
import loginSlice from "./user/loginSlice";
import signupSlice from "./user/signupSlice";
import snackbarSlice from "./user/snackbarSlice";
import productSlice from "./product/productSlice";
import cartItemSlice from "./cart/cartItemSlice";
import drawerSlice from "./cart/drawerSlice";
import mailSlice from "./mail/mailSlice";
import addressSlice from "./address/addressSlice";
import roleSlice from "./user/roleSlice";
import adminProductSlice from "./product/adminProductSlice";
import productFilterSlice from "./product/productFilterSlice";
import paginationSlice from "./product/paginationSlice";

export default configureStore({
  reducer: {
    login: loginSlice,
    signup: signupSlice,
    snackbar: snackbarSlice,
    product: productSlice,
    cartItem: cartItemSlice,
    drawer: drawerSlice,
    mail: mailSlice,
    address: addressSlice,
    role: roleSlice,
    adminProduct: adminProductSlice,
    productFilter: productFilterSlice,
    pagination: paginationSlice,
  },
});
