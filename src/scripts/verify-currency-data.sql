-- Verificar estructura completa de la moneda CUP
SELECT * FROM currency WHERE code = 'cup';

-- Verificar todas las monedas
SELECT * FROM currency;

-- Verificar store_currency
SELECT * FROM store_currency;

-- Verificar si hay algún problema con las relaciones
SELECT 
    sc.id as store_currency_id,
    sc.currency_code,
    sc.store_id,
    c.code as currency_code,
    c.symbol,
    c.name,
    c.decimal_digits
FROM store_currency sc
LEFT JOIN currency c ON sc.currency_code = c.code
WHERE sc.store_id = 'store_01KM1E5F8MB5CD8KMN7N4KQXTM';
