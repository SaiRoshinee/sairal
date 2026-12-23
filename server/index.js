import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'sairal.db');
const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS insights (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    recommendation TEXT NOT NULL,
    source TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

const app = express();
const PORT = Number(process.env.PORT) || 4000;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }));
app.use(express.json({ limit: '256kb' }));
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

function buildFallbackInsights(metrics) {
  const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
  const topPlatform = metrics?.topPlatform || 'TikTok';
  const avgEngagement = metrics?.avgEngagementRate ?? 6.2;
  const totalFollowers = metrics?.totalFollowers ?? 176800;

  return [
    {
      id: `ins-${Date.now()}-1`,
      category: 'Performance',
      title: `${topPlatform} is your highest-leverage growth channel`,
      summary: `With ${totalFollowers.toLocaleString()} total followers and ${avgEngagement}% average engagement, ${topPlatform} outperforms other channels in share velocity.`,
      recommendation: `Double down on ${topPlatform} native formats and cross-post top performers to Instagram Reels within 24 hours.`,
      source: 'Rule-Based Fallback',
      createdAt: now,
    },
    {
      id: `ins-${Date.now()}-2`,
      category: 'Content',
      title: 'Hook-first short video & carousels lead retention',
      summary: 'Posts with a clear outcome in the first 3 seconds or slide 1 generate 1.8x–2.2x more shares than general updates.',
      recommendation: 'Lead every caption and opening frame with the specific problem solved or result achieved.',
      source: 'Rule-Based Fallback',
      createdAt: now,
    },
    {
      id: `ins-${Date.now()}-3`,
      category: 'Posting',
      title: 'Consistent 4–5x weekly cadence beats daily posting',
      summary: 'Your historical snapshots show engagement climbing from 5.1% to 7.2% when publishing 6–8 high-intent pieces per week across platforms.',
      recommendation: 'Batch-produce 2 flagship pieces per week and slice each into 2–3 short-form clips.',
      source: 'Rule-Based Fallback',
      createdAt: now,
    },
  ];
}

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'sairal-backend',
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    geminiModel: GEMINI_MODEL,
    sqlite: 'connected',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/platforms/status', (_req, res) => {
  const platforms = ['instagram', 'youtube', 'facebook', 'tiktok', 'x'].map((id) => ({
    id,
    configured: false,
    status: 'Awaiting API Credentials',
  }));
  res.json({ platforms });
});

app.get('/api/insights', (_req, res) => {
  const rows = db.prepare('SELECT * FROM insights ORDER BY created_at DESC LIMIT 20').all();
  res.json({ insights: rows });
});

app.post('/api/insights/generate', async (req, res) => {
  const metrics = req.body?.metrics;
  if (!metrics || typeof metrics !== 'object') {
    return res.status(400).json({ error: 'Invalid metrics payload' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const fallback = buildFallbackInsights(metrics);
    return res.json({ insights: fallback, source: 'Rule-Based Fallback', reason: 'GEMINI_API_KEY not configured' });
  }

  try {
    const prompt = `You are SAIRAL Creator Intelligence. Given these aggregated creator metrics: ${JSON.stringify(metrics)}, return ONLY a JSON array of 3 concise insights. Each item must have keys: category ("Content"|"Performance"|"Posting"|"Growth"|"Audience"), title, summary, recommendation.`;
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 600 },
        }),
      }
    );

    if (!response.ok) {
      const fallback = buildFallbackInsights(metrics);
      return res.json({
        insights: fallback,
        source: 'Rule-Based Fallback',
        reason: `Gemini API returned ${response.status}`,
      });
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const jsonMatch = rawText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      const fallback = buildFallbackInsights(metrics);
      return res.json({ insights: fallback, source: 'Rule-Based Fallback', reason: 'Unparseable Gemini response' });
    }

    const parsed = JSON.parse(jsonMatch[0]);
    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const insights = parsed.slice(0, 5).map((item, idx) => ({
      id: `ins-${Date.now()}-${idx}`,
      category: item.category || 'Growth',
      title: String(item.title || 'Creator Insight'),
      summary: String(item.summary || ''),
      recommendation: String(item.recommendation || ''),
      source: 'Gemini AI',
      createdAt: now,
    }));

    const insert = db.prepare(
      'INSERT OR REPLACE INTO insights (id, category, title, summary, recommendation, source, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    for (const ins of insights) {
      insert.run(ins.id, ins.category, ins.title, ins.summary, ins.recommendation, ins.source, ins.createdAt);
    }

    return res.json({ insights, source: 'Gemini AI' });
  } catch {
    const fallback = buildFallbackInsights(metrics);
    return res.json({ insights: fallback, source: 'Rule-Based Fallback', reason: 'Gemini request failed' });
  }
});

app.use((err, _req, res, _next) => {
  console.error('Server error:', err?.message || 'Unknown error');
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`SAIRAL backend running at http://localhost:${PORT}`);
});
