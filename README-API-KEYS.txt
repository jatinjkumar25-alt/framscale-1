Vercel > Settings > Environment Variables: GEMINI_API_KEY aur DATA_GOV_API_KEY dalein, phir Redeploy.
Check: <aapka-link>/api/ping  ->  dono "true" dikhne chahiye.

--- Future free APIs (location, government schemes, etc.) ---
1. Nayi key ko Vercel Environment Variables mein dalein, jaise LOCATION_API_KEY, SCHEMES_API_KEY.
2. config.js ke FS_EXTRA mein us API ka 'enabled' true karein.
3. Server file api/<naam>.js banayein (key sirf wahan use hogi, browser mein kabhi nahi).
4. Redeploy karein.
