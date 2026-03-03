// backend/routes/talentEvents.js
import express from "express";
const router = express.Router();

/**
 * GET /api/talent-events
 * -> read_talent_events()
 */
router.get("/", async (req, res) => {
    try {
        const { rows } = await req.db.query(
        "SELECT * FROM read_talent_events()"
        );
        return res.json(rows);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
});

/**
 * POST /api/talent-events
 * -> create_talent_event(...)
 */
router.post("/", async (req, res) => {
    try {
        const {
        talent_id,
        event_id,
        attendance_date,
        role,
        } = req.body;

        const sql = `
        SELECT create_talent_event($1,$2,$3,$4)
        `;

        await req.db.query(sql, [
        talent_id,
        event_id,
        attendance_date,
        role,
        ]);

        return res.status(201).json({ message: "Talent assigned to event" });
    } catch (err) {
        console.error(err);
        return res.status(400).json({ error: err.message });
  }
});

/**
 * PUT /api/talent-events
 * -> update_talent_event(...)
 * (composite key: talent_id + event_id)
 */
router.put("/", async (req, res) => {
    try {
        const {
        talent_id,
        event_id,
        attendance_date = null,
        role = null,
        } = req.body;

        const sql = `
        SELECT update_talent_event($1,$2,$3,$4)
        `;

        await req.db.query(sql, [
        talent_id,
        event_id,
        attendance_date,
        role,
        ]);

        return res.json({ message: "TalentEvent updated" });
    } catch (err) {
        console.error(err);
        return res.status(400).json({ error: err.message });
    }
});

/**
 * DELETE /api/talent-events
 * -> delete_talent_event(...)
 */
router.delete("/", async (req, res) => {
    try {
        const { talent_id, event_id } = req.body;

        await req.db.query(
        "SELECT delete_talent_event($1,$2)",
        [talent_id, event_id]
        );

        return res.json({ message: "Talent removed from event" });
    } catch (err) {
        console.error(err);
        return res.status(400).json({ error: err.message });
  }
});

export default router;
