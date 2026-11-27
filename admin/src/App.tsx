import { useEffect, useState } from "react";
import { NavLink, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { currentSession, signOut } from "./api";
import AccountPage from "./pages/AccountPage";
import LoginPage from "./pages/LoginPage";
import PageEdit from "./pages/PageEdit";
import PagesDesk from "./pages/PagesDesk";
import PostEdit from "./pages/PostEdit";
import PostsDesk from "./pages/PostsDesk";

export default function App() {
  const [username, setUsername] = useState<string | null | undefined>(undefined);
  const navigate = useNavigate();

  useEffect(() => {
    let alive = true;
    currentSession()
      .then((session) => {
        if (alive) setUsername(session.username);
      })
      .catch(() => {
        if (alive) setUsername(null);
      });
    return () => {
      alive = false;
    };
  }, []);

  if (username === undefined) {
    return (
      <main className="desk">
        <p className="notice">Opening the desk…</p>
      </main>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={username ? <Navigate to="/" replace /> : <LoginPage onSignedIn={setUsername} />} />
      <Route
        path="/*"
        element={
          username ? (
            <div className="desk">
              <header className="bar">
                <div>
                  <h1>Portfolio desk</h1>
                  <p>Signed in as {username}.</p>
                </div>
                <button
                  className="quiet"
                  type="button"
                  onClick={() => {
                    void signOut().finally(() => {
                      setUsername(null);
                      navigate("/login");
                    });
                  }}
                >
                  Sign out
                </button>
              </header>
              <nav className="sections">
                <NavLink to="/pages">Pages</NavLink>
                <NavLink to="/blog">Blog</NavLink>
                <NavLink to="/account">Account</NavLink>
                <a href="/">View site</a>
              </nav>
              <Routes>
                <Route index element={<Navigate to="/pages" replace />} />
                <Route path="pages" element={<PagesDesk />} />
                <Route path="pages/:id" element={<PageEdit />} />
                <Route path="blog" element={<PostsDesk />} />
                <Route path="blog/new" element={<PostEdit />} />
                <Route path="blog/:id" element={<PostEdit />} />
                <Route path="account" element={<AccountPage username={username} onRenamed={setUsername} />} />
              </Routes>
            </div>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  );
}
