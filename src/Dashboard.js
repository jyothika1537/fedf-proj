import React from "react";
import { auth } from "./firebase";

const Dashboard = ({ onLogout }) => {
  const handleSignOut = async () => {
    try {
      await auth.signOut();
      if (onLogout) onLogout();
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h2>Welcome to the Dashboard!</h2>
      <p>This is your student/teacher dashboard.</p>
      <button onClick={handleSignOut}>Sign Out</button>
      {/* Add other dashboard features here */}
    </div>
  );
};

export default Dashboard;
