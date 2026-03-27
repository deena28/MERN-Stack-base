import amqplib from "amqplib";
import type { Channel } from "amqplib";

const RABBITMQ_URL = process.env.RABBITMQ_URL || "amqp://localhost:5672";

let connection: Awaited<ReturnType<typeof amqplib.connect>> | null = null;
let channel: Channel | null = null;

export async function connectRabbitMQ(): Promise<Channel> {
  if (channel) return channel;

  const conn = await amqplib.connect(RABBITMQ_URL);
  connection = conn;
  const ch = await conn.createChannel();
  channel = ch;

  console.log("Connected to RabbitMQ");

  conn.on("close", () => {
    console.log("RabbitMQ connection closed");
    channel = null;
    connection = null;
  });

  return ch;
}

export async function getChannel(): Promise<Channel> {
  if (!channel) {
    return connectRabbitMQ();
  }
  return channel;
}

export const QUEUES = {
  EMAIL_NOTIFICATION: "email_notification",
  NOTE_CREATED: "note_created",
} as const;
