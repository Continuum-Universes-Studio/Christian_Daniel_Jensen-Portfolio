export type PageDoc = {
  id: number;
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  html: string;
};

export type PostDoc = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  html: string;
};

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(path);
  if (!response.ok) throw new Error("That page could not be loaded.");
  return response.json() as Promise<T>;
}

export function loadPages() {
  return getJson<PageDoc[]>("/api/pages");
}

export function loadPage(slug: string) {
  return getJson<PageDoc>(`/api/pages/${slug}`);
}

export function loadPosts() {
  return getJson<PostDoc[]>("/api/posts");
}

export function loadPost(slug: string) {
  return getJson<PostDoc>(`/api/posts/${slug}`);
}
