-- ============================================================
-- SAFARNAAMA CRM — LEAD DOCUMENTS TENANT ISOLATION
-- Run this ONCE in: Supabase Dashboard → SQL Editor → New Query → Run
-- ============================================================

-- ─── 1. ADD tenant_id TO lead_documents ──────────────────────────────────────
-- Nullable so legacy rows (uploaded before this migration) are allowed through
-- with a permissive OR check in the API query.
ALTER TABLE lead_documents ADD COLUMN IF NOT EXISTS tenant_id TEXT;

-- Backfill existing rows with the master tenant
UPDATE lead_documents SET tenant_id = 'safarnaama' WHERE tenant_id IS NULL;

-- Index for per-tenant document queries
CREATE INDEX IF NOT EXISTS idx_lead_docs_tenant ON lead_documents(tenant_id);

-- ─── 2. STORAGE PATH STRUCTURE ───────────────────────────────────────────────
-- New uploads use path: <tenant_id>/<lead_id>/<timestamp>_<filename>
-- Old uploads (before this migration) used: <lead_id>/<timestamp>_<filename>
-- Both paths still work — signed URLs are generated from the stored storage_path.
-- No data migration needed: old files remain accessible at their original paths.

-- ─── 3. STORAGE BUCKETS (reference — managed by backend, not SQL) ────────────
--
--  crm-media/          public  5 MB   images (cover, hotel, day, logo, activity)
--  │  <tenant_id>/                    each tenant's images isolated by prefix
--  │    covers/, hotels/, days/,
--  │    logos/, activities/, misc/
--  │
--  lead-docs/          private 20 MB  PDFs, contracts, passports, visas
--     <tenant_id>/                    tenant prefix added from this migration
--       <lead_id>/
--         <timestamp>_<filename>
--
-- Storage isolation is enforced in the backend:
--   • DELETE /api/media     — checks path starts with req.tenantId + "/"
--   • DELETE /api/leads/documents/:id — checks doc.tenant_id === req.tenantId
--   • GET    /api/leads/documents/:id/url — same tenant check before signed URL
