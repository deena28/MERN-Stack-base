import express, { Request, Response, NextFunction } from "express";
import session from "express-session";
import RedisStore from "connect-redis";
import Redis from "ioredis";
import mongoose from "mongoose";

// ===== Extend session data =====
declare module "express-session" {
  interface SessionData {
    userId?: string;
    userName?: string;
  }
}

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/notes-sessions";

// ===== Redis client =====
const redisClient = new Redis({
  host: process.env.REDIS_HOST || "localhost",
  port: Number(process.env.REDIS_PORT) || 6379,
});

// ===== Session middleware =====
app.use(express.json());
app.use(
  session({
    store: new RedisStore({ client: redisClient }),
    secret: process.env.SESSION_SECRET || "change-this-in-production",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24, // 1 day
      sameSite: "lax",
    },
  })
);

// ===== Auth check middleware =====
function requireAuth(req: Request, res: Response, next: NextFunction): void {
  if (!req.session.userId) {
    res.status(401).json({ error: "Please log in" });
    return;
  }
  next();
}

// ===== Auth routes =====
app.post("/api/auth/login", (req: Request, res: Response) => {
  const { email, password } = req.body;

  // Simplified — replace with real user lookup
  if (email === "demo@example.com" && password === "password") {
    req.session.userId = "demo-user-id";
    req.session.userName = "Demo User";
    res.json({ message: "Logged in", user: { name: "Demo User", email } });
    return;
  }

  res.status(401).json({ error: "Invalid credentials" });
});

app.post("/api/auth/logout", (req: Request, res: Response) => {
  req.session.destroy((err) => {
    if (err) {
      res.status(500).json({ error: "Failed to logout" });
      return;
    }
    res.clearCookie("connect.sid");
    res.json({ message: "Logged out" });
  });
});

app.get("/api/auth/me", requireAuth, (req: Request, res: Response) => {
  res.json({
    userId: req.session.userId,
    userName: req.session.userName,
  });
});

// ===== Protected notes route =====
app.get("/api/notes", requireAuth, (_req: Request, res: Response) => {
  res.json({ message: "Your notes would be here", notes: [] });
});

// ===== Start =====
async function start(): Promise<void> {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");
  app.listen(PORT, () => {
    console.log(`Session-based server at http://localhost:${PORT}`);
    console.log("Login: POST /api/auth/login { email: 'demo@example.com', password: 'password' }");
  });
}

start();
