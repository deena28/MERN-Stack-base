import { getChannel, QUEUES } from "../config/rabbitmq";

export interface EmailMessage {
  to: string;
  subject: string;
  body: string;
  noteId?: string;
}

export async function publishEmailNotification(message: EmailMessage): Promise<void> {
  const channel = await getChannel();
  await channel.assertQueue(QUEUES.EMAIL_NOTIFICATION, { durable: true });
  channel.sendToQueue(
    QUEUES.EMAIL_NOTIFICATION,
    Buffer.from(JSON.stringify(message)),
    { persistent: true }
  );
  console.log(`Published email notification to queue: ${message.subject}`);
}

export async function publishNoteCreated(noteId: string, title: string): Promise<void> {
  const channel = await getChannel();
  await channel.assertQueue(QUEUES.NOTE_CREATED, { durable: true });
  channel.sendToQueue(
    QUEUES.NOTE_CREATED,
    Buffer.from(JSON.stringify({ noteId, title, timestamp: new Date().toISOString() })),
    { persistent: true }
  );
  console.log(`Published note_created event for: ${title}`);
}
