import React, { useState } from "react";
import { db, storage } from "./firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

function UploadAssignment({ assignmentId, studentId, onUpload }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }
    setUploading(true);

    try {
      // Create storage reference
      const fileRef = ref(storage, `submissions/${assignmentId}/${studentId}/${file.name}`);

      // Upload file
      await uploadBytes(fileRef, file);

      // Get file download URL
      const fileUrl = await getDownloadURL(fileRef);

      // Add submission document with timestamp
      await addDoc(collection(db, "submissions"), {
        assignmentId,
        studentId,
        fileUrl,
        fileName: file.name,
        submittedAt: serverTimestamp(),
        status: "submitted"
      });

      alert("Assignment uploaded successfully");
      if (onUpload) onUpload();
    } catch (error) {
      alert("Upload failed: " + error.message);
    }
    setUploading(false);
  };

  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      <button disabled={uploading} onClick={handleSubmit}>
        {uploading ? "Uploading..." : "Submit Assignment"}
      </button>
    </div>
  );
}

export default UploadAssignment;
