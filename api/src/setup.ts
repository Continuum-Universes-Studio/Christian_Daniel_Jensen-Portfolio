import "dotenv/config";
import { count } from "drizzle-orm";
import postgres from "postgres";
import { db, sql } from "./db.js";
import { hashPassword } from "./passwords.js";
import { pageSeed, postSeed } from "./seedData.js";
import { pages, posts, users } from "./schema.js";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is missing.");

const databaseName = new URL(databaseUrl).pathname.replace(/^\//, "");
const maintenanceUrl = new URL(databaseUrl);
maintenanceUrl.pathname = "/postgres";

const maintenance = postgres(maintenanceUrl.toString(), { max: 1 });
const existing = await maintenance<{ datname: string }[]>`
  select datname from pg_database where datname = ${databaseName}
`;
if (existing.length === 0) {
  await maintenance.unsafe(`create database ${databaseName}`);
}
await maintenance.end();

await sql.unsafe(`
  create table if not exists users (
    id serial primary key,
    username text not null unique,
    password_hash text not null,
    created_at timestamptz not null default now()
  )
`);
await sql.unsafe(`
  create table if not exists sessions (
    id serial primary key,
    user_id integer not null references users(id) on delete cascade,
    token_hash text not null unique,
    expires_at timestamptz not null
  )
`);
await sql.unsafe(`
  create table if not exists pages (
    id serial primary key,
    slug text not null unique,
    title text not null,
    kicker text not null default '',
    summary text not null default '',
    body text not null,
    sort integer not null default 0,
    updated_at timestamptz not null default now()
  )
`);
await sql.unsafe(`
  create table if not exists posts (
    id serial primary key,
    slug text not null unique,
    title text not null,
    excerpt text not null default '',
    body text not null,
    published_on date not null,
    sort integer not null default 0,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  )
`);

const username = process.env.ADMIN_USERNAME ?? "admin";
const password = process.env.ADMIN_PASSWORD;
if (!password) throw new Error("ADMIN_PASSWORD is missing.");

const [userCount] = await db.select({ value: count() }).from(users);
if (userCount?.value === 0) {
  await db.insert(users).values({ username, passwordHash: await hashPassword(password) });
}

const [pageCount] = await db.select({ value: count() }).from(pages);
if (pageCount?.value === 0) {
  await db.insert(pages).values(pageSeed);
}

const [postCount] = await db.select({ value: count() }).from(posts);
if (postCount?.value === 0) {
  await db.insert(posts).values(postSeed);
}

await sql.end();
console.log("Portfolio database is ready.");
