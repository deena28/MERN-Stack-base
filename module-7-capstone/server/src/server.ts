import express from "express";
import cors from "cors";
import http from "http";
import { Server as SocketServer } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new SocketServer(server, {
  cors: { origin: "http://localhost:5173" },
});

const PORT = process.env.PORT || 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// TODO: Add your routes here
// app.use("/api/auth", authRoutes);
// app.use("/api/...", yourRoutes);

// TODO: Add your WebSocket handlers here
// io.on("connection", (socket) => { ... });

server.listen(PORT, () => {
  console.log(`Capstone server running at http://localhost:${PORT}`);
});

export { app, io };
