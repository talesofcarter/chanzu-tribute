create table if not exists condolences (
  id         int generated always as identity primary key,
  request_id uuid not null unique,               -- makes retries safe
  name       text not null check (char_length(name) between 1 and 60),
  message    text not null check (char_length(message) between 2 and 500),
  created_at timestamptz not null default now(),
  hidden     boolean not null default false      -- moderation
);
create index if not exists condolences_visible on condolences (id desc) where not hidden;

create table if not exists rate_limits (
  key    text not null,
  bucket timestamptz not null,
  hits   int not null default 1,
  primary key (key, bucket)
);
