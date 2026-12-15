CREATE TABLE report_orders (
  id TEXT PRIMARY KEY NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  email TEXT NOT NULL,
  answers TEXT NOT NULL CHECK (json_valid(answers)),
  amount_cents INTEGER NOT NULL CHECK (amount_cents > 0),
  currency TEXT NOT NULL,
  store_id TEXT NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('test', 'prod')),
  provider_order_id TEXT UNIQUE,
  state TEXT NOT NULL DEFAULT 'pending' CHECK (state IN ('pending', 'paid', 'ready')),
  report TEXT CHECK (report IS NULL OR json_valid(report)),
  lease_until TEXT,
  delivered_at TEXT,
  CHECK ((state = 'ready') = (report IS NOT NULL)),
  CHECK ((state = 'pending') = (provider_order_id IS NULL))
) STRICT;

CREATE INDEX report_orders_delivery_idx
  ON report_orders (created_at)
  WHERE state IN ('paid', 'ready') AND delivered_at IS NULL;
