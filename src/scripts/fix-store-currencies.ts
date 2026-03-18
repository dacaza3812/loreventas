import { ExecArgs } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  Modules,
} from "@medusajs/framework/utils"
import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import {
  updateStoresStep,
} from "@medusajs/medusa/core-flows"

const updateStoreCurrenciesWorkflow = createWorkflow(
  "update-store-currencies-fix",
  (input: {
    supported_currencies: { currency_code: string; is_default?: boolean }[];
    store_id: string;
  }) => {
    const normalizedInput = transform({ input }, (data) => {
      return {
        selector: { id: data.input.store_id },
        update: {
          supported_currencies: data.input.supported_currencies.map(
            (currency) => {
              return {
                currency_code: currency.currency_code,
                is_default: currency.is_default ?? false,
              };
            }
          ),
        },
      };
    });

    const stores = updateStoresStep(normalizedInput);

    return new WorkflowResponse(stores);
  }
);

export default async function fixStoreCurrencies({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const storeModuleService = container.resolve(Modules.STORE)

  logger.info("Fixing store currencies...")

  try {
    const [store] = await storeModuleService.listStores()

    if (!store) {
      logger.error("No store found!")
      return
    }

    logger.info(`Store ID: ${store.id}`)
    logger.info("Configuring currencies: EUR (default), USD, CUP")

    await updateStoreCurrenciesWorkflow(container).run({
      input: {
        store_id: store.id,
        supported_currencies: [
          {
            currency_code: "eur",
            is_default: true,
          },
          {
            currency_code: "usd",
            is_default: false,
          },
          {
            currency_code: "cup",
            is_default: false,
          },
        ],
      },
    })

    logger.info("Store currencies configured successfully!")

    const [updatedStore] = await storeModuleService.listStores()
    logger.info(`Verified currencies: ${JSON.stringify(updatedStore.supported_currencies, null, 2)}`)

  } catch (error) {
    logger.error(`Error: ${error}`)
    throw error
  }
}
