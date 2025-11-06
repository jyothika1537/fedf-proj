import React, { useEffect, useState } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "./firebaseConfig";

function formatTimestamp(ts) {
  if (!ts) return "";
  if (ts.seconds) return new Date(ts.seconds * 1000).toLocaleString();
  if (typeof ts === "string" || ts instanceof Date) return ts.toString();
  return "";
}

function TeacherDashboard({ onGotoDashboard = () => {}, onGotoCreateAssignment = () => {} }) {
  const [assignments, setAssignments] = useState([]);
  const [selectedSubs, setSelectedSubs] = useState([]);
  const [showSubsId, setShowSubsId] = useState(null);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "assignments"), (snap) => {
      const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAssignments(list);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!showSubsId) {
      setSelectedSubs([]);
      return;
    }
    const subsQuery = query(
      collection(db, "submissions"),
      where("assignmentId", "==", showSubsId)
    );
    const unsub = onSnapshot(subsQuery, (snap) => {
      setSelectedSubs(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, [showSubsId]);

  // Change this email to dynamic logic or remove filtering
  const filteredSubs = selectedSubs.filter(sub => sub.studentEmail === "vtripadh@gmail.com");

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", backgroundColor: "#ffffff" }}>
      <aside style={{
        width: 240,
        padding: 20,
        backgroundColor: "#f7f9fc",
        borderRight: "1px solid #e6ecf1",
        boxSizing: "border-box",
      }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#2c3e50", marginBottom: 24, display: "flex", alignItems: "center" }}>
          GradeWise&nbsp;<span role="img" aria-label="book" style={{ fontSize: 28 }}>📚</span>
        </h1>
        <nav>
          <a href="#dashboard" onClick={(e) => { e.preventDefault(); setShowSubsId(null); onGotoDashboard(); }} style={{ display: "block", marginBottom: 12, color: "#2980b9", fontWeight: 600, cursor: "pointer" }}>
            Dashboard
          </a>
          <a href="#new" onClick={(e) => { e.preventDefault(); onGotoCreateAssignment(); }} style={{ display: "block", color: "#2980b9", fontWeight: 600, cursor: "pointer" }}>
            New Assignment
          </a>
        </nav>
      </aside>

      <main style={{ flex: 1, padding: 30 }}>
        <header style={{ marginBottom: 30 }}>
          <h2 style={{ fontWeight: 700, color: "#2c3e50", fontSize: 28 }}>Teacher Dashboard</h2>
          <p style={{ color: "#7f8c8d", fontSize: 18 }}>Manage your assignments and grade submissions.</p>
        </header>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px, 1fr))", gap: 24 }}>
          {assignments.length === 0 && <p>Loading assignments...</p>}
          {assignments.map(a => (
            <article key={a.id} style={{
              backgroundColor: "#f8faff",
              border: "1px solid #d6e4ff",
              borderRadius: 12,
              padding: 24,
              boxShadow: "0 6px 8px rgba(41, 128, 185, 0.1)",
              display: "flex",
              flexDirection: "column"
            }}>
              <h2 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: 12, color: "#34495e" }}>{a.title || a.subject} Assignment</h2>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: "1rem", color: "#5d6d7e" }}>
                <span>Due: {formatTimestamp(a.deadline || a.dueDate)}</span>
                <span style={{
                  backgroundColor: "#d0e6ff",
                  color: "#1b4f91",
                  padding: "4px 10px",
                  borderRadius: 8,
                  fontWeight: 700,
                  fontSize: "0.9rem",
                }}>
                  {a.daysRemaining ? `Due in ${a.daysRemaining} days` : ""}
                </span>
              </div>
              <p style={{ flexGrow: 1, marginBottom: 18, fontSize: "1rem", color: "#34495e" }}>{a.description}</p>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, color: "#7f8c8d" }}>
                <span>{a.submissionsCount ?? 0} Submissions</span>
                <span>{a.gradedCount ?? 0} Graded</span>
              </div>
              <button onClick={() => setShowSubsId(a.id)} style={{
                border: "none",
                backgroundColor: "#2980b9",
                color: "#fff",
                padding: "10px 18px",
                borderRadius: 8,
                fontWeight: 700,
                cursor: "pointer"
              }}>
                View Submissions →
              </button>
            </article>
          ))}
        </section>

        {showSubsId && (
          <section style={{
            position: "fixed",
            top: "20%",
            right: "10%",
            background: "#f7f9fc",
            border: "1px solid #d6e4ff",
            borderRadius: 14,
            padding: 24,
            minWidth: 350,
            zIndex: 1000,
            boxShadow: "0 8px 24px rgba(41, 128, 185, 0.15)",
            color: "#2c3e50"
          }}>
            <button onClick={() => setShowSubsId(null)} style={{
              marginBottom: 16,
              backgroundColor: "#2980b9",
              color: "white",
              borderRadius: 8,
              border: "none",
              padding: "8px 14px",
              fontWeight: 700,
              cursor: "pointer",
              transition: "background-color 0.25s ease",
            }}
              onMouseEnter={e => e.target.style.backgroundColor = "#186aa5"}
              onMouseLeave={e => e.target.style.backgroundColor = "#2980b9"}
            >
              Close
            </button>
            <h3 style={{ fontSize: "1.5rem", marginBottom: 12 }}>Submissions</h3>
            {filteredSubs.length === 0 && <p>No submissions yet.</p>}
            <ul style={{ maxHeight: 300, overflowY: "auto", paddingLeft: 20 }}>
              {filteredSubs.map((sub, idx) => (
                <li key={sub.id || idx} style={{ padding: "6px 0", borderBottom: "1px solid #d6e4ff" }}>
                  {sub.studentEmail || "Unknown Student"}
                  <br />
                  Submitted at {formatTimestamp(sub.submittedAt)}
                  {sub.fileUrl && (
                    <>
                      <br />
                      <a href={sub.fileUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#2874a6" }}>
                        Download file
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}

export default TeacherDashboard;
