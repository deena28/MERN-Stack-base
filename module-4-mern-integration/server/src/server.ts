import express from "express";
import cors from "cors";
import { connectDB } from "./config/db";
import authRoutes from "./routes/auth";
import noteRoutes from "./routes/notes";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

async function start(): Promise<void> {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`MERN Note App server running at http://localhost:${PORT}`);
  });
}

start();

export default app;
