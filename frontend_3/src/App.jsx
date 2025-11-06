import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Feed from "./components/Feed.jsx";
import PostCreator from "./components/PostCreator.jsx";


export default function App() {
  const [posts, setPosts] = useState([]);

  // Fetch posts once from JSONPlaceholder
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((res) => res.json())
      .then((data) => {
        const initial = data.map((p) => ({
          id: p.id,
          name: "User " + p.userId,
          body: p.body,
          imageUrl: `https://picsum.photos/seed/${p.id}/500/300`,
          likeCount: Math.floor(Math.random() * 100),
          commentCount: Math.floor(Math.random() * 20),
        }));
        setPosts(initial);
      });
  }, []);

  // Add a new post to top of feed
  const addPost = (newPost) => setPosts([newPost, ...posts]);

  return (
    <Routes>
      <Route path="/" element={<Feed posts={posts} />} />
      <Route path="/create" element={<PostCreator addPost={addPost} />} />
    </Routes>
  );
}
