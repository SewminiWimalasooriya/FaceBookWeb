import React from "react";
import { Link } from "react-router-dom";
import SocialPost from "./SocialPost.jsx";
import { FaFacebook } from "react-icons/fa";

export default function Feed({ posts }) {
  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center", // Vertically center
          gap: "10px", // Space between icon and text
          marginTop: "50px",
          textAlign: "left",
        }}
      >
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: "40px", color: "#1877F2" }}
        >
          <FaFacebook />
        </a>

        <h2 style={{ margin: 0 , color: "#1877F2" }}>Facebook Prototype</h2>
      </div>

      <Link to="/create" style={{ textDecoration: "none" }}>
        <button
          style={{
            marginBottom: "15px",
            borderRadius: "9px",
            padding: "10px",
            width: "100%",
            fontSize: "1rem",
            textAlign: "left",
            border: "1px solid #ccc",
            backgroundColor: "#f0f2f5",
            cursor: "pointer",
            color: "#65676b",
            marginTop: "20px",
          }}
        >
          Post something here.....
        </button>
      </Link>

      {posts.length === 0 ? (
        <p>No posts yet...</p>
      ) : (
        posts.map((post) => <SocialPost key={post.id} post={post} />)
      )}
    </div>
  );
}
