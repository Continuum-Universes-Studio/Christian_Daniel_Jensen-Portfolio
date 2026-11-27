import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { loadPost, type PostDoc } from "../api";
import NotFoundPage from "./NotFoundPage";

export default function PostPage() {
  const { slug = "" } = useParams();
  const [post, setPost] = useState<PostDoc | null | undefined>(undefined);

  useEffect(() => {
    let alive = true;
    setPost(undefined);
    loadPost(slug)
      .then((next) => {
        if (alive) setPost(next);
      })
      .catch(() => {
        if (alive) setPost(null);
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  useEffect(() => {
    if (post) document.title = `${post.title} — Christian Daniel Jensen`;
  }, [post]);

  if (post === undefined) return <p className="page-status">Opening the note…</p>;
  if (!post) return <NotFoundPage />;

  return (
    <main>
      <article className="article">
        <p className="heaven-label">
          <Link to="/blog">Blog</Link>
        </p>
        <h1>{post.title}</h1>
        <p className="lede">
          <time dateTime={post.date}>{post.date}</time>
        </p>
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
    </main>
  );
}
