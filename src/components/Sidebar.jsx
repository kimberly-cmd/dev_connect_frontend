import React from "react";
import "boxicons/css/boxicons.min.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="logo">
        <h1>Dashboard</h1>
      </div>
      <ul className="nav-links">
        <li><a href="#" className="active"><i className="bx bx-line-chart"></i> Dashboard</a></li>
        <li><a href="#"><i className="bx bx-folder"></i> Projects</a></li>
        <li><a href="#"><i className="bx bx-group"></i> Clients</a></li>
        <li><a href="#"><i className="bx bx-envelope"></i> Messages</a></li>
        <li><a href="#"><i className="bx bx-calendar"></i> Calendar</a></li>
        <li><a href="#"><i className="bx bx-cog"></i> Settings</a></li>
        <li><a href="#"><i className="bx bx-log-out"></i> Logout</a></li>
      </ul>
    </aside>
  );
};

export default Sidebar;
