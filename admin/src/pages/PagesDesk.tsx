import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { loadPages, type DeskPage } from "../api";

export default function PagesDesk() {
  const [pages, setPages] = useState<DeskPage[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    loadPages().then(setPages).catch((caught: unknown) => {
      setError(caught instanceof Error ? caught.message : "The pages could not be loaded.");
    });
  }, []);

  return (
    <section>
      <h2>Pages</h2>
      {error ? <p className="error">{error}</p> : null}
      {pages?.map((page) => (
        <Link className="row" key={page.id} to={`/pages/${page.id}`}>
          <strong>{page.title}</strong>
          <span>/{page.slug}</span>
        </Link>
      ))}
    </section>
  );
}
