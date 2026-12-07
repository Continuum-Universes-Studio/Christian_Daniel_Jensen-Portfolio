import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { createPost, loadPosts, removePost, savePost } from "../api";

export default function PostEdit() {
  const { id = "new" } = useParams();
  const creating = id === "new";
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [body, setBody] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (creating) return;
    loadPosts()
      .then((posts) => {
        const post = posts.find((item) => String(item.id) === id);
        if (!post) {
          setError("That post is not here.");
          return;
        }
        setTitle(post.title);
        setExcerpt(post.excerpt);
        setDate(post.date);
        setBody(post.body);
      })
      .catch((caught: unknown) => setError(caught instanceof Error ? caught.message : "The post could not be loaded."));
  }, [creating, id]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    try {
      const saved = creating
        ? await createPost({ title, excerpt, date, body })
        : await savePost(Number(id), { title, excerpt, date, body });
      navigate(`/blog/${saved.id}`, { replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The post was not saved.");
    }
  }

  return (
    <form className="editor" onSubmit={onSubmit}>
      <p><Link to="/blog">Blog</Link></p>
      <h1>{creating ? "New post" : "Edit post"}</h1>
      <label>Title<input value={title} onChange={(event) => setTitle(event.target.value)} /></label>
      <label>Date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
      <label>Excerpt<input value={excerpt} onChange={(event) => setExcerpt(event.target.value)} /></label>
      <label>
        Body (HTML supported)
        <textarea value={body} onChange={(event) => setBody(event.target.value)} />
      </label>
      <p className="notice">HTML formatting such as headings, links, lists, images, and tables is supported.</p>
      {error ? <p className="error">{error}</p> : null}
      <div className="actions">
        <button type="submit">Save post</button>
        {creating ? null : (
          <button
            className="danger"
            type="button"
            onClick={() => {
              if (!window.confirm("Delete this post?")) return;
              void removePost(Number(id)).then(() => navigate("/blog"));
            }}
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}
