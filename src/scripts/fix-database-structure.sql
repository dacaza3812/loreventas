-- ============================================
-- Script to check and fix store table structure
-- ============================================

-- 1. Check the structure of the store table
SELECT column_name, data_type, column_default, is_nullable
FROM information_schema.columns
WHERE table_name = 'store'
ORDER BY ordinal_position;

-- 2. Check if supported_currencies column exists
SELECT column_name 
FROM information_schema.columns 
WHERE table_name = 'store' 
AND column_name = 'supported_currencies';

-- 3. Check current store data
SELECT id, name FROM store LIMIT 1;

-- 4. If supported_currencies doesn't exist, we need to add it
-- This SQL will fail if the column already exists, which is fine
DO $$
BEGIN
   IF NOT EXISTS (
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = 'store' 
      AND column_name = 'supported_currencies'
   ) THEN
      ALTER TABLE store ADD COLUMN supported_currencies jsonb DEFAULT '[]'::jsonb;
      RAISE NOTICE 'Column supported_currencies added to store table';
   ELSE
      RAISE NOTICE 'Column supported_currencies already exists';
   END IF;
END $$;

-- 5. Update the store with valid currencies
UPDATE store 
SET supported_currencies = '[
  {"currency_code": "eur", "is_default": true},
  {"currency_code": "usd", "is_default": false}
]'::jsonb,
updated_at = NOW()
WHERE id = (SELECT id FROM store LIMIT 1);

-- 6. Verify the update
SELECT id, name, supported_currencies FROM store LIMIT 1;
