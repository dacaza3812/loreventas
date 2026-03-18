import { ExecArgs } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  Modules,
} from "@medusajs/framework/utils"
import {
  updateStoresWorkflow,
} from "@medusajs/medusa/core-flows"

interface CurrencyInput {
  currency_code: string
  is_default?: boolean
}

export default async function addCupCurrency({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const storeModuleService = container.resolve(Modules.STORE)

  logger.info("Starting CUP currency setup...")

  try {
    const { data: currencies } = await query.graph({
      entity: "currency",
      fields: ["code", "symbol", "name"],
      filters: { code: "cup" },
    })

    if (!currencies || currencies.length === 0) {
      logger.error("CUP currency not found in database. Please add it first.")
      logger.info("You can add it with the following SQL:")
      logger.info(`
INSERT INTO "currency" (
    code, 
    symbol, 
    symbol_native, 
    name, 
    decimal_digits, 
    created_at, 
    updated_at
) 
VALUES (
    'cup', 
    '$', 
    '$', 
    'Cuban Peso', 
    2, 
    NOW(), 
    NOW()
);`)
      return
    }

    logger.info(`Found currency: ${JSON.stringify(currencies[0])}`)

    const stores = await storeModuleService.listStores()
    
    if (!stores || stores.length === 0) {
      logger.error("No store found")
      return
    }

    const store = stores[0]
    logger.info(`Store ID: ${store.id}`)

    const currentCurrencies: CurrencyInput[] = store.supported_currencies || []
    logger.info(`Current supported currencies: ${JSON.stringify(currentCurrencies)}`)

    const cupCurrency = currentCurrencies.find(
      (c) => c.currency_code === "cup"
    )

    if (cupCurrency) {
      logger.info("CUP currency is already in the supported currencies list")
    } else {
      let updatedCurrencies: CurrencyInput[] = [...currentCurrencies]

      const hasDefaultCurrency = updatedCurrencies.some((c) => c.is_default === true)
      
      if (!hasDefaultCurrency) {
        logger.info("No default currency found. Adding EUR as default.")
        updatedCurrencies.push({
          currency_code: "eur",
          is_default: true,
        })
      }

      updatedCurrencies.push({
        currency_code: "cup",
        is_default: false,
      })

      logger.info(`Updating store with new currencies: ${JSON.stringify(updatedCurrencies)}`)

      await updateStoresWorkflow(container).run({
        input: {
          selector: { id: store.id },
          update: {
            supported_currencies: updatedCurrencies,
          },
        },
      })

      logger.info(`Store updated successfully!`)
    }

    logger.info("CUP currency has been successfully added to the store!")

  } catch (error) {
    logger.error(`Error adding CUP currency: ${error}`)
    throw error
  }
}
