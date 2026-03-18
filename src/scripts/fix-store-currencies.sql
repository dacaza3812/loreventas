-- ========================================
-- Script to fix store currencies in database
-- ========================================

-- 1. First, check if the store exists and see current state
SELECT id, name, supported_currencies FROM store LIMIT 1;

-- 2. Add currencies to the store (EUR as default, USD and CUP)
-- This will set up the currencies in the store

UPDATE store 
SET 
  supported_currencies = '[
    {"currency_code": "eur", "is_default": true},
    {"currency_code": "usd", "is_default": false},
    {"currency_code": "cup", "is_default": false}
  ]'::jsonb,
  updated_at = NOW()
WHERE id = (SELECT id FROM store LIMIT 1);

-- 3. Verify the update
SELECT id, name, supported_currencies FROM store LIMIT 1;

-- ========================================
-- Explanation:
-- ========================================
-- Medusa stores currencies as a JSONB array in the supported_currencies field.
-- Each currency object should have:
-- - currency_code: the 3-letter ISO code (e.g., "eur", "usd", "cup")
-- - is_default: boolean indicating if it's the default currency
-- 
-- At least one currency must have is_default: true
-- ========================================
