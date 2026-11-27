import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { loadPosts, type DeskPost } from "../api";

export default function PostsDesk() {
  const [posts, setPosts] = useState<DeskPost[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    loadPosts().then(setPosts).catch((caught: unknown) => {
      setError(caught instanceof Error ? caught.message : "The posts could not be loaded.");
    });
  }, []);

  return (
    <section>
      <div className="actions">
        <h2>Blog</h2>
        <Link to="/blog/new">New post</Link>
      </div>
      {error ? <p className="error">{error}</p> : null}
      {posts?.map((post) => (
        <Link className="row" key={post.id} to={`/blog/${post.id}`}>
          <strong>{post.title}</strong>
          <span>{post.date}</span>
        </Link>
      ))}
    </section>
  );
}
