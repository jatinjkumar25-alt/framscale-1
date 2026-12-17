module.exports = async (req, res) => {
  const key = process.env.DATA_GOV_API_KEY;
  if (!key) return res.status(500).json({ status: 'error', message: 'DATA_GOV_API_KEY is not set on the server.' });
  const p = String(req.query.p || '');
  if (!/^resource\/[\w\-]+$/.test(p)) return res.status(400).json({ status: 'error', message: 'Bad path' });
  const q = new URLSearchParams();
  Object.keys(req.query).forEach(k => { if (k !== 'p' && k !== 'api-key') q.append(k, req.query[k]); });
  q.set('api-key', key);
  try {
    const r = await fetch('https://api.data.gov.in/' + p + '?' + q.toString());
    res.status(r.status).setHeader('Content-Type', 'application/json').setHeader('Cache-Control', 's-maxage=600').send(await r.text());
  } catch (e) {
    res.status(502).json({ status: 'error', message: 'data.gov.in unreachable' });
  }
};
