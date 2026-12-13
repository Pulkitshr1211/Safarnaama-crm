-- ============================================================
-- SAFARNAAMA CRM — MULTI-TENANT MIGRATION
-- Run this ONCE in: Supabase Dashboard → SQL Editor → New Query → Run
-- ============================================================

-- ─── 1. TENANTS TABLE ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tenants (
  id            TEXT PRIMARY KEY,                 -- e.g. 'safarnaama', 'voyager-travels'
  name          TEXT NOT NULL,                    -- display name
  subdomain     TEXT UNIQUE NOT NULL,             -- e.g. 'crm' → crm.safarnaamacrm.com
  custom_domain TEXT,                             -- e.g. 'crm.voyagertravels.com'
  status        TEXT DEFAULT 'active',            -- active | suspended | trial
  plan          TEXT DEFAULT 'starter',           -- starter | pro | enterprise
  branding      JSONB DEFAULT '{}',               -- { primaryColor, logo, tagline, companyName }
  settings      JSONB DEFAULT '{}',               -- tenant-specific settings
  admin_email   TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 2. SEED MASTER TENANT ────────────────────────────────────────────────────
INSERT INTO tenants (id, name, subdomain, status, plan, admin_email)
VALUES (
  'safarnaama',
  'Safarnaama Holidays',
  'crm',
  'active',
  'enterprise',
  'operations@safarnaamaholidays.com'
) ON CONFLICT (id) DO NOTHING;

-- ─── 3. ADD tenant_id TO ALL ENTITY TABLES ────────────────────────────────────
-- Default 'safarnaama' so ALL existing data stays assigned to the master tenant.

ALTER TABLE leads       ADD COLUMN IF NOT EXISTS tenant_id TEXT NOT NULL DEFAULT 'safarnaama';
ALTER TABLE vendors     ADD COLUMN IF NOT EXISTS tenant_id TEXT NOT NULL DEFAULT 'safarnaama';
ALTER TABLE quotes      ADD COLUMN IF NOT EXISTS tenant_id TEXT NOT NULL DEFAULT 'safarnaama';
ALTER TABLE invoices    ADD COLUMN IF NOT EXISTS tenant_id TEXT NOT NULL DEFAULT 'safarnaama';
ALTER TABLE vouchers    ADD COLUMN IF NOT EXISTS tenant_id TEXT NOT NULL DEFAULT 'safarnaama';
ALTER TABLE tasks       ADD COLUMN IF NOT EXISTS tenant_id TEXT NOT NULL DEFAULT 'safarnaama';
ALTER TABLE crm_users   ADD COLUMN IF NOT EXISTS tenant_id TEXT NOT NULL DEFAULT 'safarnaama';

-- ─── 4. PERFORMANCE INDEXES ───────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_leads_tenant     ON leads(tenant_id);
CREATE INDEX IF NOT EXISTS idx_vendors_tenant   ON vendors(tenant_id);
CREATE INDEX IF NOT EXISTS idx_quotes_tenant    ON quotes(tenant_id);
CREATE INDEX IF NOT EXISTS idx_invoices_tenant  ON invoices(tenant_id);
CREATE INDEX IF NOT EXISTS idx_vouchers_tenant  ON vouchers(tenant_id);
CREATE INDEX IF NOT EXISTS idx_tasks_tenant     ON tasks(tenant_id);
CREATE INDEX IF NOT EXISTS idx_users_tenant     ON crm_users(tenant_id);

-- ─── 5. OPTIONAL ROW LEVEL SECURITY ──────────────────────────────────────────
-- Uncomment once you switch from service_role to anon/JWT auth.
-- ALTER TABLE leads    ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE vendors  ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE quotes   ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE vouchers ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE tasks    ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE crm_users ENABLE ROW LEVEL SECURITY;

-- ─── 6. MEDIA STORAGE ─────────────────────────────────────────────────────────
-- The backend auto-creates the 'crm-media' bucket on startup.
-- No SQL needed — Supabase Storage is managed via the API.
