import { useEffect, useState, type FormEvent } from "react";
import { signIn } from "../api";

export default function LoginPage({ onSignedIn }: { onSignedIn: (username: string) => void }) {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Portfolio desk";
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    try {
      const session = await signIn(username, password);
      if (session.username) onSignedIn(session.username);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "That sign-in did not match.");
    }
  }

  return (
    <main className="sign-in">
      <form className="sheet" onSubmit={onSubmit}>
        <h1>Portfolio desk</h1>
        <p className="notice">Sign in to edit the pages and the blog. This desk stays on this computer.</p>
        <label>
          Name
          <input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" />
        </label>
        {error ? <p className="error">{error}</p> : null}
        <button type="submit">Sign in</button>
      </form>
    </main>
  );
}
