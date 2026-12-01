// Vercel serverless function: reads the "Master Sheet" tab of the SuCRIT indicators Google Sheet
// and returns it as JSON. Google's CSV export sends no CORS headers, so the browser can't read it
// directly; this proxy fixes that and caches for 5 minutes.
// The sheet must stay shared as "Anyone with the link can view".
const SHEET_ID = process.env.SHEET_ID || "110MRubcRB8jDUPACEy4TDn1TxEhPye-Aqx1ONN2MfLc";
const GID = process.env.SHEET_GID || "2002003"; // "Master Sheet" tab

function parseCSV(t) {
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n") { row.push(f); rows.push(row); row = []; f = ""; }
    else if (c !== "\r") f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}

export default async function handler(req, res) {
  try {
    const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${GID}`;
    const r = await fetch(url);
    if (!r.ok) throw new Error("Google returned " + r.status);
    const rows = parseCSV(await r.text());
    const head = rows.shift().map(h => h.trim());
    const out = rows.filter(x => x[0]).map(x => Object.fromEntries(head.slice(0, 9).map((h, i) => [h, x[i] || ""])));
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=3600");
    res.status(200).json({ fetched: new Date().toISOString(), rows: out });
  } catch (e) {
    res.status(502).json({ error: String(e.message || e) });
  }
}
