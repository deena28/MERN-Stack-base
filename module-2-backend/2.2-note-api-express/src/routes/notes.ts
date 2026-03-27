import { Router, Request, Response } from "express";
import { Note, CreateNoteDto, UpdateNoteDto } from "../types";
import crypto from "crypto";

const router = Router();

// In-memory storage (will be replaced with MongoDB in 2.3)
const notes: Note[] = [];

// GET /api/notes — List all notes
router.get("/", (_req: Request, res: Response) => {
  res.json(notes);
});

// GET /api/notes/:id — Get a single note
router.get("/:id", (req: Request, res: Response) => {
  const note = notes.find((n) => n.id === req.params.id);
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(note);
});

// POST /api/notes — Create a new note
router.post("/", (req: Request, res: Response) => {
  const { title, content } = req.body as CreateNoteDto;

  if (!title || !content) {
    res.status(400).json({ error: "Title and content are required" });
    return;
  }

  const note: Note = {
    id: crypto.randomUUID(),
    title,
    content,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  notes.push(note);
  res.status(201).json(note);
});

// PUT /api/notes/:id — Update a note
router.put("/:id", (req: Request, res: Response) => {
  const index = notes.findIndex((n) => n.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ error: "Note not found" });
    return;
  }

  const { title, content } = req.body as UpdateNoteDto;
  if (title) notes[index].title = title;
  if (content) notes[index].content = content;
  notes[index].updatedAt = new Date();

  res.json(notes[index]);
});

// DELETE /api/notes/:id — Delete a note
router.delete("/:id", (req: Request, res: Response) => {
  const index = notes.findIndex((n) => n.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ error: "Note not found" });
    return;
  }

  const deleted = notes.splice(index, 1);
  res.json(deleted[0]);
});

export default router;
