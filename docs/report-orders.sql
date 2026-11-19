create table if not exists public.report_orders (
  id uuid primary key,
  created_at timestamptz not null default now(),
  email text not null,
  answers jsonb not null,
  amount numeric(10,2) not null check (amount > 0),
  currency text not null,
  store_id text not null,
  mode text not null check (mode in ('test', 'prod')),
  provider_order_id text unique,
  state text not null default 'pending' check (state in ('pending', 'paid', 'ready')),
  report jsonb,
  lease_until timestamptz,
  delivered_at timestamptz,
  check ((state = 'ready') = (report is not null)),
  check ((state = 'pending') = (provider_order_id is null))
);

create index if not exists report_orders_delivery_idx
  on public.report_orders (created_at)
  where state in ('paid', 'ready') and delivered_at is null;

alter table public.report_orders enable row level security;
revoke all on public.report_orders from public, anon, authenticated;
grant select, insert, update on public.report_orders to service_role;
