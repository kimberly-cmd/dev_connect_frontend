import React from "react";
import styles from "./DeveloperRow.css";

export default function DeveloperRow({ name, description }) {
  return (
    <div className={styles.row}>
      <div className={styles.name}>
        <div className={styles.icon}>
          <i className="bx bx-user"></i>
        </div>
        <span>{name}</span>
      </div>
      <div className={styles.description}>{description}</div>
    </div>
  );
}
