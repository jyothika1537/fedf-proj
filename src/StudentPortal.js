import React, { useState } from "react";
import SignUp from "./SignUp";
import Login from "./Login";

function StudentPortal({ onLoginSuccess }) {
  const [showSignUp, setShowSignUp] = useState(true);

  const handleLoginSuccess = (username) => {
    onLoginSuccess(username);
  };

  const welcomeBackStyle = {
    backgroundColor: "#e3f0ff",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
    position: "relative"
  };

  const buttonStyle = {
    backgroundColor: "#1565c0",
    border: "none",
    color: "white",
    padding: "8px 16px",
    fontSize: "1rem",
    cursor: "pointer",
    borderRadius: "4px"
  };

  return (
    <div style={welcomeBackStyle}>
      {/* Top left logo and title */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "24px 0 0 32px",
        width: "100%",
        backgroundColor: "#e3f0ff",
        zIndex: 5
      }}>
        <span style={{ fontSize: "2.4rem" }}>📚</span>
        <span style={{
          fontWeight: "bold",
          fontSize: "2rem",
          color: "#1565c0",
          fontFamily: "cursive"
        }}>
          GradeWise
        </span>
      </div>

      {showSignUp ? (
        <SignUp onSuccess={() => setShowSignUp(false)} />
      ) : (
        <Login onSuccess={handleLoginSuccess} />
      )}

      <div style={{
        marginTop: "20px",
        color: "#1565c0"
      }}>
        {showSignUp ? (
          <>
            Already have an account?{" "}
            <button style={buttonStyle} onClick={() => setShowSignUp(false)}>Login</button>
          </>
        ) : (
          <>
            Don't have an account?{" "}
            <button style={buttonStyle} onClick={() => setShowSignUp(true)}>Sign Up</button>
          </>
        )}
      </div>
    </div>
  );
}

export default StudentPortal;
