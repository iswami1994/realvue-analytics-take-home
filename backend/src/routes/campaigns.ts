import { Router, Request, Response } from "express";
import pool from "../db/connection";

const router = Router();

// GET /api/campaigns - List all campaigns
router.get("/", async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT c.*, p.title as property_title, p.location as property_location
      FROM campaigns c
      LEFT JOIN properties p ON c.property_id = p.id
      ORDER BY c.start_date DESC
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch campaigns" });
  }
});

// GET /api/campaigns/stats - Campaign summary stats
router.get("/stats", async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*) as total_campaigns,
        SUM(budget) as total_budget,
        SUM(spent) as total_spent,
        SUM(leads) as total_leads,
        SUM(clicks) as total_clicks,
        SUM(impressions) as total_impressions
      FROM campaigns
    `);

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch campaign stats" });
  }
});

export default router;
