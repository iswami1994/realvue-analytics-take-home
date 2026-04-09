import { Router, Request, Response } from "express";
import pool from "../db/connection";

const router = Router();

// GET /api/inquiries - List all inquiries
router.get("/", async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT i.*, p.title as property_title
      FROM inquiries i
      LEFT JOIN properties p ON i.property_id = p.id
      ORDER BY i.created_at DESC
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch inquiries" });
  }
});

// POST /api/inquiries - Submit a new inquiry
router.post("/", async (req: Request, res: Response) => {
  try {
    const { property_id, name, email, phone, message } = req.body;

    const result = await pool.query(
      `INSERT INTO inquiries (property_id, name, email, phone, message)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [property_id, name, email, phone, message]
    );

    pool.query(
      "UPDATE properties SET leads = leads + 1 WHERE id = $1",
      [property_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error creating inquiry:", err);
    res.status(500).json({ error: "Failed to submit inquiry" });
  }
});

// PATCH /api/inquiries/:id/status
router.patch("/:id/status", async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const validStatuses = ["new", "contacted", "converted", "closed"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const result = await pool.query(
      "UPDATE inquiries SET status = $1 WHERE id = $2 RETURNING *",
      [status, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Inquiry not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Failed to update inquiry" });
  }
});

export default router;
