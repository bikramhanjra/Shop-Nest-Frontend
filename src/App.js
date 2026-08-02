import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/public/Home.js";
import Contact from "./pages/public/ContactUs";
import PageNotFound from "./pages/PageNotFound";
import SignUp from "./layout/Signup";
import Login from "./layout/Login";
import Product from "./pages/public/Product";
import ScrollToTop from "./layout/ScrollTop.js";
import Ui from "./layout/Ui.js";
import AboutUs from "./pages/public/AboutUs.js";
import Checkout from "./pages/public/CheckOut.js";
import Profile from "./pages/public/Profile.js";
import AdminLayout from "./pages/adminpanel/AdminLayout.js";
import DashBoard from "./pages/adminpanel/DashBoard.js";
import AdminProducts from "./pages/adminpanel/Product.js";
import Order from "./pages/adminpanel/Order.js";
import AddProduct from "./pages/adminpanel/AddProduct.js";
import ProductDetail from "./pages/public/ProductDetail.js";
import Snackbar from "@mui/material/Snackbar";
import { useSelector, useDispatch } from "react-redux";
import { snackbarClose } from "../src/redux/user/snackbarSlice.js";
import OrderSuccess from "./pages/public/OrderSuccess.js";
import OrderFailure from "./pages/public/OrderFailure.js";

function App() {
  const snackbar = useSelector((state) => state.snackbar.snackbar);
  const dispatch = useDispatch();
  const handleClose = () => dispatch(snackbarClose());
  return (
    <>
      <Snackbar
        open={snackbar.open}
        onClose={handleClose}
        message={snackbar.message}
        autoHideDuration={5000}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      />
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route element={<Ui />}>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product" element={<Product />} />
            <Route path="/productDetail/:id" element={<ProductDetail />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/order-failure" element={<OrderFailure />} />
            <Route path="*" element={<PageNotFound />} />
          </Route>

          <Route element={<AdminLayout />}>
            <Route path="/adminPanel" element={<DashBoard />} />
            <Route path="/adminPanel/products" element={<AdminProducts />} />
            <Route path="/adminPanel/orders" element={<Order />} />
            <Route path="/adminPanel/HelpCenter" element={<Contact />} />
            <Route path="/adminPanel/products/add" element={<AddProduct />} />
            <Route
              path="/adminPanel/products/edit/:id"
              element={<AddProduct />}
            />
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
