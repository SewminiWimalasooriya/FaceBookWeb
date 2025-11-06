import React from "react";

export default function SocialPost({ post }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "10px",
        marginBottom: "10px",
        boxShadow: "0 3px 20px rgba(120, 129, 185, 0.37)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        {post.profilePhoto ? (
          <img
            src={post.profilePhoto}
            alt="Profile"
            width="40"
            height="40"
            style={{ borderRadius: "50%",border: "2px solid #789be2ff" }}
          />
        ) : (
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "#a3bce7ff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {post.name.charAt(0)}
            
          </div>
        )}
        <strong style={{color:"#0e3c8bff", fontWeight:"bold",fontSize: "1.2rem"}}>{post.name}</strong>
      </div>

      <p>{post.body}</p>

      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt="Post"
          style={{ width: "100%", borderRadius: "10px" }}
        />
      )}

      <div style={{ marginTop: "5px" }}>
        ❤️ {post.likeCount} 💬 {post.commentCount}
      </div>
    </div>
  );
}
