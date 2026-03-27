import { Router, Request, Response } from "express";
import { Note } from "../models/Note";
import { cacheMiddleware, invalidateCache } from "../middleware/cache";

const router = Router();

// GET /api/notes — cached for 30 seconds
router.get("/", cacheMiddleware(30), async (_req: Request, res: Response) => {
  const notes = await Note.find().sort({ createdAt: -1 });
  res.json(notes);
});

// GET /api/notes/:id — cached for 60 seconds
router.get("/:id", cacheMiddleware(60), async (req: Request, res: Response) => {
  const note = await Note.findById(req.params.id);
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(note);
});

// POST /api/notes — invalidate list cache
router.post("/", async (req: Request, res: Response) => {
  const { title, content } = req.body;
  if (!title || !content) {
    res.status(400).json({ error: "Title and content are required" });
    return;
  }
  const note = await Note.create({ title, content });
  await invalidateCache("cache:/api/notes*");
  res.status(201).json(note);
});

// PUT /api/notes/:id — invalidate caches
router.put("/:id", async (req: Request, res: Response) => {
  const { title, content } = req.body;
  const note = await Note.findByIdAndUpdate(
    req.params.id,
    { title, content },
    { new: true, runValidators: true }
  );
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  await invalidateCache("cache:/api/notes*");
  res.json(note);
});

// DELETE /api/notes/:id — invalidate caches
router.delete("/:id", async (req: Request, res: Response) => {
  const note = await Note.findByIdAndDelete(req.params.id);
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  await invalidateCache("cache:/api/notes*");
  res.json(note);
});

export default router;
