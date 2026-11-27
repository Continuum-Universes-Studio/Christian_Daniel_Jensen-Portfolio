export type Session = { username: string | null };

export type DeskPage = {
  id: number;
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  body: string;
};

export type DeskPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  body: string;
};

async function send<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  const data = (await response.json().catch(() => ({}))) as { error?: string };
  if (!response.ok) throw new Error(data.error || "The desk could not do that.");
  return data as T;
}

export function currentSession() {
  return send<Session>("/api/session");
}

export function signIn(username: string, password: string) {
  return send<Session>("/api/session", { method: "POST", body: JSON.stringify({ username, password }) });
}

export function signOut() {
  return send<{ ok: boolean }>("/api/session", { method: "DELETE" });
}

export function loadPages() {
  return send<DeskPage[]>("/api/manage/pages");
}

export function savePage(id: number, page: Pick<DeskPage, "title" | "kicker" | "summary" | "body">) {
  return send<DeskPage>(`/api/manage/pages/${id}`, { method: "PUT", body: JSON.stringify(page) });
}

export function loadPosts() {
  return send<DeskPost[]>("/api/manage/posts");
}

export function createPost(post: Pick<DeskPost, "title" | "excerpt" | "body" | "date">) {
  return send<DeskPost>("/api/manage/posts", { method: "POST", body: JSON.stringify(post) });
}

export function savePost(id: number, post: Pick<DeskPost, "title" | "excerpt" | "body" | "date">) {
  return send<DeskPost>(`/api/manage/posts/${id}`, { method: "PUT", body: JSON.stringify(post) });
}

export function removePost(id: number) {
  return send<{ ok: boolean }>(`/api/manage/posts/${id}`, { method: "DELETE" });
}

export function saveAccount(username: string, currentPassword: string, newPassword: string) {
  return send<Session>("/api/manage/account", {
    method: "PUT",
    body: JSON.stringify({ username, currentPassword, newPassword }),
  });
}
