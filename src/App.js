import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/ContactUs";
import PageNotFound from "./pages/PageNotFound";
import SignUp from "./layout/Signup";
import Login from "./layout/Login";
import Product from "./pages/Product";
import ScrollToTop from "./layout/ScrollTop.js";
import Ui from "./layout/Ui.js";
import AboutUs from "./pages/AboutUs.js";
import Checkout from "./pages/CheckOut.js";
import Profile from "./pages/Profile.js";

function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route element={<Ui />}>
            <Route path="/home" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product" element={<Product />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/checkout" element={<Checkout/>} />
            <Route path="/profile" element={<Profile/>} />
            <Route path="*" element={<PageNotFound />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
