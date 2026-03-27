# Module 5: Debugging Exercise

## Objective

Use the VS Code debugger to find and fix **6 intentional bugs** in the provided Node.js/Express server.

## Setup

```bash
npm install
npm run dev
```

## How to Debug

1. Open VS Code and press `F5` (or Run > Start Debugging)
2. Select the "Debug with ts-node" configuration
3. Set breakpoints by clicking the gutter next to line numbers
4. Use the Debug panel to inspect variables, watch expressions, and step through code

## Bugs to Find

| # | Endpoint | Bug Type | Hint |
|---|----------|----------|------|
| 1 | `GET /api/products?page=2` | Off-by-one error | Page 1 shows correct data, but page 2 skips items |
| 2 | `POST /api/orders/process` | Async race condition | Results array is always empty in the response |
| 3 | `GET /api/notifications` | Memory leak | Watch the listener count grow with each request |
| 4 | `GET /api/products/sorted?sortBy=price&order=asc` | Inverted sort | Ascending returns descending results |
| 5 | `GET /api/products/search?maxPrice=50` | Type coercion | Filtering by maxPrice gives wrong results |
| 6 | `GET /api/products/999` | Missing error handling | No 404 for missing products, no validation |

## Debugging Tips

- **Breakpoints**: Click the red dot in the gutter to set a breakpoint
- **Conditional Breakpoints**: Right-click a breakpoint to add conditions
- **Watch Variables**: Add expressions to the Watch panel
- **Call Stack**: See the execution path that led to the current point
- **Debug Console**: Execute expressions in the current scope

## Deliverables

- Fix all 6 bugs in `src/server.ts`
- Write a brief explanation of each bug and your fix
- Demonstrate using at least 3 different debugger features (breakpoints, watch, step-over, etc.)
