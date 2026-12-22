create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text not null,
  zip text not null,
  city text not null,
  trade text not null,
  details text not null,
  urgency text not null,
  tcpa_consent boolean not null,
  status text not null default 'new',
  contractor_id uuid,
  routed_at timestamptz,
  ip_hash text,
  source_path text,
  routing_note text
);

create table if not exists contractors (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  business_name text not null,
  contact_name text not null,
  email text not null,
  phone text,
  webhook_url text,
  notify_email text,
  stripe_customer_id text,
  stripe_subscription_id text,
  active boolean not null default false
);

create table if not exists contractor_slots (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  contractor_id uuid not null references contractors(id),
  trade text not null,
  coverage text not null,
  city text,
  parish text,
  monthly_cents integer not null,
  active boolean not null default false,
  stripe_subscription_id text,
  unique (stripe_subscription_id)
);

create table if not exists contractor_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  business_name text not null,
  contact_name text not null,
  email text not null,
  phone text,
  trade text not null,
  coverage text not null,
  city text,
  parish text,
  monthly_cents integer not null,
  status text not null default 'pending',
  notes text
);

create table if not exists rate_limits (
  bucket text not null,
  window_start timestamptz not null,
  count integer not null default 0,
  primary key (bucket, window_start)
);

create table if not exists lead_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  lead_id uuid not null references leads(id),
  kind text not null,
  detail text
);

create index if not exists leads_status_idx on leads (status);
create index if not exists leads_trade_city_idx on leads (trade, city);
create index if not exists contractor_slots_lookup_idx on contractor_slots (trade, coverage, city, parish, active);
