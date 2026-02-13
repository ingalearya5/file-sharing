import React, { useRef, useState } from "react";
import { getSignedUrl, uploadFile } from "../services/api";

const styles = {
  container: {
    maxWidth: "500px",
    margin: "80px auto",
    textAlign: "center",
    fontFamily: "Arial",
  },
  heading: {
    fontSize: "32px",
  },
  subtitle: {
    marginBottom: "30px",
    color: "#555",
  },
  button: {
    padding: "12px 20px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#4f46e5",
    color: "white",
  },
  successBox: {
    marginTop: "20px",
    color: "green",
    fontWeight: "bold",
  },
  errorBox: {
    marginTop: "20px",
    color: "red",
    fontWeight: "bold",
  },
  previewBox: {
    marginTop: "25px",
  },
  imagePreview: {
    marginTop: "15px",
    maxWidth: "100%",
    borderRadius: "8px",
  },
};

export const Home = () => {
  const fileInput = useRef();

  const [fileUrl, setFileUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setIsUploading(true);
    setSuccess(false);
    setError("");

    try {
      // 1️⃣ Get fresh signed URL
      const signedUrl = await getSignedUrl();

      // 2️⃣ Upload file
      await uploadFile(signedUrl, selectedFile);

      // 3️⃣ Remove query params for public link
      const cleanUrl = signedUrl.split("?")[0];

      setFileUrl(cleanUrl);
      setSuccess(true);
    } catch (err) {
      setError("Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Filebin</h1>
      <p style={styles.subtitle}>Convenient File Sharing in 3 Easy Steps.</p>

      <input
        type="file"
        ref={fileInput}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      <button
        onClick={() => fileInput.current.click()}
        disabled={isUploading}
        style={{
          ...styles.button,
          opacity: isUploading ? 0.6 : 1,
        }}
      >
        {isUploading ? "Uploading..." : "Select File To Upload"}
      </button>

      {success && <div style={styles.successBox}>✅ Upload Successful!</div>}

      {error && <div style={styles.errorBox}>❌ {error}</div>}

      {fileUrl && (
        <div style={styles.previewBox}>
          <p>
            <strong>File URL:</strong>
          </p>
          <a href={fileUrl} target="_blank" rel="noreferrer">
            {fileUrl}
          </a>

          {/* Image Preview (only if it's an image) */}
          {fileUrl.match(/\.(jpeg|jpg|png|gif|webp)$/i) && (
            <img src={fileUrl} alt="Uploaded" style={styles.imagePreview} />
          )}
        </div>
      )}
    </div>
  );
};
