import React, { useState } from "react";
import {
  Dashboard,
  ShoppingBag,
  HelpOutline,
  Menu as MenuIcon,
  Close as CloseIcon
} from "@mui/icons-material";
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import { Link } from "react-router-dom";
import "../../style/AdminSidebar.css";

export default function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };


  const handleLinkClick = () => {
    if (window.innerWidth <= 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      <button className="mobile-toggle" onClick={toggleSidebar}>
        {isOpen ? <CloseIcon /> : <MenuIcon />}
      </button>

      {isOpen && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}

      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <h3 className="logo">ShopNest</h3>

        <div className="menu-container">
          <Link to={"/adminPanel"} className="menu-item" onClick={handleLinkClick}>
            <Dashboard fontSize="small" />
            <span>Dashboard</span>
          </Link>

          <Link to={"/adminPanel/products"} className="menu-item" onClick={handleLinkClick}>
            <ShoppingBag fontSize="small" />
            <span>Products</span>
          </Link>

          <Link to={"/adminPanel/orders"} className="menu-item" onClick={handleLinkClick}>
            <AssignmentTurnedInIcon fontSize="small" />
            <span>All Orders</span>
          </Link>

          <Link to={"/adminPanel/HelpCenter"} className="menu-item" onClick={handleLinkClick}>
            <HelpOutline fontSize="small" />
            <span>Help Center</span>
          </Link>

        </div>
      </div>
    </>
  ); 
}