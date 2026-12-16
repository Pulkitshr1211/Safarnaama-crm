-- Migration 003: Add missing columns to leads table
-- Run this in Supabase SQL Editor if you get "column not found" errors on leads

ALTER TABLE leads ADD COLUMN IF NOT EXISTS budget_currency TEXT DEFAULT 'INR';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS kids_ages       TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS tour_type       TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS city            TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS source          TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS assigned_to     TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS follow_up_date  DATE;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS follow_up_note  TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS end_date        DATE;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS budget          TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS pax             INTEGER DEFAULT 1;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS kids            INTEGER DEFAULT 0;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS notes           TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS status          TEXT DEFAULT 'New';

-- Refresh schema cache so PostgREST picks up the new columns immediately
NOTIFY pgrst, 'reload schema';
