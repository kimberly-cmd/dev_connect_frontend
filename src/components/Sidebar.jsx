import React from "react";
import styles from "./Sidebar.css";

export default function Sidebar() {
  const menuItems = [
    { icon: "bx bx-home-alt", label: "Dashboard", active: true },
    { icon: "bx bx-user", label: "My Profile" },
    { icon: "bx bx-group", label: "Find Developers" },
    { icon: "bx bx-envelope", label: "Messages" },
    { icon: "bx bx-wallet", label: "Payment" },
    { icon: "bx bx-cog", label: "Settings" },
  ];

  return (
    <section className={styles.sidebar}>
      <div className={styles.brand}>
        <i className="bx bx-message-square-dots"></i>
        <span>DevConnect</span>
      </div>
      <ul className={styles.sideMenu}>
        {menuItems.map((item, i) => (
          <li key={i}>
            <a href="#" className={item.active ? styles.active : ""}>
              <i className={item.icon}></i>
              <span>{item.label}</span>
            </a>
          </li>
        ))}
        <li style={{ marginTop: "40px" }}>
          <a href="#">
            <i className="bx bx-log-out"></i>
            <span>Logout</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
