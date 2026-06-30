import SideBar from "./SideBar";
import { Navigate, Outlet } from "react-router-dom";
import "../../style/AdminSidebar.css";

export default function AdminLayout() {
  const role = localStorage.getItem("role");

  if (!localStorage.getItem("token")) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return (
    <div style={{ display: "flex" }}>
      <SideBar />
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
}
