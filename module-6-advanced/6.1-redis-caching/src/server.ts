import express from "express";
import mongoose from "mongoose";
import noteRoutes from "./routes/notes";

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/notes-redis";

app.use(express.json());
app.use("/api/notes", noteRoutes);

async function start(): Promise<void> {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");
  app.listen(PORT, () => {
    console.log(`Redis-cached Note API at http://localhost:${PORT}`);
  });
}

start();
