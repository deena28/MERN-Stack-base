import { connectRabbitMQ, QUEUES } from "./config/rabbitmq";
import { EmailMessage } from "./producers/notifications";

async function startWorker(): Promise<void> {
  const channel = await connectRabbitMQ();

  // ===== Email notification consumer =====
  await channel.assertQueue(QUEUES.EMAIL_NOTIFICATION, { durable: true });
  channel.prefetch(1);

  console.log("Worker: waiting for email notifications…");

  channel.consume(QUEUES.EMAIL_NOTIFICATION, async (msg) => {
    if (!msg) return;

    const email: EmailMessage = JSON.parse(msg.content.toString());
    console.log(`\n📧 Sending email:`);
    console.log(`   To: ${email.to}`);
    console.log(`   Subject: ${email.subject}`);
    console.log(`   Body: ${email.body}`);

    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(`   ✅ Email sent successfully!`);

    channel.ack(msg);
  });

  // ===== Note created consumer =====
  await channel.assertQueue(QUEUES.NOTE_CREATED, { durable: true });

  console.log("Worker: waiting for note_created events…");

  channel.consume(QUEUES.NOTE_CREATED, async (msg) => {
    if (!msg) return;

    const data = JSON.parse(msg.content.toString());
    console.log(`\n📝 Note created event:`);
    console.log(`   Note ID: ${data.noteId}`);
    console.log(`   Title: ${data.title}`);
    console.log(`   Timestamp: ${data.timestamp}`);

    // Could trigger analytics, indexing, etc.
    channel.ack(msg);
  });
}

startWorker().catch(console.error);
