import React, { useState } from "react";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "./firebaseConfig";

function CreateAssignment({ onCreated, onGotoDashboard, onGotoCreateAssignment }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await addDoc(collection(db, "assignments"), {
        title,
        description,
        deadline: dueDate ? Timestamp.fromDate(new Date(dueDate)) : null,
        createdAt: Timestamp.now(),
        submissionsCount: 0,
        gradedCount: 0,
      });
      setTitle("");
      setDescription("");
      setDueDate("");
      if (onCreated) onCreated();
    } catch (err) {
      setError("Failed to create assignment. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#fff", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <aside style={{
        width: 240,
        padding: 20,
        backgroundColor: "#f7f9fc",
        borderRight: "1px solid #e6ecf1",
        boxSizing: "border-box",
        height: "100vh"
      }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#2c3e50", marginBottom: 24, display: "flex", alignItems: "center" }}>
          GradeWise&nbsp;<span role="img" aria-label="book" style={{ fontSize: 28 }}>📚</span>
        </h1>
        <nav>
          <a href="#dashboard" onClick={(e) => { e.preventDefault(); onGotoDashboard(); }} style={{ display: "block", marginBottom: 12, color: "#2980b9", fontWeight: 600, cursor: "pointer" }}>
            Dashboard
          </a>
          <a href="#new" onClick={(e) => { e.preventDefault(); onGotoCreateAssignment(); }} style={{ display: "block", color: "#2980b9", fontWeight: 600, cursor: "pointer" }}>
            New Assignment
          </a>
        </nav>
      </aside>

      <main style={{ flex: 1, padding: 40, backgroundColor: "#fff" }}>
        <div style={{
          margin: "0 auto",
          maxWidth: 600,
          backgroundColor: "#f8faff",
          borderRadius: 16,
          boxShadow: "0 6px 12px rgba(41, 128, 185, 0.1)",
          padding: "40px 36px"
        }}>
          <h2 style={{ fontWeight: 700, fontSize: 28, marginBottom: 16, color: "#2c3e50" }}>
            Create New Assignment
          </h2>
          <p style={{ fontSize: 16, marginBottom: 24, color: "#7f8c8d" }}>
            Fill out the details below to create a new assignment for your students.
          </p>
          <form onSubmit={handleSubmit}>
            <label style={{ fontWeight: 600, display: "block", marginBottom: 6 }}>Assignment Title</label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g., The History of Ancient Rome"
              required
              style={{
                width: "100%",
                padding: 12,
                marginBottom: 16,
                fontSize: 16,
                borderRadius: 6,
                border: "1px solid #d6e4ff",
                boxSizing: "border-box"
              }}
            />
            <label style={{ fontWeight: 600, display: "block", marginBottom: 6 }}>Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Provide a detailed description of the assignment requirements..."
              rows={4}
              required
              style={{
                width: "100%",
                padding: 12,
                marginBottom: 16,
                fontSize: 16,
                borderRadius: 6,
                border: "1px solid #d6e4ff",
                boxSizing: "border-box",
                resize: "vertical"
              }}
            />
            <label style={{ fontWeight: 600, display: "block", marginBottom: 6 }}>Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              required
              style={{
                width: "100%",
                padding: 12,
                marginBottom: 24,
                fontSize: 16,
                borderRadius: 6,
                border: "1px solid #d6e4ff",
                boxSizing: "border-box"
              }}
            />
            {error && <p style={{ color: "red", marginBottom: 16 }}>{error}</p>}
            <button type="submit" disabled={loading} style={{
              padding: "12px 33px",
              backgroundColor: "#2980b9",
              color: "white",
              border: "none",
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 16,
              cursor: loading ? "not-allowed" : "pointer",
              width: "100%"
            }}>
              {loading ? "Creating..." : "Create Assignment"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default CreateAssignment;
