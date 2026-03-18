import { ExecArgs } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  Modules,
} from "@medusajs/framework/utils"

export default async function debugStoreAndCurrencies({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const storeModuleService = container.resolve(Modules.STORE)

  logger.info("=== Debugging Store and Currencies ===")

  try {
    // Check stores with all relations
    const stores = await storeModuleService.listStores()
    logger.info(`Found ${stores.length} store(s)`)

    if (stores.length > 0) {
      const store = stores[0]
      logger.info(`Store: ${JSON.stringify({
        id: store.id,
        name: store.name,
        supported_currencies: store.supported_currencies,
      }, null, 2)}`)
    }

    // Check store currencies
    const { data: storeCurrencies } = await query.graph({
      entity: "store_currency",
      fields: ["*"],
    })
    logger.info(`Store currencies (via query): ${JSON.stringify(storeCurrencies, null, 2)}`)

    // Check currencies
    const { data: currencies } = await query.graph({
      entity: "currency",
      fields: ["code", "symbol", "name"],
      filters: { code: ["eur", "usd", "cup"] },
    })
    logger.info(`Currencies: ${JSON.stringify(currencies, null, 2)}`)

    // Check regions
    const { data: regions } = await query.graph({
      entity: "region",
      fields: ["id", "name", "currency_code"],
    })
    logger.info(`Regions: ${JSON.stringify(regions, null, 2)}`)

    // Try to get full store data that admin API would return
    const { data: fullStoreData } = await query.graph({
      entity: "store",
      fields: [
        "id",
        "name",
        "supported_currencies.*",
        "currencies.*",
      ],
    })
    logger.info(`Full store data: ${JSON.stringify(fullStoreData, null, 2)}`)

  } catch (error) {
    logger.error(`Error: ${error}`)
  }

  logger.info("=== End Debug ===")
}
