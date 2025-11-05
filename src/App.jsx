import React from "react";
import 'react-boxicons';
import styles from "./App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsCard from "./components/StatsCard";
import DeveloperList from "./components/DeveloperList";

export default function App() {
  return (
    <div className={styles.app}>
      <Sidebar />
      <section className={styles.content}>
        <div className={styles.userProfile}>
          <i className="bx bx-user"></i>
        </div>

        <Header
          title="Dashboard"
          subtitle="Welcome back John, Find potential developers to make your wishes come true."
        />

        <div className={styles.statsContainer}>
          <StatsCard
            title="Active Projects"
            icon="bx bx-line-chart"
            value="23"
            chartType="bar"
            color="blue"
            data={[45, 30, 70, 55, 85, 40, 50]}
          />

          <StatsCard
            title="Pending Approvals"
            icon="bx bx-chevron-down"
            value="5"
            chartType="bar"
            color="pink"
            data={[60, 75, 50, 80, 65, 55, 45]}
          />

          <StatsCard
            title="Total Expenses Paid"
            icon="bx bx-trending-up"
            value="KSH. 27,879.50"
            chartType="line"
          />
        </div>

        <DeveloperList
          developers={[
            {
              name: "PAUL OTIENO",
              description:
                "Experienced full-stack developer specializing in React and Node.js.",
            },
            {
              name: "EUNICE NJERI",
              description:
                "UI/UX designer with a focus on mobile-first interfaces.",
            },
            {
              name: "PHILIP NERI",
              description:
                "Backend engineer skilled in Python and Django framework.",
            },
          ]}
        />
      </section>
    </div>
  );
}
