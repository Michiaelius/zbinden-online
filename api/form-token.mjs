/** GET /api/form-token : jeton signé et daté pour les formulaires (voir api/_guard.mjs). */
import { issueToken, tooMany } from './_guard.mjs';

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  if (!process.env.RESEND_API_KEY) { res.status(500).json({ error: 'not configured' }); return; }
  if (tooMany(req, 'token', 30)) { res.status(429).json({ error: 'Too many requests' }); return; }
  res.status(200).json({ t: issueToken() });
}
