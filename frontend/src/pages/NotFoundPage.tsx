import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main>
      <article className="article">
        <p className="heaven-label">Missing</p>
        <h1>That page is not on this site.</h1>
        <p className="lede">
          <Link to="/">Return home</Link>
        </p>
      </article>
    </main>
  );
}
