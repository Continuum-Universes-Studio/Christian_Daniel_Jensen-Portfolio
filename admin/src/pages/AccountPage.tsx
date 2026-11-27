import { useState, type FormEvent } from "react";
import { saveAccount } from "../api";

export default function AccountPage({ username, onRenamed }: { username: string; onRenamed: (username: string) => void }) {
  const [name, setName] = useState(username);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
    try {
      const session = await saveAccount(name, currentPassword, newPassword);
      if (session.username) onRenamed(session.username);
      setCurrentPassword("");
      setNewPassword("");
      setNotice("Account saved.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The account was not saved.");
    }
  }

  return (
    <form className="editor" onSubmit={onSubmit}>
      <h1>Account</h1>
      <label>Name<input value={name} onChange={(event) => setName(event.target.value)} /></label>
      <label>Current password<input type="password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} /></label>
      <label>
        New password
        <input type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
      </label>
      <p className="notice">Leave the new password blank to keep the current one.</p>
      {error ? <p className="error">{error}</p> : null}
      {notice ? <p className="notice">{notice}</p> : null}
      <button type="submit">Save account</button>
    </form>
  );
}
