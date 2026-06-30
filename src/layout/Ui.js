import Navbar from "./Navbar";
import Footer from "./Footer";
import Cart from "../pages/public/Cart";
import { Navigate, Outlet } from "react-router-dom";
export default function Ui() {
  if (!localStorage.getItem("token")) {
    return <Navigate to="/login" />;
  }
  return (
    <>
      <Navbar />
      <Cart/>
      <Outlet/>
      <Footer />
    </>
  );
}
