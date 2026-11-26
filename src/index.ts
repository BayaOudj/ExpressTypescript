import express, { type ErrorRequestHandler } from "express";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { booksRouter } from "./routes/books.routes.js";

const app = express();

app.use((req, _res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.use(express.json());
app.use("/api/books", booksRouter);

const ticketSchema = z.object({
  title: z.string().trim().min(1).max(100),
  description: z.string().trim().min(1).max(2000),
});

const tickets: Array<z.infer<typeof ticketSchema> & { id: string }> = [];

app.post("/api/tickets", (req, res) => {
  const result = ticketSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      error: "Invalid ticket",
      issues: result.error.issues.map(({ path, message }) => ({
        path,
        message,
      })),
    });
    return;
  }

  const ticket = { id: randomUUID(), ...result.data };
  tickets.push(ticket);
  res.status(201).json(ticket);
});
app.get("/", (_req, res) => {
  res.send("Hello from Express and TypeScript!");
});
app.get("/status", (_req, res) => {
  res.json({
    status: "running",
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});
const handleError: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error.type === "entity.parse.failed") {
    res.status(400).json({ error: "Malformed JSON" });
    return;
  }

  if (error.type === "entity.too.large") {
    res.status(413).json({ error: "Request body too large" });
    return;
  }

  console.error(error);
  res.status(500).json({ error: "Internal server error" });
};

app.use(handleError);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
