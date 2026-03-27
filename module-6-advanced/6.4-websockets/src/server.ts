import express from "express";
import http from "http";
import { Server, Socket } from "socket.io";
import path from "path";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "http://localhost:5173" },
});

const PORT = process.env.PORT || 3001;

// Serve static client for demo
app.use(express.static(path.join(__dirname, "..", "public")));

// ===== Types =====
interface ChatMessage {
  id: string;
  user: string;
  text: string;
  timestamp: string;
}

interface NoteUpdate {
  noteId: string;
  content: string;
  user: string;
}

// ===== Chat namespace =====
const chatNamespace = io.of("/chat");
const chatHistory: ChatMessage[] = [];

chatNamespace.on("connection", (socket: Socket) => {
  const username = (socket.handshake.query.username as string) || "Anonymous";
  console.log(`Chat: ${username} connected`);

  // Send chat history on join
  socket.emit("chat:history", chatHistory.slice(-50));

  // Broadcast join
  chatNamespace.emit("chat:user-joined", { user: username, timestamp: new Date().toISOString() });

  // Handle new messages
  socket.on("chat:message", (text: string) => {
    const message: ChatMessage = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      user: username,
      text,
      timestamp: new Date().toISOString(),
    };
    chatHistory.push(message);
    chatNamespace.emit("chat:message", message);
  });

  // Handle typing indicator
  socket.on("chat:typing", () => {
    socket.broadcast.emit("chat:typing", { user: username });
  });

  socket.on("disconnect", () => {
    console.log(`Chat: ${username} disconnected`);
    chatNamespace.emit("chat:user-left", { user: username, timestamp: new Date().toISOString() });
  });
});

// ===== Collaborative editing namespace =====
const editNamespace = io.of("/edit");
const noteContents: Map<string, string> = new Map();

editNamespace.on("connection", (socket: Socket) => {
  const username = (socket.handshake.query.username as string) || "Anonymous";
  console.log(`Editor: ${username} connected`);

  // Join a specific note room
  socket.on("note:join", (noteId: string) => {
    socket.join(noteId);
    const content = noteContents.get(noteId) || "";
    socket.emit("note:content", { noteId, content });
    console.log(`${username} joined note: ${noteId}`);
  });

  // Handle content updates
  socket.on("note:update", (data: NoteUpdate) => {
    noteContents.set(data.noteId, data.content);
    // Broadcast to everyone else in the room
    socket.to(data.noteId).emit("note:update", {
      noteId: data.noteId,
      content: data.content,
      user: username,
    });
  });

  // Handle cursor position (for collaborative editing)
  socket.on("note:cursor", (data: { noteId: string; position: number }) => {
    socket.to(data.noteId).emit("note:cursor", {
      user: username,
      position: data.position,
    });
  });

  socket.on("disconnect", () => {
    console.log(`Editor: ${username} disconnected`);
  });
});

server.listen(PORT, () => {
  console.log(`WebSocket server running at http://localhost:${PORT}`);
  console.log("Namespaces:");
  console.log("  /chat  — Real-time chat");
  console.log("  /edit  — Collaborative note editing");
});
