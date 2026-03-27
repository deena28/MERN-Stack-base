// =====================================================
// DEBUGGING EXERCISE — This file contains INTENTIONAL BUGS
// Use the VS Code debugger to find and fix all issues.
//
// BUGS TO FIND:
// 1. Off-by-one error in pagination
// 2. Async race condition in data processing
// 3. Memory leak in event listener
// 4. Incorrect sorting logic
// 5. Type coercion bug in comparison
// 6. Missing error handling in async route
// =====================================================

import express, { Request, Response } from "express";
import { EventEmitter } from "events";

const app = express();
app.use(express.json());

// ===== In-memory data store =====
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
}

const products: Product[] = [];
for (let i = 1; i <= 100; i++) {
  products.push({
    id: i,
    name: `Product ${i}`,
    price: Math.round(Math.random() * 10000) / 100,
    category: ["Electronics", "Books", "Clothing", "Food"][i % 4],
    stock: Math.floor(Math.random() * 100),
  });
}

// ===== BUG 1: Off-by-one error in pagination =====
// The pagination skips the first item on every page after page 1
app.get("/api/products", (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  // BUG: start index is wrong — should be (page - 1) * limit
  const start = page * limit; // <-- FIX THIS
  const end = start + limit;

  const paginatedProducts = products.slice(start, end);

  res.json({
    page,
    limit,
    total: products.length,
    data: paginatedProducts,
  });
});

// ===== BUG 2: Async race condition =====
// processOrders doesn't properly await all promises
app.post("/api/orders/process", async (_req: Request, res: Response) => {
  const orderIds = [1, 2, 3, 4, 5];
  const results: string[] = [];

  // BUG: forEach doesn't await — should use Promise.all with map
  orderIds.forEach(async (id) => {
    const result = await processOrder(id);
    results.push(result);
  });

  // This sends before all orders are processed
  res.json({ message: "Orders processed", results });
});

async function processOrder(id: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`Order ${id} completed`), Math.random() * 100);
  });
}

// ===== BUG 3: Memory leak — event listeners pile up =====
const emitter = new EventEmitter();

app.get("/api/notifications", (req: Request, res: Response) => {
  // BUG: adds a new listener on every request, never removes it
  emitter.on("notification", (data: string) => {
    console.log(`Notification for request: ${data}`);
  });

  emitter.emit("notification", `Request at ${new Date().toISOString()}`);
  res.json({ message: "Notification sent", listenerCount: emitter.listenerCount("notification") });
});

// ===== BUG 4: Incorrect sorting logic =====
app.get("/api/products/sorted", (req: Request, res: Response) => {
  const sortBy = (req.query.sortBy as string) || "price";
  const order = (req.query.order as string) || "asc";

  const sorted = [...products].sort((a, b) => {
    const aVal = a[sortBy as keyof Product];
    const bVal = b[sortBy as keyof Product];

    // BUG: This comparison doesn't work correctly for strings
    // and the order direction is inverted
    if (order === "asc") {
      return (bVal as number) - (aVal as number); // <-- ascending is wrong
    }
    return (aVal as number) - (bVal as number); // <-- descending is wrong
  });

  res.json(sorted.slice(0, 20));
});

// ===== BUG 5: Type coercion bug =====
app.get("/api/products/search", (req: Request, res: Response) => {
  const maxPrice = req.query.maxPrice; // This is a string from query params!

  // BUG: string comparison instead of number comparison
  // "9.99" > "100.00" is true in string comparison
  const filtered = products.filter((p) => p.price <= (maxPrice as unknown as number));

  res.json({
    maxPrice,
    count: filtered.length,
    data: filtered,
  });
});

// ===== BUG 6: Missing error handling =====
app.get("/api/products/:id", async (req: Request, res: Response) => {
  // BUG: no try-catch, and no check for non-numeric id
  const id = parseInt(req.params.id);
  const product = products.find((p) => p.id === id);

  // BUG: doesn't handle product not found
  res.json(product);
});

// ===== Start Server =====
const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Debugging exercise server running at http://localhost:${PORT}`);
  console.log("\nEndpoints to debug:");
  console.log("  GET  /api/products?page=1&limit=10");
  console.log("  POST /api/orders/process");
  console.log("  GET  /api/notifications");
  console.log("  GET  /api/products/sorted?sortBy=price&order=asc");
  console.log("  GET  /api/products/search?maxPrice=50");
  console.log("  GET  /api/products/:id");
});

export default app;
