module.exports = (req, res) => {
  res.status(200).json({ ok: true, gemini_key_set: !!process.env.GEMINI_API_KEY, datagov_key_set: !!process.env.DATA_GOV_API_KEY });
};
