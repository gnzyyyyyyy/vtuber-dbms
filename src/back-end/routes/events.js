// backend/routes/events.js
import express from "express";
const router = express.Router();

// GET /api/events -> list events (read_events)
router.get("/", async (req, res) => {
  try {
    const { rows } = await req.db.query("SELECT * FROM read_events()");
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

// POST /api/events -> create event
router.post("/", async (req, res) => {
  try {
    const {
      event_name,
      event_date,
      location,
      description,
      organizer,
    } = req.body;

    const sql = `SELECT create_event($1,$2,$3,$4,$5)`;
    await req.db.query(sql, [
      event_name,
      event_date,
      location,
      description,
      organizer,
    ]);

    return res.status(201).json({ message: "Event created" });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: err.message });
  }
});

// PUT /api/events/:id -> update event
router.put("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const {
      event_name = null,
      event_date = null,
      location = null,
      description = null,
      organizer = null,
    } = req.body;

    const sql = `SELECT update_event($1,$2,$3,$4,$5,$6)`;
    await req.db.query(sql, [
      id,
      event_name,
      event_date,
      location,
      description,
      organizer,
    ]);

    return res.json({ message: "Event updated" });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: err.message });
  }
});

// DELETE /api/events/:id -> delete event
router.delete("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    await req.db.query("SELECT delete_event($1)", [id]);
    return res.json({ message: "Event deleted" });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: err.message });
  }
});

export default router;
