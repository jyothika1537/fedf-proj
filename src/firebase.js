import { initializeApp, getApps } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getStorage, connectStorageEmulator } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAoyX83XDZRQlK0suh5jBDo2Yu1Mktoqq4",
  authDomain: "fedf-ps25-6e3da.firebaseapp.com",
  projectId: "fedf-ps25-6e3da",
  storageBucket: "fedf-ps25-6e3da.appspot.com",
  messagingSenderId: "27056391672",
  appId: "1:27056391672:web:5c9e731ac2ccdf2ff2020d",
  measurementId: "G-RV157PN88M",
};

// Initialize Firebase app only if none exists
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

let analytics;
if (typeof window !== "undefined" && process.env.NODE_ENV === "production") {
  analytics = getAnalytics(app);
}

// Connect to emulators if local development
if (typeof window !== "undefined" && window.location.hostname === "localhost") {
  connectAuthEmulator(auth, "http://localhost:9099");
  connectFirestoreEmulator(db, "localhost", 8080);
  connectStorageEmulator(storage, "localhost", 9199);
}

export { auth, db, storage, analytics };
export default app;
