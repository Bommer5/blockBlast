const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;
const DATA_FILE = path.join(__dirname, 'data', 'scores.json');

// Ensure data directory exists
const dataDir = path.dirname(DATA_FILE);
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]');

app.use(express.json());

// Load scores
function loadScores() {
    try {
        return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    } catch {
        return [];
    }
}

// Save scores
function saveScores(scores) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(scores, null, 2));
}

// GET /api/scores — Top 15 (best score per player only)
app.get('/api/scores', (req, res) => {
    const scores = loadScores();
    // Keep only the best score per player
    const bestByPlayer = {};
    for (const entry of scores) {
        const key = entry.name.toLowerCase();
        if (!bestByPlayer[key] || entry.score > bestByPlayer[key].score) {
            bestByPlayer[key] = entry;
        }
    }
    const unique = Object.values(bestByPlayer);
    unique.sort((a, b) => b.score - a.score);
    res.json(unique.slice(0, 15));
});

// POST /api/scores — Submit a new score
app.post('/api/scores', (req, res) => {
    const { name, score } = req.body;
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
        return res.status(400).json({ error: 'Name is required' });
    }
    if (typeof score !== 'number' || score < 0 || !Number.isFinite(score)) {
        return res.status(400).json({ error: 'Valid score is required' });
    }
    const cleanName = name.trim().substring(0, 20);
    const scores = loadScores();
    scores.push({
        name: cleanName,
        score: Math.floor(score),
        date: new Date().toISOString()
    });
    saveScores(scores);
    res.status(201).json({ ok: true });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Block Blast API running on port ${PORT}`);
});
