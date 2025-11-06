import { initializeApp, getApps } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAoyX83XDZRQlK0suh5jBDo2Yu1Mktoqq4",
  authDomain: "fedf-ps25-6e3da.firebaseapp.com",
  projectId: "fedf-ps25-6e3da",
  storageBucket: "fedf-ps25-6e3da.appspot.com",
  messagingSenderId: "27056391672",
  appId: "1:27056391672:web:5c9e731ac2cdf2ff2020d",
};

// Initialize Firebase app once
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize Firestore and Auth
const db = getFirestore(app);
const auth = getAuth(app);

// Initialize Analytics only on production and on client-side (browser)
let analytics;
if (typeof window !== "undefined" && process.env.NODE_ENV === "production") {
  analytics = getAnalytics(app);
}

// Connect to Firebase Emulators when in localhost environment
if (typeof window !== "undefined" && window.location.hostname === "localhost") {
  connectFirestoreEmulator(db, "localhost", 8080);
  connectAuthEmulator(auth, "http://localhost:9099");
}

export { db, auth, analytics };
export default app;
