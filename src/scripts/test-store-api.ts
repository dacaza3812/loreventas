import { ExecArgs } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
} from "@medusajs/framework/utils"

export default async function testStoreAPI({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  logger.info("=== Testing Store API Response ===")

  try {
    const { data: store } = await query.graph({
      entity: "store",
      fields: [
        "id",
        "name",
        "supported_currencies.*",
      ],
    })

    logger.info(`Store data from API: ${JSON.stringify(store, null, 2)}`)

    // Test what the admin API expects
    const { data: storeCurrencies } = await query.graph({
      entity: "store_currency",
      fields: [
        "id",
        "currency_code",
        "is_default",
        "currency.*",
      ],
      filters: {
        store_id: "store_01KM1E5F8MB5CD8KMN7N4KQXTM",
      },
    })

    logger.info(`Store currencies with relations: ${JSON.stringify(storeCurrencies, null, 2)}`)

  } catch (error) {
    logger.error(`Error: ${error}`)
  }

  logger.info("=== End Test ===")
}
