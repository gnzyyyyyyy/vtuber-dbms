import express from "express";
const router = express.Router();

// GET/api/streams  -> list streams (calls read_streams())
router.get("/", async (req, res) => {
    try {
        const { rows } = await req.db.query("SELECT * FROM read_streams()");
        return res.json(rows);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
});

// POST/api/streams -> create (calls create_stream(...))
router.post("/", async (req, res) => {
    try {
        const {
            talent_id,
            title,
            stream_date,
            duration,
            stream_type,
            view_count = 0,
            revenue = 0,
        } = req.body;

        const sql = `SELECT create_stream($1,$2,$3,$4,$5,$6,$7)`;
        await req.db.query(sql, [
            talent_id,
            title,
            stream_date,
            duration,
            stream_type,
            view_count,
            revenue,
        ]);
        return res.json({ message: "Stream created" });
    } catch (err) {
        console.error(err);
        return res.status(400).json({ error: err.message });
    }
});

// PUT/api/streams/:id -> update (calls update_stream(...))
router.put("/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const {
            talent_id,
            title,
            stream_date,
            duration,
            stream_type,
            view_count,
            revenue,
        } = req.body;

        const sql = `SELECT update_stream($1,$2,$3,$4,$5,$6,$7,$8)`;
        await req.db.query(sql, [
            id,
            talent_id,
            title,
            stream_date,
            duration,
            view_count,
            revenue,
            stream_type,
        ]);
        return res.json({ message: "Stream updated" });
    } catch (err) {
        console.error(err);
        return res.status(400).json({ 
            error: err.message, 
        });
    }
});

// DELETE/api/streams/:id -> delete (calls delete_stream(...))
router.delete("/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const sql = `SELECT delete_stream($1)`;
        await req.db.query(sql, [id]);
        return res.json({ message: "Stream deleted" });
    } catch (err) {
        console.error(err);
        return res.status(400).json({ error: err.message });
    }
});

export default router;