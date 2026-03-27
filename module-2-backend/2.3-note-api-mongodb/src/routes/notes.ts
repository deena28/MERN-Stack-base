import { Router, Request, Response } from "express";
import { Note } from "../models/Note";

const router = Router();

// GET /api/notes — List all notes
router.get("/", async (_req: Request, res: Response) => {
  const notes = await Note.find().sort({ createdAt: -1 });
  res.json(notes);
});

// GET /api/notes/:id — Get a single note
router.get("/:id", async (req: Request, res: Response) => {
  const note = await Note.findById(req.params.id);
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(note);
});

// POST /api/notes — Create a new note
router.post("/", async (req: Request, res: Response) => {
  const { title, content } = req.body;

  if (!title || !content) {
    res.status(400).json({ error: "Title and content are required" });
    return;
  }

  const note = await Note.create({ title, content });
  res.status(201).json(note);
});

// PUT /api/notes/:id — Update a note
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
  res.json(note);
});

// DELETE /api/notes/:id — Delete a note
router.delete("/:id", async (req: Request, res: Response) => {
  const note = await Note.findByIdAndDelete(req.params.id);
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(note);
});

export default router;
