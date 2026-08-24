import "dotenv/config";
import cors from "cors";
import express from "express";
import helmet from "helmet";

const app = express();
const port = Number(process.env.API_PORT ?? 3000);

app.use(helmet());
app.use(cors({ origin: process.env.WEB_URL ?? "http://localhost:5173" }));
app.use(express.json());

app.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Booking API listening on http://localhost:${port}`);
});
