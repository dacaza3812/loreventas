import { ExecArgs } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  Modules,
} from "@medusajs/framework/utils"

export default async function checkStoreCurrencies({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const storeModuleService = container.resolve(Modules.STORE)

  logger.info("Checking store currencies directly from module service...")

  try {
    const stores = await storeModuleService.listStores()

    if (!stores || stores.length === 0) {
      logger.error("No store found")
      return
    }

    const store = stores[0]
    logger.info(`Store ID: ${store.id}`)
    logger.info(`Store name: ${store.name}`)
    logger.info(`Supported currencies (raw): ${JSON.stringify(store.supported_currencies, null, 2)}`)
    logger.info(`Currencies relation: ${JSON.stringify((store as any).currencies, null, 2)}`)

    logger.info("\n--- Summary ---")
    if (store.supported_currencies && store.supported_currencies.length > 0) {
      logger.info(`Total currencies: ${store.supported_currencies.length}`)
      store.supported_currencies.forEach((c: any, i: number) => {
        logger.info(`  ${i + 1}. ${c.currency_code} (default: ${c.is_default})`)
      })
    } else {
      logger.warn("No supported currencies found!")
    }

  } catch (error) {
    logger.error(`Error: ${error}`)
    throw error
  }
}
