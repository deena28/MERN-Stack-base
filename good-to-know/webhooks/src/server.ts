import express, { Request, Response } from "express";
import crypto from "crypto";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3001;
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || "webhook-secret-key";

// ===== Types =====
interface WebhookSubscription {
  id: string;
  url: string;
  events: string[];
  secret: string;
  active: boolean;
  createdAt: string;
}

interface WebhookPayload {
  event: string;
  timestamp: string;
  data: Record<string, unknown>;
}

// ===== In-memory storage =====
const subscriptions: WebhookSubscription[] = [];
const deliveryLog: Array<{
  id: string;
  subscriptionId: string;
  event: string;
  status: "success" | "failed";
  statusCode?: number;
  timestamp: string;
}> = [];

// ===== Helper: Sign payload =====
function signPayload(payload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

// ===== Helper: Deliver webhook =====
async function deliverWebhook(sub: WebhookSubscription, payload: WebhookPayload): Promise<void> {
  const body = JSON.stringify(payload);
  const signature = signPayload(body, sub.secret);

  try {
    const res = await fetch(sub.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Webhook-Signature": `sha256=${signature}`,
        "X-Webhook-Event": payload.event,
      },
      body,
      signal: AbortSignal.timeout(5000),
    });

    deliveryLog.push({
      id: crypto.randomUUID(),
      subscriptionId: sub.id,
      event: payload.event,
      status: res.ok ? "success" : "failed",
      statusCode: res.status,
      timestamp: new Date().toISOString(),
    });

    console.log(`Webhook delivered to ${sub.url}: ${res.status}`);
  } catch (err) {
    deliveryLog.push({
      id: crypto.randomUUID(),
      subscriptionId: sub.id,
      event: payload.event,
      status: "failed",
      timestamp: new Date().toISOString(),
    });
    console.error(`Webhook delivery failed for ${sub.url}:`, (err as Error).message);
  }
}

// ===== Helper: Dispatch event to all subscribers =====
async function dispatchEvent(event: string, data: Record<string, unknown>): Promise<void> {
  const payload: WebhookPayload = {
    event,
    timestamp: new Date().toISOString(),
    data,
  };

  const matching = subscriptions.filter((s) => s.active && s.events.includes(event));
  await Promise.allSettled(matching.map((sub) => deliverWebhook(sub, payload)));
}

// ===== Routes: Webhook subscriptions =====

// Register a webhook subscription
app.post("/api/webhooks", (req: Request, res: Response) => {
  const { url, events } = req.body;

  if (!url || !events || !Array.isArray(events)) {
    res.status(400).json({ error: "url and events[] are required" });
    return;
  }

  const sub: WebhookSubscription = {
    id: crypto.randomUUID(),
    url,
    events,
    secret: crypto.randomBytes(32).toString("hex"),
    active: true,
    createdAt: new Date().toISOString(),
  };

  subscriptions.push(sub);
  res.status(201).json(sub);
});

// List subscriptions
app.get("/api/webhooks", (_req: Request, res: Response) => {
  res.json(subscriptions);
});

// View delivery log
app.get("/api/webhooks/deliveries", (_req: Request, res: Response) => {
  res.json(deliveryLog.slice(-50));
});

// ===== Routes: Trigger events (simulating note actions) =====
app.post("/api/notes", async (req: Request, res: Response) => {
  const { title, content } = req.body;
  const noteId = crypto.randomUUID();

  // Dispatch webhook event
  await dispatchEvent("note.created", { noteId, title, content });

  res.status(201).json({ _id: noteId, title, content });
});

app.delete("/api/notes/:id", async (req: Request, res: Response) => {
  await dispatchEvent("note.deleted", { noteId: req.params.id });
  res.json({ message: "Note deleted", noteId: req.params.id });
});

// ===== Webhook receiver (for testing — acts as the "external service") =====
app.post("/api/webhook-receiver", (req: Request, res: Response) => {
  const signature = req.headers["x-webhook-signature"] as string;
  const event = req.headers["x-webhook-event"] as string;

  // Verify signature
  const expectedSig = `sha256=${signPayload(JSON.stringify(req.body), WEBHOOK_SECRET)}`;

  console.log("\n--- Webhook Received ---");
  console.log(`Event: ${event}`);
  console.log(`Signature valid: ${signature === expectedSig}`);
  console.log("Payload:", JSON.stringify(req.body, null, 2));

  res.json({ received: true });
});

app.listen(PORT, () => {
  console.log(`Webhooks server at http://localhost:${PORT}`);
  console.log("\nEndpoints:");
  console.log("  POST   /api/webhooks           — Register webhook subscription");
  console.log("  GET    /api/webhooks            — List subscriptions");
  console.log("  GET    /api/webhooks/deliveries — View delivery log");
  console.log("  POST   /api/notes              — Create note (triggers webhook)");
  console.log("  DELETE /api/notes/:id           — Delete note (triggers webhook)");
  console.log("  POST   /api/webhook-receiver    — Test receiver endpoint");
});
