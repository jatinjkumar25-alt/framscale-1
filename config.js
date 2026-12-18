/* FarmScale: keys stay on the server (Vercel Environment Variables), never in this file. */
window.FS_KEYS = {
  gemini: '',
  geminiModel: 'gemini-3.5-flash-lite',
  fallbackModels: ['gemini-3.5-flash', 'gemini-flash-latest'],
  agmarknet: '',
  geminiUrl: '/api/ai',
  agmarknetUrl: '/api/mandi'
};

/* ---- FUTURE FREE APIs (abhi khali, baad mein bharna) ----
   Jab koi nayi free API mile, uska naam aur server link yahan likhna.
   Asli key yahan MAT likhna: Vercel > Settings > Environment Variables mein dalna.
   Har nayi API ke liye ek naya api/<naam>.js bhi banana hoga (server side). */
window.FS_EXTRA = {
  location: { enabled: false, url: '/api/location' },   // location / maps / geocoding
  schemes:  { enabled: false, url: '/api/schemes' },    // government schemes
  soil:     { enabled: false, url: '/api/soil' },       // soil / land data (optional)
  other1:   { enabled: false, url: '/api/other1' },     // extra slot
  other2:   { enabled: false, url: '/api/other2' }      // extra slot
};
