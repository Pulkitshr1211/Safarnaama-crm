-- Run this in your Supabase SQL Editor (once)
-- https://app.supabase.com → your project → SQL Editor → New query → paste & Run

-- 1. Website config (theme etc.)
CREATE TABLE IF NOT EXISTS website_config (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Website packages (uploaded from CRM, shown on website)
CREATE TABLE IF NOT EXISTS website_packages (
  id          TEXT PRIMARY KEY,
  title       TEXT,
  dest        TEXT,
  price       NUMERIC,
  nights      INT,
  cat         TEXT,
  badge       TEXT,
  img         TEXT,
  description TEXT,
  curr        TEXT DEFAULT 'INR',
  highlights  JSONB DEFAULT '[]',
  days        JSONB DEFAULT '[]',
  hotels      JSONB DEFAULT '[]',
  inclusions  JSONB DEFAULT '[]',
  exclusions  JSONB DEFAULT '[]',
  active      BOOLEAN DEFAULT true,
  featured    BOOLEAN DEFAULT false,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

-- 3. Portal customers (customer-facing login accounts)
CREATE TABLE IF NOT EXISTS portal_customers (
  id                   TEXT PRIMARY KEY,
  name                 TEXT,
  email                TEXT UNIQUE,
  phone                TEXT,
  password_hash        TEXT,
  lead_id              TEXT,
  active               BOOLEAN DEFAULT true,
  must_reset_password  BOOLEAN DEFAULT false,
  created_at           TIMESTAMPTZ DEFAULT now()
);

-- 4. Portal support tickets
CREATE TABLE IF NOT EXISTS portal_tickets (
  id            TEXT PRIMARY KEY,
  customer_id   TEXT,
  customer_name TEXT,
  lead_id       TEXT,
  subject       TEXT,
  description   TEXT,
  priority      TEXT DEFAULT 'medium',
  status        TEXT DEFAULT 'open',
  created_at    TIMESTAMPTZ DEFAULT now(),
  closed_at     TIMESTAMPTZ,
  updated_at    TIMESTAMPTZ
);

-- 5. Ticket comments (visible to both customer and CRM agent)
CREATE TABLE IF NOT EXISTS portal_ticket_comments (
  id          TEXT PRIMARY KEY,
  ticket_id   TEXT NOT NULL,
  author_name TEXT,
  author_type TEXT DEFAULT 'customer',  -- 'customer' | 'agent'
  message     TEXT,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- If portal_customers already existed, add the new column (safe to run):
ALTER TABLE portal_customers ADD COLUMN IF NOT EXISTS must_reset_password BOOLEAN DEFAULT false;
-- If portal_tickets already existed, add assigned_to column:
ALTER TABLE portal_tickets ADD COLUMN IF NOT EXISTS assigned_to TEXT;

-- 6. Portal trips (CRM-managed trip tracking, activated per customer)
CREATE TABLE IF NOT EXISTS portal_trips (
  id          TEXT PRIMARY KEY,
  customer_id TEXT,
  lead_id     TEXT,
  title       TEXT,
  destination TEXT,
  start_date  TEXT,
  end_date    TEXT,
  is_active   BOOLEAN DEFAULT false,
  days        JSONB DEFAULT '[]',
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

-- 7. Trip updates/messages posted by CRM agents
CREATE TABLE IF NOT EXISTS portal_trip_updates (
  id          TEXT PRIMARY KEY,
  trip_id     TEXT NOT NULL,
  message     TEXT,
  update_type TEXT DEFAULT 'info',
  author_name TEXT,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- 8. Ensure lead_id and extra CRM columns exist on invoices and vouchers
-- These tables were created separately; run this once to add all missing columns.
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS lead_id        TEXT;
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS due_date       TEXT;
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS payments       JSONB   DEFAULT '[]';
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS paid_amount    NUMERIC DEFAULT 0;
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS client_address TEXT;
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS payment_terms  TEXT;
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS destination    TEXT;
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS travel_date    TEXT;
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS return_date    TEXT;

ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS lead_id          TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS hotel_name       TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS hotel_address    TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS hotel_city       TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS check_in         TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS check_out        TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS room_type        TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS meal_plan        TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS confirmation_no  TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS booking_ref      TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS airline          TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS flight_no        TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS pnr              TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS departure        TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS arrival          TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS travel_class     TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS baggage          TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS passengers       TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS flights          JSONB DEFAULT '[]';
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS vehicle_type     TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS pickup_location  TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS dropoff_location TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS pickup_date      TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS pickup_time      TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS driver_name      TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS driver_phone     TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS activity_name    TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS activity_date    TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS meeting_point    TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS guide_name       TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS package_name     TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS hotels           JSONB DEFAULT '[]';
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS transfers        JSONB DEFAULT '[]';
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS activities       JSONB DEFAULT '[]';
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS inclusions       JSONB DEFAULT '[]';
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS exclusions       JSONB DEFAULT '[]';
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS special_notes    TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS travel_date      TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS return_date      TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS pax              INT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS kids             INT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS duration         TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS emergency_contact TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS inclusions_exclusions TEXT;
-- Portal document sharing: mark lead_documents as visible to the customer portal
ALTER TABLE lead_documents ADD COLUMN IF NOT EXISTS portal_visible BOOLEAN DEFAULT false;
ALTER TABLE lead_documents ADD COLUMN IF NOT EXISTS portal_label   TEXT;

ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS voucher_type    TEXT    DEFAULT 'Hotel';
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS hotel_stays     JSONB   DEFAULT '[]';
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS adults          INT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS activity_time   TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS operator        TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS operator_contact TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS special_requests TEXT;

-- Disable RLS on all tables (backend uses service_role key — no RLS needed)
ALTER TABLE website_config             DISABLE ROW LEVEL SECURITY;
ALTER TABLE website_packages           DISABLE ROW LEVEL SECURITY;
ALTER TABLE portal_customers           DISABLE ROW LEVEL SECURITY;
ALTER TABLE portal_tickets             DISABLE ROW LEVEL SECURITY;
ALTER TABLE portal_ticket_comments     DISABLE ROW LEVEL SECURITY;
ALTER TABLE portal_trips               DISABLE ROW LEVEL SECURITY;
ALTER TABLE portal_trip_updates        DISABLE ROW LEVEL SECURITY;
