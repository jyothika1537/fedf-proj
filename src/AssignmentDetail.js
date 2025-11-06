import React, { useState } from "react";
import { db, auth } from "./firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

function AssignmentDetail({ assignment, onClose, onSubmit, submitted }) {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [file, setFile] = useState(null);

  const storage = getStorage();

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (!file) {
      alert("Please select a file to upload");
      return;
    }
    const user = auth.currentUser;
    if (!user) {
      alert("You must be signed in to submit.");
      return;
    }
    setUploading(true);
    const storageRef = ref(storage, `submissions/${assignment.id}/${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProgress(progress);
      },
      (error) => {
        alert("Upload failed: " + error.message);
        setUploading(false);
      },
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        const submissionsCol = collection(db, "submissions");
        await addDoc(submissionsCol, {
          assignmentId: assignment.id,
          studentId: user.uid,           // Always store UID
          studentEmail: user.email,      // Always store email for teacher dashboard
          fileUrl: downloadURL,
          fileName: file.name,
          submittedAt: serverTimestamp(),
        });
        setUploading(false);
        setUploadProgress(0);
        setFile(null);
        alert("File submitted successfully!");
        onSubmit({ url: downloadURL, fileName: file.name });
      }
    );
  };

  return (
    <div style={{
      background: "white",
      padding: "20px",
      borderRadius: "8px",
      boxShadow: "0 0 10px gray",
      maxWidth: "600px",
      margin: "auto"
    }}>
      <h2>{assignment.title}</h2>
      <p>{assignment.desc}</p>
      <p>
        Due Date: {assignment.due?.toDate ? assignment.due.toDate().toLocaleString() : assignment.due}
      </p>
      {submitted ? (
        <p style={{ color: "green", fontWeight: "bold" }}>You have submitted this assignment.</p>
      ) : (
        <>
          <input type="file" onChange={handleFileChange} />
          <button disabled={uploading} onClick={handleSubmit}>
            {uploading ? `Uploading... ${uploadProgress.toFixed(0)}%` : "Submit Assignment"}
          </button>
        </>
      )}
      <button style={{ marginTop: "15px" }} onClick={onClose}>
        Close
      </button>
    </div>
  );
}

export default AssignmentDetail;
