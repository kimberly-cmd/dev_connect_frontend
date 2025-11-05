import React from "react";
import styles from "./DeveloperList.css";
import DeveloperRow from "./DeveloperRow";

export default function DeveloperList({ developers }) {
  return (
    <div className={styles.section}>
      <h2>Potential Developers</h2>
      {developers.map((dev, i) => (
        <DeveloperRow key={i} {...dev} />
      ))}
    </div>
  );
}
