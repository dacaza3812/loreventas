import { ExecArgs } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  Modules,
} from "@medusajs/framework/utils"

export default async function verifyCurrencies({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const storeModuleService = container.resolve(Modules.STORE)

  logger.info("Verifying currency configuration...")

  try {
    const { data: currencies } = await query.graph({
      entity: "currency",
      fields: ["code", "symbol", "name", "decimal_digits"],
    })

    logger.info(`All currencies in database: ${JSON.stringify(currencies, null, 2)}`)

    const stores = await storeModuleService.listStores()
    
    if (!stores || stores.length === 0) {
      logger.error("No store found")
      return
    }

    const store = stores[0]
    logger.info(`Store ID: ${store.id}`)

    const supportedCurrencies = store.supported_currencies || []
    logger.info(`Supported currencies in store: ${JSON.stringify(supportedCurrencies, null, 2)}`)

    const cupCurrency = supportedCurrencies.find(
      (c: any) => c.currency_code === "cup"
    )

    if (cupCurrency) {
      logger.info("✓ CUP currency is enabled in the store")
      logger.info(`  - is_default: ${cupCurrency.is_default}`)
    } else {
      logger.warn("✗ CUP currency is NOT enabled in the store")
    }

    const defaultCurrency = supportedCurrencies.find(
      (c: any) => c.is_default === true
    )

    if (defaultCurrency) {
      logger.info(`✓ Default currency is set: ${defaultCurrency.currency_code}`)
    } else {
      logger.warn("✗ No default currency is set")
    }

  } catch (error) {
    logger.error(`Error verifying currencies: ${error}`)
    throw error
  }
}
