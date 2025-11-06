import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PostCreator({ addPost }) {
  const [text, setText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploadedImage, setUploadedImage] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const navigate = useNavigate();

  // Profile photo upload
  const handleProfilePhoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setProfilePhoto(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  // Post image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setUploadedImage(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  // Form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return alert("Please enter something!");

    const newPost = {
      id: Date.now(),
      name: "You",
      body: text,
      // use uploaded image if available, otherwise use URL
      imageUrl: uploadedImage || imageUrl,
      profilePhoto,
      likeCount: 0,
      commentCount: 0,
    };

    addPost(newPost);
    navigate("/"); // Back to feed
  };

  // Inline styles
  const styles = {
    container: {
      maxWidth: "600px",
      margin: "40px auto",
      padding: "24px",
      backgroundColor: "#fff",
      borderRadius: "16px",
      boxShadow: "0 6px 20px rgba(5, 5, 5, 0.45)",
    },
    heading: {
      textAlign: "center",
      color: "#1877F2",
      marginBottom: "20px",
      fontSize: "2.0rem",
      fontWeight: "600",
    },
    inputWrapper: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },
    field: {
      width: "100%",
      boxSizing: "border-box",
      padding: "12px",
      border: "1.5px solid #d1d5db",
      borderRadius: "10px",
      fontSize: "0.95rem",
      outline: "none",
      marginTop: "5px",
    },
    label: {
      fontWeight: "500",
      color: "#1352c0ff",
      fontSize: "1rem",
      fontWeight: "600",

    },
    previewImage: {
      width: "100%",
      borderRadius: "10px",
      marginTop: "10px",
      objectFit: "cover",
    },
    profilePreview: {
      width: "70px",
      height: "70px",
      borderRadius: "50%",
      objectFit: "cover",
      border: "2px solid #2563eb",
      marginTop: "10px",
    },
    button: {
      background: "#2563eb",
      color: "white",
      fontWeight: "500",
      padding: "12px",
      borderRadius: "10px",
      border: "none",
      cursor: "pointer",
      fontSize: "1rem",
      width: "100%",
      marginTop: "10px",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Create a Post</h2>
      <form onSubmit={handleSubmit} style={styles.inputWrapper}>
        <label style={styles.label}>Add Your Thoughts:</label>
        <textarea
          placeholder="What's on your mind?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          style={styles.field}
          required
        />

        {/* Image Upload Option */}
        <div>
          <label style={styles.label}>Upload Image:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={styles.field}
          />
        </div>
        {/* Image URL Option */}
        <input
          type="url"
          placeholder="Image URL can added here"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          style={styles.field}
        />

        {uploadedImage && (
          <img
            src={uploadedImage}
            alt="Uploaded Preview"
            style={styles.previewImage}
          />
        )}

        {/* Profile Photo */}
        <div>
          <label style={styles.label}>Profile Photo:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleProfilePhoto}
            style={styles.field}
          />
        </div>

        {profilePhoto && (
          <img
            src={profilePhoto}
            alt="Profile preview"
            style={styles.profilePreview}
          />
        )}

        <button
          type="submit"
          style={styles.button}
          onMouseOver={(e) => (e.target.style.background = "#1e40af")}
          onMouseOut={(e) => (e.target.style.background = "#2563eb")}
        >
          Post
        </button>
      </form>
    </div>
  );
}
