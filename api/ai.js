module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: { message: 'POST only' } });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: { message: 'GEMINI_API_KEY is not set on the server.' } });
  const p = String(req.query.p || '');
  if (!/^v1beta\/models\/[\w.\-]+:generateContent$/.test(p)) return res.status(400).json({ error: { message: 'Bad path' } });
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/' + p, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(req.body)
    });
    res.status(r.status).setHeader('Content-Type', 'application/json').send(await r.text());
  } catch (e) {
    res.status(502).json({ error: { message: 'Gemini unreachable' } });
  }
};
