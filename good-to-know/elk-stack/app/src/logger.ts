import winston from "winston";
import net from "net";
import Transport from "winston-transport";

class LogstashTransport extends Transport {
  private host: string;
  private port: number;

  constructor(opts: { host: string; port: number; level?: string }) {
    super(opts);
    this.host = opts.host;
    this.port = opts.port;
  }

  log(info: Record<string, unknown>, callback: () => void): void {
    const client = new net.Socket();
    const message = JSON.stringify({
      ...info,
      timestamp: new Date().toISOString(),
      service: "mern-note-app",
    }) + "\n";

    client.connect(this.port, this.host, () => {
      client.write(message);
      client.destroy();
    });

    client.on("error", (err) => {
      console.error("Logstash transport error:", err.message);
    });

    callback();
  }
}

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    }),
    new LogstashTransport({
      host: process.env.LOGSTASH_HOST || "localhost",
      port: Number(process.env.LOGSTASH_PORT) || 5000,
      level: "info",
    }),
  ],
});

export default logger;
