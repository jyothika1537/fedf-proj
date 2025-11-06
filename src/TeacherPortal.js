import React, { useState } from "react";
import SignUp from "./SignUp";
import Login from "./Login";

function TeacherPortal({ onLoginSuccess }) {
  const [showSignUp, setShowSignUp] = useState(true);

  const welcomeBackStyle = {
    backgroundColor: "#e3f0ff", // Light blue background
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
    position: "relative"
  };

  const welcomeTextStyle = {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "30px",
    color: "#1565c0", // Deep blue
    textShadow: "0px 1px 2px rgba(0,0,0,0.1)"
  };

  const subTextStyle = {
    color: "#1565c0",
    fontSize: "1.3rem",
    fontWeight: "bold",
    marginBottom: "20px",
    textAlign: "center",
    maxWidth: "450px"
  };

  const quoteStyle = {
    color: "#1565c0",
    fontWeight: "500",
    fontStyle: "italic",
    textAlign: "center",
    marginBottom: "30px",
    maxWidth: "450px"
  };

  const buttonStyle = {
    backgroundColor: "#1565c0", // Blue button
    border: "none",
    color: "white",
    padding: "8px 16px",
    fontSize: "1rem",
    cursor: "pointer",
    borderRadius: "4px"
  };

  const infoTextStyle = {
    marginTop: "20px",
    color: "#1565c0"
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

      {/* Welcome text and quote */}
      <div style={subTextStyle}>Welcome to your Teacher Portal! Empower, inspire, and guide students to success every day.</div>
      <div style={quoteStyle}>“Teaching is the greatest act of optimism.” – Colleen Wilcox</div>

      {/* Headline */}
      <div style={welcomeTextStyle}>Welcome back, Teacher</div>

      {/* Sign-up / Login toggle */}
      {showSignUp ? (
        <SignUp onSuccess={() => setShowSignUp(false)} />
      ) : (
        <Login onSuccess={onLoginSuccess} />
      )}

      {/* Bottom call to action */}
      <div style={infoTextStyle}>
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

export default TeacherPortal;
