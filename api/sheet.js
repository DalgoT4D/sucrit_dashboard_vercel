// Vercel serverless function: returns the "Master Sheet" tab of the SuCRIT indicators Google Sheet as JSON.
// Google's CSV export sends no CORS headers, so the browser can't read it directly; this proxy fixes that
// and caches for 5 minutes. The sheet must stay shared as "Anyone with the link can view".
import { fetchRows } from "../lib/sheet-csv.js";

export default async function handler(req, res) {
  try {
    const rows = await fetchRows();
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=3600");
    res.status(200).json({ fetched: new Date().toISOString(), rows });
  } catch (e) {
    res.status(502).json({ error: String(e.message || e) });
  }
}
