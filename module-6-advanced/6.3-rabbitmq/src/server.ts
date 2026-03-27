import express, { Request, Response } from "express";
import mongoose from "mongoose";
import { connectRabbitMQ } from "./config/rabbitmq";
import { publishEmailNotification, publishNoteCreated } from "./producers/notifications";

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/notes-rabbitmq";

app.use(express.json());

// POST /api/notes — creates a note and publishes events to RabbitMQ
app.post("/api/notes", async (req: Request, res: Response) => {
  const { title, content, userEmail } = req.body;

  if (!title || !content) {
    res.status(400).json({ error: "Title and content are required" });
    return;
  }

  // Simulate note creation (would normally save to MongoDB)
  const noteId = new mongoose.Types.ObjectId().toString();

  // Publish background tasks to RabbitMQ
  await publishNoteCreated(noteId, title);

  if (userEmail) {
    await publishEmailNotification({
      to: userEmail,
      subject: `Note created: ${title}`,
      body: `Your note "${title}" has been created successfully.`,
      noteId,
    });
  }

  res.status(201).json({
    _id: noteId,
    title,
    content,
    message: "Note created. Background tasks queued.",
  });
});

// Health check
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", service: "api" });
});

async function start(): Promise<void> {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");
  await connectRabbitMQ();
  app.listen(PORT, () => {
    console.log(`RabbitMQ API server at http://localhost:${PORT}`);
  });
}

start();
