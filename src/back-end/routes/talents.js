// backend/routes/talents.js
import express from "express";
const router = express.Router();

// GET /api/talents  -> list talents (calls read_talents())
router.get("/", async (req, res) => {
  try {
    const { rows } = await req.db.query("SELECT * FROM read_talents()");
  
    return res.json(rows);

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

// POST /api/talents -> create (calls create_talent(...))
router.post("/", async (req, res) => {
  try {
    const {
      talent_real_name,
      talent_stage_name,
      generation,
      debut_date,
      status = "Active",
      manager_id = null,
      youtube_channel = null,
    } = req.body;

    // parameterized call (order matches your function)
    const sql = `SELECT create_talent($1,$2,$3,$4,$5,$6,$7)`;
    await req.db.query(sql, [
      talent_real_name,
      talent_stage_name,
      generation,
      debut_date,
      status,
      manager_id,
      youtube_channel,
    ]);

    return res.status(201).json({ message: "Talent created" });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: err.message });
  }
});

// PUT /api/talents/:id -> update (calls update_talent)
router.put("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const {
      talent_real_name = null,
      talent_stage_name = null,
      generation = null,
      debut_date = null,
      status = null,
      manager_id = null,
      youtube_channel = null,
    } = req.body;

    const sql = `SELECT update_talent($1,$2,$3,$4,$5,$6,$7,$8)`;
    await req.db.query(sql, [
      id,
      talent_real_name,
      talent_stage_name,
      generation,
      debut_date,
      status,
      manager_id,
      youtube_channel,
    ]);

    return res.json({ message: "Talent updated" });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: err.message });
  }
});

// DELETE /api/talents/:id -> delete (calls delete_talent)
router.delete("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    await req.db.query("SELECT delete_talent($1)", [id]);
    return res.json({ message: "Talent deleted" });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: err.message });
  }
});

export default router;
