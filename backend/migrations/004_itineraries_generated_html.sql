-- Migration 004: Add generated_html column to itineraries
-- Stores the HTML output from Quick Build mode so it can be re-opened later

ALTER TABLE itineraries ADD COLUMN IF NOT EXISTS generated_html TEXT;

NOTIFY pgrst, 'reload schema';
