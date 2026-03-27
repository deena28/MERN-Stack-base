import express, { Request, Response, NextFunction } from "express";
import logger from "./logger";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// ===== Request logging middleware =====
app.use((req: Request, _res: Response, next: NextFunction) => {
  logger.info("Incoming request", {
    method: req.method,
    path: req.path,
    query: req.query,
    ip: req.ip,
    userAgent: req.get("user-agent"),
  });
  next();
});

// ===== Sample routes =====
app.get("/api/notes", (_req: Request, res: Response) => {
  logger.info("Fetching all notes");
  res.json({ notes: [] });
});

app.post("/api/notes", (req: Request, res: Response) => {
  const { title, content } = req.body;
  logger.info("Creating note", { title });

  if (!title) {
    logger.warn("Note creation failed: missing title");
    res.status(400).json({ error: "Title is required" });
    return;
  }

  logger.info("Note created successfully", { title });
  res.status(201).json({ title, content });
});

app.get("/api/error-test", (_req: Request, _res: Response) => {
  logger.error("Simulated error for testing", {
    errorCode: "TEST_ERROR",
    stack: new Error("Test error").stack,
  });
  throw new Error("Test error");
});

// ===== Error handler =====
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  logger.error("Unhandled error", {
    message: err.message,
    stack: err.stack,
  });
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  logger.info(`ELK logging server started on port ${PORT}`);
});
