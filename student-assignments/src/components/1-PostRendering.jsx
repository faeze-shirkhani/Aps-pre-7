import React, { useState, useEffect } from "react";
const URL = "https://jsonplaceholder.typicode.com/posts";

function PostRendering() {
  const [posts, setposts] = useState([]); //store posts
  const [loading, setloading] = useState(true);

  useEffect(() => {
    async function getPosts() {
      const res = await fetch(URL);
      const data = await res.json();
      setposts(data);
      setloading(false);
    }
    getPosts();
  }, []);

  return (
    <>
      {loading ? (
        <p>loading...</p>
      ) : (
        <ul>
          {posts.map((p) => (
            <li key={p.id}>{p.title}</li>
          ))}
        </ul>
      )}
    </>
  );
}

export default PostRendering;
