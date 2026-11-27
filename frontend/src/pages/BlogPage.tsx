import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { loadPosts, type PostDoc } from "../api";

export default function BlogPage() {
  const [posts, setPosts] = useState<PostDoc[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Blog — Christian Daniel Jensen";
    loadPosts()
      .then(setPosts)
      .catch(() => setError("The blog could not be loaded. Start the API, then refresh."));
  }, []);

  return (
    <main>
      <article className="article">
        <p className="heaven-label">Studio notes</p>
        <h1>Blog</h1>
        {error ? <p className="page-status">{error}</p> : null}
        {posts ? (
          <div className="post-list">
            {posts.map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`}>
                <time dateTime={post.date}>{post.date}</time>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
              </Link>
            ))}
          </div>
        ) : null}
      </article>
    </main>
  );
}
