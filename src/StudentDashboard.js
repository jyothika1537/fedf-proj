import React, { useState, useEffect } from "react";
import { auth, db } from "./firebaseConfig";
import { collection, onSnapshot, query, where, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import AssignmentDetail from "./AssignmentDetail";

function StudentDashboard() {
  const [modalAssignment, setModalAssignment] = useState(null);
  const [submittedAssignments, setSubmittedAssignments] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) setCurrentUser(user);
      else setCurrentUser(null);
    });
    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    const assignmentsCol = collection(db, "assignments");
    const unsubscribe = onSnapshot(assignmentsCol, (snapshot) => {
      const assignmentData = [];
      snapshot.forEach((doc) => {
        assignmentData.push({ id: doc.id, ...doc.data() });
      });
      setAssignments(assignmentData);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!currentUser) {
      setSubmittedAssignments([]);
      return;
    }
    const submissionsCol = collection(db, "submissions");
    const submissionsQuery = query(submissionsCol, where("studentId", "==", currentUser.uid));
    const unsubscribe = onSnapshot(submissionsQuery, (snapshot) => {
      const submittedIds = [];
      snapshot.forEach((doc) => {
        submittedIds.push(doc.data().assignmentId);
      });
      setSubmittedAssignments(submittedIds);
    });
    return () => unsubscribe();
  }, [currentUser]);

  // Function to save submission
  const handleSubmitAssignment = async (assignmentId, fileData) => {
    if (!currentUser) return;
    const submissionRef = doc(db, "submissions", `${currentUser.uid}_${assignmentId}`);
    await setDoc(submissionRef, {
      studentId: currentUser.uid,
      assignmentId,
      fileUrl: fileData.url, // Adapt as per your file upload flow
      submittedAt: serverTimestamp(),
    });
    setSubmittedAssignments((prev) => [...prev, assignmentId]);
  };

  return (
    <div style={{
      display: "flex",
      background: "#e3f0ff",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
    }}>
      <div style={{ flex: 1, padding: "32px 56px" }}>
        {assignments.length === 0 && (
          <div style={{ textAlign: "center", color: "#1565c0", marginTop: "3rem" }}>
            No assignments found.
          </div>
        )}
        {assignments.map((a) => (
          <div
            key={a.id}
            style={{
              background: "#f8faff",
              borderRadius: "12px",
              padding: "24px 30px",
              marginBottom: "22px",
              boxShadow: "0 1px 8px rgba(21,101,192,0.04)",
              border: "1.5px solid #b8ddfa",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "1.15rem", color: "#183965", marginBottom: "6px" }}>
              {a.title}
            </div>
            <div style={{ color: "#2787cc", fontSize: "0.99rem", fontWeight: "500", marginBottom: "10px" }}>
              {a.due && a.due.toDate ? a.due.toDate().toLocaleString() : a.due}
            </div>
            <div style={{ color: "#333", fontSize: "1rem", marginBottom: "17px" }}>
              {a.desc}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button
                style={{
                  background: "#1565c0",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "9px 24px",
                  fontWeight: "bold",
                  fontSize: "0.97rem",
                  boxShadow: "0 1px 5px rgba(21,101,192,0.04)",
                  cursor: "pointer",
                }}
                onClick={() => setModalAssignment(a)}
              >
                View Assignment <span style={{ marginLeft: "5px" }}>→</span>
              </button>
              {submittedAssignments.includes(a.id) ? (
                <span style={{
                  background: "#e9f6ec", color: "#1565c0", borderRadius: "14px",
                  padding: "7px 18px", fontWeight: "bold", fontSize: "0.94rem",
                  display: "flex", alignItems: "center", gap: "6px", border: "1px solid #b2e0fa",
                }}>
                  <span role="img" aria-label="submitted">📄</span> Submitted
                </span>
              ) : (
                <span style={{
                  background: "#f1e6ee", color: "#1565c0", borderRadius: "14px",
                  padding: "7px 18px", fontWeight: "bold", fontSize: "0.94rem",
                  display: "flex", alignItems: "center", gap: "6px", border: "1px solid #b2e0fa",
                }}>
                  <span role="img" aria-label="not submitted">⏳</span> Not Submitted
                </span>
              )}
            </div>
          </div>
        ))}

        {modalAssignment && (
          <AssignmentDetail
            assignment={modalAssignment}
            onClose={() => setModalAssignment(null)}
            onSubmit={async (fileData) => {
              await handleSubmitAssignment(modalAssignment.id, fileData);
              setModalAssignment(null);
            }}
            submitted={submittedAssignments.includes(modalAssignment.id)}
          />
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;
