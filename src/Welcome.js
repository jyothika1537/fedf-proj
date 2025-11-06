import React from "react";

function Welcome({ onStudentPortal, onTeacherPortal }) {
  return (
    <div
      style={{
        background: "#e3f0ff",
        minHeight: "100vh",
        fontFamily: "cursive",
      }}
    >
      {/* Logo and Heading */}
      <header
        style={{
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          padding: "30px 60px",
        }}
      >
        <span
          style={{
            fontWeight: "bold",
            fontSize: "2rem",
            display: "flex",
            alignItems: "center",
          }}
        >
          <span
            style={{
              border: "2px solid #1565c0",
              borderRadius: "5px",
              padding: "3px 10px",
              marginRight: "10px",
              fontSize: "1.6rem",
              color: "#1565c0",
            }}
          >
            📔
          </span>
          GradeWise
        </span>
        <div
          style={{ marginLeft: "auto", fontWeight: "500", fontSize: "1.1rem" }}
        >
          <button
            style={{
              background: "none",
              border: "none",
              marginRight: "20px",
              fontSize: "inherit",
              cursor: "pointer",
            }}
            onClick={onStudentPortal}
          >
            Student Portal
          </button>
          <button
            style={{
              background: "none",
              border: "none",
              fontSize: "inherit",
              cursor: "pointer",
            }}
            onClick={onTeacherPortal}
          >
            Teacher Portal
          </button>
        </div>
      </header>

      {/* Main section */}
      <main
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: "60px",
          marginBottom: "40px",
        }}
      >
        <h1
          style={{
            fontWeight: "bold",
            fontSize: "3rem",
            textAlign: "center",
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Welcome to <span style={{ color: "#1565c0" }}>GradeWise</span>
        </h1>
        <div
          style={{
            fontSize: "1.3rem",
            color: "#555",
            textAlign: "center",
            maxWidth: "700px",
            margin: "25px auto",
          }}
        >
          A streamlined platform for submitting assignments and receiving
          feedback.
          <br />
          Simplifying education for students and teachers.
        </div>
        <div style={{ display: "flex", gap: "30px", marginTop: "30px" }}>
          <button
            style={{
              background: "#1565c0",
              color: "white",
              fontSize: "1.2rem",
              border: "none",
              borderRadius: "10px",
              padding: "18px 50px",
              fontWeight: "bold",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              boxShadow: "0 2px 8px rgba(21,101,192,0.09)",
            }}
            onClick={onStudentPortal}
          >
            <span>👤</span> Student Portal
          </button>
          <button
            style={{
              background: "#fff",
              color: "#1565c0",
              fontSize: "1.2rem",
              border: "1px solid #1565c0",
              borderRadius: "10px",
              padding: "18px 50px",
              fontWeight: "bold",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              boxShadow: "0 2px 8px rgba(21,101,192,0.05)",
            }}
            onClick={onTeacherPortal}
          >
            <span>🧑‍🏫</span> Teacher Portal
          </button>
        </div>
      </main>
    </div>
  );
}

export default Welcome;
