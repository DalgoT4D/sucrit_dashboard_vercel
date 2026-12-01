// Shared by api/sheet.js (live) and scripts/update-snapshot.mjs (offline snapshot).
// Reads the "Master Sheet" tab through Google's plain CSV export. (Not the gviz endpoint: it guesses column
// types and silently blanks cells, which dropped the Year column for indicators 3 and 3A.)
export const SHEET_ID = process.env.SHEET_ID || "110MRubcRB8jDUPACEy4TDn1TxEhPye-Aqx1ONN2MfLc";
export const GID = process.env.SHEET_GID || "2002003"; // "Master Sheet" tab
export const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${GID}`;

export function parseCSV(t) {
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

export function rowsFromCSV(text) {
  const rows = parseCSV(text);
  const head = rows.shift().map(h => h.trim());
  return rows.filter(x => x[0]).map(x => Object.fromEntries(head.slice(0, 9).map((h, i) => [h, x[i] || ""])));
}

export async function fetchRows() {
  const r = await fetch(SHEET_URL);
  if (!r.ok) throw new Error("Google returned " + r.status);
  return rowsFromCSV(await r.text());
}
