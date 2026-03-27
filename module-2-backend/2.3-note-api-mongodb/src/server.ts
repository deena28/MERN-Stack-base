import express from "express";
import { connectDB } from "./config/db";
import noteRoutes from "./routes/notes";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use("/api/notes", noteRoutes);

async function start(): Promise<void> {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Note API with MongoDB running at http://localhost:${PORT}`);
  });
}

start();

export default app;
