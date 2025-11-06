import React, { useState, useEffect } from "react";
import { auth, db } from "./firebaseConfig";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import Welcome from "./Welcome";
import HowItWorks from "./HowItWorks";
import StudentDashboard from "./StudentDashboard";
import TeacherDashboard from "./TeacherDashboard";
import StudentPortal from "./StudentPortal";
import TeacherPortal from "./TeacherPortal";
import CreateAssignment from "./CreateAssignment";
import Grading from "./Grading";
import Navbar from "./Navbar";
import { NotificationProvider } from "./NotificationsContext";

function App() {
  const [authInitialized, setAuthInitialized] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [page, setPage] = useState("dashboard"); // internal dashboard page

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        setUserRole(userDoc.exists() ? userDoc.data().role.toLowerCase() : null);
      } else {
        setUserRole(null);
      }
      setAuthInitialized(true);
    });

    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await signOut(auth);
    setCurrentUser(null);
    setUserRole(null);
  };

  if (!authInitialized) return <div>Loading...</div>;

  if (!currentUser) {
    if (page === "student-portal") {
      return <StudentPortal />;
    }
    if (page === "teacher-portal") {
      return <TeacherPortal />;
    }
    return (
      <>
        <Welcome
          onStudentPortal={() => setPage("student-portal")}
          onTeacherPortal={() => setPage("teacher-portal")}
        />
        <HowItWorks />
      </>
    );
  }

  // Dashboard render based on user role
  if (userRole === "student") {
    return (
      <NotificationProvider currentUserId={currentUser.uid}>
        <Navbar username={currentUser.email} onSignOut={handleSignOut} />
        <StudentDashboard username={currentUser.email} />
      </NotificationProvider>
    );
  }

  if (userRole === "teacher") {
    // Internal pages inside teacher dashboard
    if (page === "create-assignment") {
      return (
        <NotificationProvider currentUserId={currentUser.uid}>
          <Navbar username={currentUser.email} onSignOut={handleSignOut} />
          <CreateAssignment onCreated={() => setPage("dashboard")} />
        </NotificationProvider>
      );
    }

    if (page === "grading") {
      return (
        <NotificationProvider currentUserId={currentUser.uid}>
          <Navbar username={currentUser.email} onSignOut={handleSignOut} />
          <Grading />
        </NotificationProvider>
      );
    }

    return (
      <NotificationProvider currentUserId={currentUser.uid}>
        <Navbar username={currentUser.email} onSignOut={handleSignOut} />
        <TeacherDashboard
          onGotoDashboard={() => setPage("dashboard")}
          onGotoCreateAssignment={() => setPage("create-assignment")}
          onGotoGrading={() => setPage("grading")}
        />
      </NotificationProvider>
    );
  }

  return <div>User role unknown or unauthorized</div>;
}

export default App;
