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

export default async function addCurrency({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const storeModuleService = container.resolve(Modules.STORE)

  logger.info("Checking and adding currencies...")

  try {
    const stores = await storeModuleService.listStores()
    
    if (!stores || stores.length === 0) {
      logger.error("No store found")
      return
    }

    const store = stores[0]
    logger.info(`Store ID: ${store.id}`)

    const currencies: CurrencyInput[] = [
      { currency_code: "eur", is_default: true },
      { currency_code: "usd" },
      { currency_code: "cup" },
    ]

    logger.info(`Setting currencies: ${JSON.stringify(currencies)}`)

    await updateStoresWorkflow(container).run({
      input: {
        selector: { id: store.id },
        update: {
          supported_currencies: currencies,
        },
      },
    })

    logger.info("Store currencies updated successfully!")

    const updatedStores = await storeModuleService.listStores()
    const updatedStore = updatedStores[0]
    logger.info(`Updated store currencies: ${JSON.stringify(updatedStore.supported_currencies, null, 2)}`)

  } catch (error) {
    logger.error(`Error: ${error}`)
    throw error
  }
}
