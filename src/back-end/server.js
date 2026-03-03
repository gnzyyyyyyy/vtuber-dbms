// backend/server.js
import express from "express";
import cors from "cors";
import pkg from "pg";
import dotenv from "dotenv";

import talentsRouter from "./routes/talents.js";
import staffsRouter from "./routes/staffs.js";
import streamRouter from "./routes/streams.js";
import eventRouter from "./routes/events.js";
import talentEventRouter from "./routes/talentEvents.js";

dotenv.config();
const { Pool } = pkg;

const pool = new Pool({
  host: process.env.PGHOST,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
  port: process.env.PGPORT,
});

const app = express();
app.use(cors());
app.use(express.json());

// attach pool to request for convenience (optional)
app.use((req, res, next) => { req.db = pool; next(); });

app.use("/api/talents", talentsRouter);
app.use("/api/staffs", staffsRouter);
app.use("/api/streams", streamRouter);
app.use("/api/events", eventRouter);
app.use("/api/talent-events", talentEventRouter);

app.get("/", (req, res) => res.send("VTuber Hololive API"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
