import "dotenv/config";
import { createHash, randomBytes } from "node:crypto";
import { serve } from "@hono/node-server";
import { and, asc, desc, eq, gt } from "drizzle-orm";
import { Hono } from "hono";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import { db } from "./db.js";
import { hashPassword, verifyPassword } from "./passwords.js";
import { pages, posts, sessions, users } from "./schema.js";
import { slugify, textToHtml } from "./text.js";

const app = new Hono();
const cookieName = "portfolio_desk";

type SessionUser = { id: number; username: string };

function tokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

async function currentUser(cookie: string | undefined): Promise<SessionUser | null> {
  if (!cookie) return null;
  const [row] = await db
    .select({ id: users.id, username: users.username })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.tokenHash, tokenHash(cookie)), gt(sessions.expiresAt, new Date())))
    .limit(1);
  return row ?? null;
}

function pageJson(row: typeof pages.$inferSelect, withBody: boolean) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    kicker: row.kicker,
    summary: row.summary,
    html: textToHtml(row.body),
    ...(withBody ? { body: row.body } : {}),
  };
}

function postJson(row: typeof posts.$inferSelect, withBody: boolean) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    date: row.publishedOn,
    html: textToHtml(row.body, true),
    ...(withBody ? { body: row.body } : {}),
  };
}

app.get("/health", (c) => c.json({ ok: true }));

app.get("/pages", async (c) => {
  const rows = await db.select().from(pages).orderBy(asc(pages.sort), asc(pages.title));
  return c.json(rows.map((row) => pageJson(row, false)));
});

app.get("/pages/:slug", async (c) => {
  const [row] = await db.select().from(pages).where(eq(pages.slug, c.req.param("slug"))).limit(1);
  if (!row) return c.json({ error: "That page is not here." }, 404);
  return c.json(pageJson(row, false));
});

app.get("/posts", async (c) => {
  const rows = await db.select().from(posts).orderBy(desc(posts.publishedOn), asc(posts.sort));
  return c.json(rows.map((row) => postJson(row, false)));
});

app.get("/posts/:slug", async (c) => {
  const [row] = await db.select().from(posts).where(eq(posts.slug, c.req.param("slug"))).limit(1);
  if (!row) return c.json({ error: "That post is not here." }, 404);
  return c.json(postJson(row, false));
});

app.post("/session", async (c) => {
  const body = await c.req.json<{ username?: string; password?: string }>().catch(() => null);
  const username = body?.username?.trim() ?? "";
  const password = body?.password ?? "";
  const [user] = await db.select().from(users).where(eq(users.username, username)).limit(1);
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return c.json({ error: "That sign-in did not match." }, 401);
  }
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 14);
  await db.insert(sessions).values({ userId: user.id, tokenHash: tokenHash(token), expiresAt });
  setCookie(c, cookieName, token, {
    httpOnly: true,
    sameSite: "Lax",
    path: "/",
    secure: process.env.COOKIE_SECURE === "true",
    expires: expiresAt,
  });
  return c.json({ username: user.username });
});

app.get("/session", async (c) => {
  const user = await currentUser(getCookie(c, cookieName));
  return c.json({ username: user?.username ?? null });
});

app.delete("/session", async (c) => {
  const token = getCookie(c, cookieName);
  if (token) await db.delete(sessions).where(eq(sessions.tokenHash, tokenHash(token)));
  deleteCookie(c, cookieName, { path: "/" });
  return c.json({ ok: true });
});

app.use("/manage/*", async (c, next) => {
  const user = await currentUser(getCookie(c, cookieName));
  if (!user) return c.json({ error: "Sign in first." }, 401);
  await next();
});

app.put("/manage/account", async (c) => {
  const sessionUser = await currentUser(getCookie(c, cookieName));
  if (!sessionUser) return c.json({ error: "Sign in first." }, 401);
  const body = await c.req.json<{ username?: string; currentPassword?: string; newPassword?: string }>().catch(() => null);
  const username = body?.username?.trim() ?? "";
  const currentPassword = body?.currentPassword ?? "";
  const newPassword = body?.newPassword ?? "";
  if (!username || username.length > 80) return c.json({ error: "Choose a name." }, 400);
  if (!currentPassword) return c.json({ error: "Type the current password." }, 400);
  const [user] = await db.select().from(users).where(eq(users.id, sessionUser.id)).limit(1);
  if (!user || !(await verifyPassword(currentPassword, user.passwordHash))) {
    return c.json({ error: "That password did not match." }, 400);
  }
  const [taken] = await db.select({ id: users.id }).from(users).where(eq(users.username, username)).limit(1);
  if (taken && taken.id !== user.id) return c.json({ error: "That name is already used." }, 409);
  await db
    .update(users)
    .set({
      username,
      ...(newPassword ? { passwordHash: await hashPassword(newPassword) } : {}),
    })
    .where(eq(users.id, user.id));
  return c.json({ username });
});

app.get("/manage/pages", async (c) => {
  const rows = await db.select().from(pages).orderBy(asc(pages.sort), asc(pages.title));
  return c.json(rows.map((row) => pageJson(row, true)));
});

app.put("/manage/pages/:id", async (c) => {
  const id = Number(c.req.param("id"));
  const body = await c.req.json<{ title?: string; kicker?: string; summary?: string; body?: string }>().catch(() => null);
  const title = body?.title?.trim() ?? "";
  const text = body?.body?.trim() ?? "";
  if (!Number.isInteger(id) || !title || !text) return c.json({ error: "A page needs a title and some words." }, 400);
  const [row] = await db
    .update(pages)
    .set({
      title,
      kicker: body?.kicker?.trim() ?? "",
      summary: body?.summary?.trim() ?? "",
      body: text,
      updatedAt: new Date(),
    })
    .where(eq(pages.id, id))
    .returning();
  if (!row) return c.json({ error: "That page is not here." }, 404);
  return c.json(pageJson(row, true));
});

app.get("/manage/posts", async (c) => {
  const rows = await db.select().from(posts).orderBy(desc(posts.publishedOn), asc(posts.sort));
  return c.json(rows.map((row) => postJson(row, true)));
});

async function uniqueSlug(base: string) {
  let slug = base;
  let n = 2;
  while (true) {
    const [found] = await db.select({ id: posts.id }).from(posts).where(eq(posts.slug, slug)).limit(1);
    if (!found) return slug;
    slug = `${base}-${n}`;
    n += 1;
  }
}

app.post("/manage/posts", async (c) => {
  const body = await c.req.json<{ title?: string; excerpt?: string; body?: string; date?: string }>().catch(() => null);
  const title = body?.title?.trim() ?? "";
  const text = body?.body?.trim() ?? "";
  const date = body?.date?.trim() ?? "";
  if (!title || !text || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return c.json({ error: "A post needs a title, a date, and some words." }, 400);
  }
  const slug = await uniqueSlug(slugify(title));
  const [row] = await db
    .insert(posts)
    .values({ slug, title, excerpt: body?.excerpt?.trim() ?? "", body: text, publishedOn: date })
    .returning();
  if (!row) return c.json({ error: "The post was not saved." }, 500);
  return c.json(postJson(row, true), 201);
});

app.put("/manage/posts/:id", async (c) => {
  const id = Number(c.req.param("id"));
  const body = await c.req.json<{ title?: string; excerpt?: string; body?: string; date?: string }>().catch(() => null);
  const title = body?.title?.trim() ?? "";
  const text = body?.body?.trim() ?? "";
  const date = body?.date?.trim() ?? "";
  if (!Number.isInteger(id) || !title || !text || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return c.json({ error: "A post needs a title, a date, and some words." }, 400);
  }
  const [row] = await db
    .update(posts)
    .set({ title, excerpt: body?.excerpt?.trim() ?? "", body: text, publishedOn: date, updatedAt: new Date() })
    .where(eq(posts.id, id))
    .returning();
  if (!row) return c.json({ error: "That post is not here." }, 404);
  return c.json(postJson(row, true));
});

app.delete("/manage/posts/:id", async (c) => {
  const id = Number(c.req.param("id"));
  if (!Number.isInteger(id)) return c.json({ error: "That post is not here." }, 400);
  const [row] = await db.delete(posts).where(eq(posts.id, id)).returning({ id: posts.id });
  if (!row) return c.json({ error: "That post is not here." }, 404);
  return c.json({ ok: true });
});

const routes = new Hono();
routes.route("/", app);
routes.route("/api", app);

const port = Number(process.env.PORT ?? 3001);
serve({ fetch: routes.fetch, hostname: "0.0.0.0", port }, () => {
  console.log(`API listening on port ${port}`);
});
