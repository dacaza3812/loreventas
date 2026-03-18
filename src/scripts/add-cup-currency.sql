-- Script to add CUP currency to the store
-- Run this SQL directly in your database

-- First, verify the currency exists
SELECT * FROM currency WHERE code = 'cup';

-- Then, update the store to include the CUP currency
-- Note: Make sure you have at least one default currency set

-- Option 1: If you want EUR as default
UPDATE store 
SET supported_currencies = '[
  {"currency_code": "eur", "is_default": true},
  {"currency_code": "cup", "is_default": false}
]'::jsonb
WHERE id = (SELECT id FROM store LIMIT 1);

-- Option 2: If you want USD as default
-- UPDATE store 
-- SET supported_currencies = '[
--   {"currency_code": "usd", "is_default": true},
--   {"currency_code": "cup", "is_default": false}
-- ]'::jsonb
-- WHERE id = (SELECT id FROM store LIMIT 1);

-- Verify the update
SELECT id, name, supported_currencies FROM store LIMIT 1;
