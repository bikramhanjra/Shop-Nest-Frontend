import React from "react";
import "../../style/DashBoard.css";

export default function Dashboard() {
  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <p>Welcome back! Here’s what’s happening in your store.</p>
      </div>

      <div className="dashboardCard-grid">
        <div className="dashboardCard">
          <h3>Total Sales</h3>
          <p>₹ 1,25,000</p>
        </div>

        <div className="dashboardCard">
          <h3>Orders</h3>
          <p>1,240</p>
        </div>

        <div className="dashboardCard">
          <h3>Products</h3>
          <p>320</p>
        </div>

        <div className="dashboardCard">
          <h3>Customers</h3>
          <p>860</p>
        </div>
      </div>

      <div className="bottom-section">
        <div className="big-card">
          <h3>Recent Activity</h3>
          <ul>
            <li>New order placed #1021</li>
            <li>Product "Shoes" updated</li>
            <li>New user registered</li>
            <li>Order #1018 delivered</li>
          </ul>
        </div>

        <div className="big-card">
          <h3>Quick Stats</h3>
          <p>🔥 Revenue is up 12% this week</p>
          <p>📦 Orders increased</p>
          <p>⭐ Customer satisfaction high</p>
        </div>
      </div>
    </div>
  );
}