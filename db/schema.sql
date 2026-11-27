-- Schéma Neon (Postgres). À exécuter une fois dans la console SQL Neon.
create extension if not exists pgcrypto;

create table if not exists prospects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  siren text unique,
  google_place_id text unique,
  nom text not null,
  metier text not null,
  code_postal text, ville text, departement text,
  telephone text, email text, email_source_url text,
  site_url text,
  classe_site text check (classe_site in ('A','B','C','D')),
  audit_score int,
  score int check (score between 1 and 5),
  angle text check (angle in ('A','B')),
  statut text not null default 'nouveau'
    check (statut in ('nouveau','oui','non','desinscrit','demo_prete','brouillon_cree','client'))
);

create table if not exists sites (
  id uuid primary key default gen_random_uuid(),
  prospect_id uuid references prospects(id) on delete set null,
  slug text not null unique,
  status text not null default 'draft' check (status in ('draft','demo','live','archived')),
  content jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists domains (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references sites(id) on delete cascade,
  hostname text not null unique,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references sites(id) on delete cascade,
  created_at timestamptz not null default now(),
  nom text, email text, telephone text, message text
);
create index if not exists leads_site_idx on leads(site_id);
