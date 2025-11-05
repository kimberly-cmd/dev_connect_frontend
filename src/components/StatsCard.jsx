import React from "react";
import styles from "./StatsCard.css";

export default function StatsCard({ title, icon, value, chartType, color, data }) {
  return (
    <div className={styles.statCard}>
      <div className={styles.header}>
        <h3>{title}</h3>
        <i className={icon}></i>
      </div>

      <div className={styles.value}>{value}</div>

      {chartType === "bar" && (
        <div className={`${styles.chartContainer} ${styles[color]}`}>
          {data.map((h, i) => (
            <div key={i} className={styles.chartBar} style={{ height: `${h}%` }}></div>
          ))}
        </div>
      )}

      {chartType === "line" && (
        <>
          <div className={styles.lineChart}>
            <svg viewBox="0 0 300 80" preserveAspectRatio="none">
              <polyline
                fill="none"
                stroke="#5B4EFF"
                strokeWidth="3"
                points="0,60 40,45 80,50 120,30 160,35 200,25 240,30 280,20 300,15"
              />
            </svg>
          </div>
          <div className={styles.chartLabels}>
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
