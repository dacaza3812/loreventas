import { ExecArgs } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  Modules,
} from "@medusajs/framework/utils"

export default async function investigateStore({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  logger.info("Investigating Medusa v2 currency structure...")

  try {
    const { data: stores } = await query.graph({
      entity: "store",
      fields: ["id", "name"],
    })

    logger.info(`Found ${stores?.length || 0} store(s)`)
    
    if (stores && stores.length > 0) {
      logger.info(`Store: ${JSON.stringify(stores[0], null, 2)}`)
    }

    const { data: currencies } = await query.graph({
      entity: "currency",
      fields: ["code", "symbol", "name"],
    })

    logger.info(`Found ${currencies?.length || 0} currencies`)
    
    const { data: cupCurrency } = await query.graph({
      entity: "currency",
      fields: ["code", "symbol", "name"],
      filters: { code: "cup" },
    })

    if (cupCurrency && cupCurrency.length > 0) {
      logger.info(`CUP currency: ${JSON.stringify(cupCurrency[0])}`)
    } else {
      logger.warn("CUP currency NOT found!")
    }

  } catch (error) {
    logger.error(`Error: ${error}`)
  }
}
