import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { loadPages, savePage } from "../api";

export default function PageEdit() {
  const { id = "" } = useParams();
  const [title, setTitle] = useState("");
  const [kicker, setKicker] = useState("");
  const [summary, setSummary] = useState("");
  const [body, setBody] = useState("");
  const [slug, setSlug] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadPages()
      .then((pages) => {
        const page = pages.find((item) => String(item.id) === id);
        if (!page) {
          setError("That page is not here.");
          return;
        }
        setTitle(page.title);
        setKicker(page.kicker);
        setSummary(page.summary);
        setBody(page.body);
        setSlug(page.slug);
      })
      .catch((caught: unknown) => setError(caught instanceof Error ? caught.message : "The page could not be loaded."));
  }, [id]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
    try {
      await savePage(Number(id), { title, kicker, summary, body });
      setNotice("Saved.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The page was not saved.");
    }
  }

  return (
    <form className="editor" onSubmit={onSubmit}>
      <p><Link to="/pages">Pages</Link>{slug ? ` / ${slug}` : ""}</p>
      <h1>Edit page</h1>
      <label>Title<input value={title} onChange={(event) => setTitle(event.target.value)} /></label>
      <label>Kicker<input value={kicker} onChange={(event) => setKicker(event.target.value)} /></label>
      <label>Summary<input value={summary} onChange={(event) => setSummary(event.target.value)} /></label>
      <label>
        Body
        <textarea value={body} onChange={(event) => setBody(event.target.value)} />
      </label>
      <p className="notice">Blank line between blocks. Start a line with ##, ###, -, or &gt;.</p>
      {error ? <p className="error">{error}</p> : null}
      {notice ? <p className="notice">{notice}</p> : null}
      <button type="submit">Save page</button>
    </form>
  );
}
