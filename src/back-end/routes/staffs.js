import express from "express";
const router = express.Router();

// GET /api/staffs  -> list staffs (calls read_staffs())
router.get("/", async (req, res) => {
    try {
        const { rows } = await req.db.query("SELECT * FROM read_manager_staffs()");
        return res.json(rows);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
});

// POST /api/staffs -> create (calls create_staff(...))
router.post("/", async (req, res) => {
    try {
        const {
            manager_real_name,
            manager_stage_name,
            department,
            contact_info,
        } = req.body;

        const sql = `SELECT create_manager_staff($1,$2,$3,$4)`;
        await req.db.query(sql, [
            manager_real_name,
            manager_stage_name,
            department,
            contact_info,
        ]);

        return res.json({ message: "Staff created" });
    } catch (err) {
        console.error(err);
        return res.status(400).json({ error: err.message });
    }
})

// PUT /api/staffs/:id -> update (calls update_staff(...))
router.put("/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const {
            manager_real_name = null,
            manager_stage_name = null,
            department = null,
            contact_info = null,
        } = req.body;

        const sql = `SELECT update_manager_staff($1,$2,$3,$4,$5)`;
        await req.db.query(sql, [
            id,
            manager_real_name,
            manager_stage_name,
            department,
            contact_info,
        ]);

        return res.json({ message: "Staff updated" });
    } catch (err) {
        console.error(err);
        return res.status(400).json({ error: err.message });
    }
})

// DELETE /api/talents/:id -> delete (calls delete_staff(...))
router.delete("/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        await req.db.query("SELECT delete_manager_staff($1)", [id]);
        return res.json({ message: "Staff deleted" });
    } catch (err) {
        console.error(err);
        return res.status(400).json({ error: err.message });
    }
})

export default router;