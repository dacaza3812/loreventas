# AGENTS.md - Development Guidelines for LoRentas

## Project Overview

This is a **Medusa v2** e-commerce project (v2.13.1). Medusa is an open-source headless commerce platform with modules for stores, orders, products, payments, and more.

- **Package Manager**: pnpm (v10.6.1)
- **Node Version**: >= 20
- **TypeScript**: v5.6.2

---

## Build, Lint, and Test Commands

### Development
```bash
pnpm dev          # Start development server with hot reload
pnpm start        # Start production server
pnpm build        # Build the project
```

### Testing
```bash
# Run all unit tests
pnpm test:unit

# Run all integration tests (HTTP)
pnpm test:integration:http

# Run all integration tests (modules)
pnpm test:integration:modules

# Run a single test file
TEST_TYPE=unit NODE_OPTIONS=--experimental-vm-modules jest --runInBand --forceExit path/to/test.spec.ts

# Run a specific test by name
TEST_TYPE=unit NODE_OPTIONS=--experimental-vm-modules jest --runInBand --forceExit -t "test name pattern"
```

### Database
```bash
pnpm seed          # Run seed script to populate demo data
```

---

## Code Style Guidelines

### General Principles
- Use TypeScript with **strictNullChecks** enabled (tsconfig.json)
- Use ES2021 target with Node16 module system
- Prefer async/await over Promises
- Use Medusa's built-in workflows and core-flows for business logic

### Imports
```typescript
// Order imports by: external, internal/Medusa, relative
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils"
import { createWorkflow, transform, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { createProductsWorkflow } from "@medusajs/medusa/core-flows"
import { myModuleService } from "../modules/my-module/services"
```

### Naming Conventions
- **Files**: kebab-case (e.g., `my-custom-route.ts`)
- **Functions**: camelCase (e.g., `getProducts`)
- **Classes**: PascalCase (e.g., `MyModuleService`)
- **Workflows**: kebab-case with descriptive names (e.g., `update-store-currencies`)
- **API Routes**: Use folder-based routing (`src/api/[admin|store]/[path]/route.ts`)

### TypeScript Guidelines
```typescript
// Prefer interfaces for object shapes
interface ProductInput {
  title: string
  status: ProductStatus
}

// Use proper typing for workflow inputs
const myWorkflow = createWorkflow("my-workflow", (input: { productId: string }) => {
  // ...
})

// Enable strict null checks - check for null/undefined explicitly
const product = await productService.retrieve(id)
if (!product) {
  throw new Error("Product not found")
}
```

### Error Handling
- Use Medusa's error handling patterns
- Throw descriptive errors with context
- Use try/catch for async operations in workflows

### Formatting
- Use 2-space indentation
- Use semicolons
- Use single quotes for strings
- Max line length: 100 characters (soft limit)

---

## Project Structure

```
src/
├── api/                  # API routes
│   ├── admin/           # Admin API (protected)
│   │   └── custom/      # Custom admin routes
│   └── store/           # Storefront API (public)
│       └── custom/      # Custom store routes
├── modules/             # Custom modules (add here)
├── workflows/           # Custom workflows
├── subscribers/         # Event subscribers
├── jobs/                # Scheduled jobs
├── links/               # Module links
├── scripts/             # Seed and utility scripts
└── admin/               # Admin dashboard customizations
    └── i18n/            # Internationalization
```

### Creating Custom API Routes
```typescript
// src/api/store/custom/route.ts
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  res.json({ message: "Hello" })
}
```

### Creating Custom Modules
Create in `src/modules/[module-name]/` with:
- `service.ts` - Main service logic
- `models/` - Data models
- `__tests__/` - Unit tests (name as `*.unit.spec.ts`)

---

## Testing Guidelines

### Test File Locations
- **Unit tests**: `src/**/__tests__/**/*.unit.spec.ts`
- **Module integration tests**: `src/modules/*/__tests__/**/*.spec.ts`
- **HTTP integration tests**: `integration-tests/http/*.spec.ts`

### Test Configuration
- Uses Jest with SWC transformation
- Environment: Node
- Timeout: 60 seconds for integration tests

### Writing Tests
```typescript
// Unit test example
describe("MyService", () => {
  it("should calculate correctly", () => {
    expect(myService.calculate(2, 3)).toBe(5)
  })
})
```

---

## Key Dependencies

- `@medusajs/framework` - Core framework
- `@medusajs/medusa` - Core commerce flows
- `@medusajs/admin-sdk` - Admin dashboard
- `@medusajs/test-utils` - Testing utilities
- `vite` - Build tool for admin
- `swc` - Fast TypeScript transpilation

---

## Useful Patterns

### Using Container in Scripts
```typescript
export default async function seedDemoData({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
}
```

### Workflow Pattern
```typescript
const myWorkflow = createWorkflow("my-workflow", (input) => {
  const result = transform({ input }, (data) => {
    return { /* transformed data */ }
  })
  return new WorkflowResponse(result)
})
```

### GraphQL-style Queries
```typescript
const { data } = await query.graph({
  entity: "product",
  fields: ["id", "title"],
  filters: { status: ProductStatus.PUBLISHED },
})
```

---

## Additional Resources

- [Medusa Documentation](https://docs.medusajs.com)
- [Medusa Discord](https://discord.gg/medusajs)
- [Medusa GitHub](https://github.com/medusajs/medusa)