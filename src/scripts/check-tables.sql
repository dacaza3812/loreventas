-- Investigar estructura de monedas en Medusa v2

-- 1. Buscar tablas relacionadas con currency
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND (table_name LIKE '%curr%' OR table_name LIKE '%store%')
ORDER BY table_name;

-- 2. Ver todas las tablas en el esquema public
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;
