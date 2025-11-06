import React, { useState } from "react";
import { auth } from "./firebase";
import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";

const Login = ({ onSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetMode, setResetMode] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      onSuccess(userCredential.user.email || "Student");
    } catch (err) {
      setError(err.message);
    }
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await sendPasswordResetEmail(auth, resetEmail);
      setMessage("Password reset email sent! Please check your inbox.");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      {!resetMode ? (
        <>
          <h2>Login</h2>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <form onSubmit={handleLogin}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
              style={{ width: "100%", padding: "8px", marginBottom: "12px" }}
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              style={{ width: "100%", padding: "8px", marginBottom: "12px" }}
            />
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#1565c0",
                color: "white",
                border: "none",
                borderRadius: "6px",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Login
            </button>
          </form>
          <p style={{ marginTop: "12px", cursor: "pointer", color: "#1565c0" }} onClick={() => { setResetMode(true); setError(""); setMessage(""); }}>
            Forgot Password?
          </p>
        </>
      ) : (
        <>
          <h2>Reset Password</h2>
          {error && <p style={{ color: "red" }}>{error}</p>}
          {message && <p style={{ color: "green" }}>{message}</p>}
          <form onSubmit={handlePasswordReset}>
            <input
              type="email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="Enter your email"
              required
              style={{ width: "100%", padding: "8px", marginBottom: "12px" }}
            />
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#1565c0",
                color: "white",
                border: "none",
                borderRadius: "6px",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Send Reset Email
            </button>
          </form>
          <p style={{ marginTop: "12px", cursor: "pointer", color: "#1565c0" }} onClick={() => setResetMode(false)}>
            Back to Login
          </p>
        </>
      )}
    </div>
  );
};

export default Login;
