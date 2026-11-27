import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { loadPage, type PageDoc } from "../api";
import NotFoundPage from "./NotFoundPage";

export default function PageView() {
  const { slug = "" } = useParams();
  const [page, setPage] = useState<PageDoc | null | undefined>(undefined);

  useEffect(() => {
    let alive = true;
    setPage(undefined);
    loadPage(slug)
      .then((next) => {
        if (alive) setPage(next);
      })
      .catch(() => {
        if (alive) setPage(null);
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  useEffect(() => {
    if (page) document.title = `${page.title} — Christian Daniel Jensen`;
  }, [page]);

  if (page === undefined) return <p className="page-status">Opening the page…</p>;
  if (!page) return <NotFoundPage />;

  return (
    <main>
      <article className="article">
        <p className="heaven-label">{page.kicker}</p>
        <h1>{page.title}</h1>
        {page.summary ? <p className="lede">{page.summary}</p> : null}
        <div className="prose" dangerouslySetInnerHTML={{ __html: page.html }} />
      </article>
    </main>
  );
}
