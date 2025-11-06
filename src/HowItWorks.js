import React from "react";

function HowItWorks() {
  return (
    <div>
     
      <div
        style={{
          background: "#e3f0ff",  // changed from #f8f7e5 to white
          padding: "50px 0",
          minHeight: "60vh",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            display: "flex",
            justifyContent: "space-between",
            margin: "0 auto",
            alignItems: "flex-start",
          }}
        >
          {/* Left column: Text & icons */}
          <div style={{ flex: 1, paddingRight: "35px" }}>
            <h1 style={{ fontWeight: "bold", fontSize: "2.8rem" }}>How it Works</h1>
            <p
              style={{
                fontSize: "1.25rem",
                margin: "30px 0",
                color: "#555",
                lineHeight: "1.7",
              }}
            >
              GradeWise is designed to be intuitive and easy to use. Whether you're a student submitting your work or a teacher grading it, our platform makes the process seamless.
            </p>

            <div style={{ display: "flex", alignItems: "flex-start", marginTop: "30px" }}>
              {/* Student block */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  marginBottom: "35px",
                }}
              >
                <div
                  style={{
                    background: "#43A047",
                    borderRadius: "50%",
                    width: "44px",
                    height: "44px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "2rem",
                    marginRight: "18px",
                  }}
                >
                  <span>👤</span>
                </div>
                <div>
                  <h2 style={{ fontWeight: "bold", fontSize: "1.4rem", marginBottom: "5px" }}>For Students</h2>
                  <p style={{ fontSize: "1rem", color: "#555" }}>
                    Easily upload your assignments, track deadlines, and view your grades and feedback all in one place. No more lost papers or missed due dates.
                  </p>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "flex-start", marginBottom: "25px" }}>
              {/* Teacher block */}
              <div
                style={{
                  background: "#ff9800",
                  borderRadius: "50%",
                  width: "44px",
                  height: "44px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "2rem",
                  marginRight: "18px",
                }}
              >
                <span>📚</span>
              </div>
              <div>
                <h2 style={{ fontWeight: "bold", fontSize: "1.4rem", marginBottom: "5px" }}>For Teachers</h2>
                <p style={{ fontSize: "1rem", color: "#555" }}>
                  Manage your courses, upload assignments, and grade submissions efficiently. Our AI-powered plagiarism checker helps ensure academic integrity.
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Image card */}
          <div
            style={{
              flex: "0 0 410px",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <div
              style={{
                background: "#d6e9feff",
                borderRadius: "18px",
                boxShadow: "0 7px 32px rgba(100,100,100,0.15)",
                padding: "20px 28px",
                maxWidth: "370px",
                marginTop: "15px",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=650&q=80"
                alt="A clean, modern desk with a laptop, notebooks, and a cup of coffee, representing a productive learning environment."
                style={{
                  width: "100%",
                  borderRadius: "12px",
                  marginBottom: "16px",
                }}
              />
              <div style={{ fontSize: "1.05rem", color: "#555" }}>
                A clean, modern desk with a laptop, notebooks, and a cup of coffee, representing a productive learning environment.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer
          style={{
            textAlign: "center",
            padding: "36px 0 15px 0",
            color: "#888",
            fontSize: "1.1rem",
          }}
        >
          © 2025 GradeWise. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default HowItWorks;
