-- Planorah inquiries. Run once against your PostgreSQL database:
--   psql "$DATABASE_URL" -f web/server/schema.sql
-- Idempotent: safe to run again.

create table if not exists inquiries (
  id           uuid primary key,
  created_at   timestamptz not null default now(),
  name         text not null,
  business     text not null default '',
  email        text,
  phone        text,
  service      text not null,
  requirement  text not null,
  budget       text,
  timeline     text,
  page         text,
  assessment   text,
  attribution  jsonb,
  ip_hash      text not null,          -- salted SHA-256 of the IP, for rate limiting only
  user_agent   text,
  status       text not null default 'new',  -- new | contacted | qualified | closed | spam
  constraint inquiries_contact check (email is not null or phone is not null)
);

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);
create index if not exists inquiries_ip_recent_idx on inquiries (ip_hash, created_at desc);

-- Retention: inquiries older than 24 months can be removed with
--   delete from inquiries where created_at < now() - interval '24 months';
