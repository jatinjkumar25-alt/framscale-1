module.exports = async (req, res) => {
  const key = process.env.GEMINI_API_KEY || '';
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ parts: [{ text: 'Say hello' }] }] })
    });
    const t = await r.text();
    res.status(200).json({ key_length: key.length, key_starts: key.slice(0, 4), google_status: r.status, google_reply: t.slice(0, 600) });
  } catch (e) {
    res.status(200).json({ error: String(e) });
  }
};
