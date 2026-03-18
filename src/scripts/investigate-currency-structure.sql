-- Script to investigate Medusa v2 currency structure
-- Run this to understand how currencies are stored

-- 1. Check all tables that might be related to currencies or stores
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND (table_name LIKE '%curr%' OR table_name LIKE '%store%')
ORDER BY table_name;

-- 2. Check the structure of the store table
SELECT column_name, data_type, column_default, is_nullable
FROM information_schema.columns
WHERE table_name = 'store'
ORDER BY ordinal_position;

-- 3. Check if there's a store_currencies join table
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name = 'store_currencies';

-- 4. Check currencies table
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'currency'
ORDER BY ordinal_position;

-- 5. List all currencies
SELECT code, symbol, name FROM currency ORDER BY code;

-- 6. Check if store has any currency relations
SELECT * FROM store LIMIT 1;
