import React, { useState, useEffect } from "react";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "./firebaseConfig";

function Grading() {
  const [grades, setGrades] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [assignmentId, setAssignmentId] = useState("");
  const [grade, setGrade] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    async function fetchGrades() {
      const gradesCol = collection(db, "grades");
      const gradeSnapshot = await getDocs(gradesCol);
      const gradesList = gradeSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setGrades(gradesList);
    }
    fetchGrades().catch(console.error);
  }, []);

  async function submitGrade(e) {
    e.preventDefault();
    try {
      const gradesCol = collection(db, "grades");
      await addDoc(gradesCol, {
        studentId,
        assignmentId,
        grade,
        feedback,
        gradedBy: "Teacher1", // example fixed teacher ID
        gradedAt: new Date()
      });
      alert("Grade submitted successfully!");
      setStudentId("");
      setAssignmentId("");
      setGrade("");
      setFeedback("");
      // Refresh grades list
      const gradeSnapshot = await getDocs(gradesCol);
      const gradesList = gradeSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setGrades(gradesList);
    } catch (error) {
      console.error("Error submitting grade: ", error);
    }
  }

  return (
    <div>
      <h2>Submit Grade</h2>
      <form onSubmit={submitGrade}>
        <input
          type="text"
          placeholder="Student ID"
          value={studentId}
          onChange={e => setStudentId(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Assignment ID"
          value={assignmentId}
          onChange={e => setAssignmentId(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Grade"
          value={grade}
          onChange={e => setGrade(e.target.value)}
          required
        />
        <textarea
          placeholder="Feedback"
          value={feedback}
          onChange={e => setFeedback(e.target.value)}
        />
        <button type="submit">Submit Grade</button>
      </form>

      <h3>Submitted Grades</h3>
      <ul>
        {grades.map(g => (
          <li key={g.id}>
            Student: {g.studentId}, Assignment: {g.assignmentId}, Grade: {g.grade}, Feedback: {g.feedback}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Grading;
