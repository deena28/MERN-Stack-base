import { Router, Response } from "express";
import { Note } from "../models/Note";
import { authMiddleware, AuthRequest } from "../middleware/auth";

const router = Router();

// All note routes require authentication
router.use(authMiddleware);

// GET /api/notes
router.get("/", async (req: AuthRequest, res: Response) => {
  const notes = await Note.find({ user: req.userId }).sort({ createdAt: -1 });
  res.json(notes);
});

// GET /api/notes/:id
router.get("/:id", async (req: AuthRequest, res: Response) => {
  const note = await Note.findOne({ _id: req.params.id, user: req.userId });
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(note);
});

// POST /api/notes
router.post("/", async (req: AuthRequest, res: Response) => {
  const { title, content } = req.body;
  if (!title || !content) {
    res.status(400).json({ error: "Title and content are required" });
    return;
  }

  const note = await Note.create({ title, content, user: req.userId });
  res.status(201).json(note);
});

// PUT /api/notes/:id
router.put("/:id", async (req: AuthRequest, res: Response) => {
  const { title, content } = req.body;
  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    { title, content },
    { new: true, runValidators: true }
  );
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(note);
});

// DELETE /api/notes/:id
router.delete("/:id", async (req: AuthRequest, res: Response) => {
  const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(note);
});

export default router;
