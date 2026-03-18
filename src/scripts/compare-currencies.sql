-- Comparar estructura de todas las monedas del store
SELECT 
    sc.id,
    sc.currency_code,
    sc.is_default,
    c.code,
    c.symbol,
    c.symbol_native,
    c.name,
    c.decimal_digits,
    c.rounding,
    c.raw_rounding,
    c.created_at,
    c.updated_at
FROM store_currency sc
JOIN currency c ON sc.currency_code = c.code
WHERE sc.store_id = 'store_01KM1E5F8MB5CD8KMN7N4KQXTM'
ORDER BY sc.currency_code;

-- Verificar específicamente la estructura de EUR para compararla
SELECT * FROM currency WHERE code = 'eur';
SELECT * FROM currency WHERE code = 'cup';
SELECT * FROM currency WHERE code = 'usd';
