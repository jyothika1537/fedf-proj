import React, { useState } from "react";
import { auth, db } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

const styles = {
  container: {
    maxWidth: "400px",
    margin: "60px auto",
    background: "#e6f0fa",
    borderRadius: "18px",
    boxShadow: "0 0 16px rgba(41, 128, 185, 0.10)",
    padding: "40px 36px 36px 36px",
  },
  header: {
    textAlign: "center",
    color: "#245ba4",
    marginBottom: "18px",
    fontWeight: "bold",
    letterSpacing: "1px",
  },
  input: {
    width: "100%",
    padding: "12px 12px",
    marginBottom: "18px",
    border: "1px solid #bdbdbd",
    borderRadius: "6px",
    fontSize: "16px",
    background: "#fafdff",
    outlineColor: "#367dea",
    transition: "border .2s",
  },
  select: {
    width: "100%",
    padding: "10px",
    marginBottom: "20px",
    border: "1px solid #bdbdbd",
    borderRadius: "6px",
    fontSize: "16px",
    background: "#fafdff",
    outlineColor: "#367dea",
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    background: "#367dea",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "17px",
    cursor: "pointer",
    letterSpacing: ".5px",
    transition: "background .2s",
    marginBottom: "8px",
  },
  error: { color: "#d32f2f", textAlign: "center", fontSize: "15px" },
  success: { color: "#388e3c", textAlign: "center", fontSize: "15px" },
  link: { color: "#2070d6", cursor: "pointer", textDecoration: "none" },
  loginRow: {
    textAlign: "center",
    marginTop: "10px",
    fontSize: "15px",
  }
};

const SignUp = ({ onSuccess }) => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "Student" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const name = formData.name.trim();
    const email = formData.email.trim();
    const password = formData.password;
    const role = formData.role;

    if (!name || !email || !password) {
      setError("All fields are required");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name,
        email,
        role,
        createdAt: new Date(),
      });

      setSuccess("Account created successfully!");
      setFormData({ name: "", email: "", password: "", role: "Student" });

      if (onSuccess) onSuccess(name);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Sign Up</h2>
      {error && <p style={styles.error}>{error}</p>}
      {success && <p style={styles.success}>{success}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          style={styles.input}
          required
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          style={styles.input}
          required
        />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          style={styles.input}
          required
        />
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          style={styles.select}
        >
          <option value="Student">Student</option>
          <option value="Teacher">Teacher</option>
        </select>
        <button type="submit" style={styles.button}>Sign Up</button>
      </form>
      <div style={styles.loginRow}>
        Already have an account?{" "}
        <a href="/login" style={styles.link}>Login</a>
      </div>
    </div>
  );
};

export default SignUp;
