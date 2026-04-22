import Navbar from "./Navbar";
import Footer from "./Footer";
import { Navigate, Outlet } from "react-router-dom";
export default function Ui() {
  if (!localStorage.getItem("token")) {
    return <Navigate to="/" />;
  }
  return (
    <>
      <Navbar />
      <Outlet/>
      <Footer />
    </>
  );
}
