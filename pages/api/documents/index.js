import fs from 'fs';
import path from 'path';

const HISTORY_FILE = path.join(process.cwd(), 'data', 'history.json');

// Ensure data directory exists
function ensureDataDir() {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Read history
function readHistory() {
  ensureDataDir();
  if (!fs.existsSync(HISTORY_FILE)) {
    return [];
  }
  try {
    const data = fs.readFileSync(HISTORY_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// Write history
function writeHistory(history) {
  ensureDataDir();
  fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2));
}

export default async function handler(req, res) {
  if (req.method === 'GET') {
    // Get history
    const history = readHistory();
    return res.status(200).json({ success: true, documents: history });
  }

  if (req.method === 'POST') {
    // Save to history
    const { filename, analysisId, tokenUsage, summary } = req.body;
    const history = readHistory();

    const entry = {
      id: analysisId,
      filename,
      analyzedAt: new Date().toISOString(),
      tokenUsage,
      summary: summary?.substring(0, 200),
    };

    history.unshift(entry);
    // Keep last 100 entries
    if (history.length > 100) history.pop();

    writeHistory(history);
    return res.status(200).json({ success: true, entry });
  }

  if (req.method === 'DELETE') {
    // Clear history
    writeHistory([]);
    return res.status(200).json({ success: true, message: 'History cleared' });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
