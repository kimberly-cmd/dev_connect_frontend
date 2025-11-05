import React from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ProfileSection from "./components/ProfileSection";
import ClientsSection from "./components/ClientsSection";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Header />
        <ProfileSection />
        <ClientsSection />
      </main>
    </div>
  );
}

export default App;
