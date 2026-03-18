-- Verificar los IDs actuales
SELECT * FROM store_currency;

-- Actualizar supported_currencies con los IDs CORRECTOS de store_currency
UPDATE store 
SET supported_currencies = '[
  {"id": "stocur_01KM1G9WQQVNKK6E7S4B8GZC6M", "is_default": true, "currency_code": "eur"},
  {"id": "stocur_01KM1G9WQQXPE21Y84AKQPAHC", "is_default": false, "currency_code": "usd"},
  {"id": "stocur_eb0e687e17b9483eb0eaf18cf729e28b", "is_default": false, "currency_code": "cup"}
]'::jsonb,
updated_at = NOW()
WHERE id = 'store_01KM1E5F8MB5CD8KMN7N4KQXTM';

-- Verificar el resultado
SELECT id, name, supported_currencies FROM store;
