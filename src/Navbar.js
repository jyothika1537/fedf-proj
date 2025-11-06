import React from "react";

function Navbar({ username, onSignOut }) {
  return (
    <nav
      style={{
        width: "100%",
        background: "#1565c0",
        padding: "15px 38px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 8px rgba(21,101,192,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <span
          style={{
            fontWeight: "bold",
            fontSize: "1.44rem",
            color: "#fff",
            fontFamily: "cursive",
            display: "flex",
            alignItems: "center",
          }}
        >
          <span
            style={{
              border: "2px solid #fff",
              borderRadius: "4px",
              padding: "2px 8px",
              marginRight: "8px",
              color: "#fff",
              fontSize: "1.12rem",
            }}
          >
            
                 📚

          </span>
          GradeWise
        </span>
        <span
          style={{
            marginLeft: "22px",
            color: "#e3f0ff",
            fontWeight: "bold",
            fontSize: "1.05rem",
          }}
        >
      
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "25px" }}>
        <span style={{ color: "#e3f0ff", fontSize: "1rem" }}>{username}</span>
        <button
          style={{
            background: "#e3f0ff",
            color: "#1565c0",
            fontWeight: "bold",
            border: "none",
            fontSize: "1rem",
            padding: "8px 22px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={onSignOut}
        >
          Sign Out
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
