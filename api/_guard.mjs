/**
 * Protection anti-robots des formulaires (contact, website-entwurf, geo-preview). Aucun service tiers.
 *  - sameOrigin : la requête doit venir d'une page du site ;
 *  - jeton signé (api/form-token.mjs, demandé par js/form-guard.js) : sans JavaScript, pas d'envoi ;
 *  - limite par adresse IP (en mémoire, par instance : freine, ne garantit pas) ;
 *  - spamReasons : contenu suspect → la demande arrive marquée [Spam?], sans e-mail de confirmation
 *    et sans lancement automatique. Rien n'est supprimé sur la seule base du contenu.
 * La clé de signature est dérivée de RESEND_API_KEY : pas de nouvelle variable d'environnement.
 */
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const MAX_AGE = 3 * 60 * 60 * 1000;
export const MIN_AGE = 3000;

function sign(payload) {
  const key = createHmac('sha256', String(process.env.RESEND_API_KEY)).update('form-guard-v1').digest();
  return createHmac('sha256', key).update(payload).digest('base64url');
}

export function issueToken(now = Date.now()) {
  const p = `${now}.${randomBytes(9).toString('base64url')}`;
  return `${p}.${sign(p)}`;
}

/* Jetons déjà utilisés avec succès (mémoire de l'instance). */
const used = new Map();

/* Renvoie l'âge du jeton en ms, ou -1 s'il est absent, faux, expiré ou déjà utilisé. */
export function tokenAge(token, now = Date.now()) {
  const m = /^(\d{13}\.[\w-]{12})\.([\w-]{43})$/.exec(String(token || ''));
  if (!m) return -1;
  if (!timingSafeEqual(Buffer.from(sign(m[1])), Buffer.from(m[2]))) return -1;
  const age = now - Number(m[1].slice(0, 13));
  // Deux instances peuvent avoir quelques secondes d'écart d'horloge.
  if (age < -5000 || age > MAX_AGE || used.has(m[1])) return -1;
  return Math.max(0, age);
}

export function consumeToken(token, now = Date.now()) {
  used.forEach(function (t, k) { if (now - t > MAX_AGE) used.delete(k); });
  used.set(String(token).split('.').slice(0, 2).join('.'), now);
}

export function sameOrigin(req) {
  try { return new URL(req.headers.origin).host === req.headers.host; } catch (e) { return false; }
}

const hits = new Map();
export function tooMany(req, bucket, max, windowMs = 10 * 60 * 1000, now = Date.now()) {
  const ip = req.headers['x-real-ip'] || String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || '?';
  if (hits.size > 2000) hits.clear();
  const k = bucket + ':' + ip;
  const list = (hits.get(k) || []).filter(function (t) { return now - t < windowMs; });
  list.push(now);
  hits.set(k, list);
  return list.length > max;
}

/* d : { name, company, message } ; age : âge du jeton. Renvoie les raisons si le total atteint 2, sinon []. */
export function spamReasons(d, age) {
  const name = d.name || '', company = d.company || '', message = d.message || '';
  const out = [];
  let score = 0;
  const add = function (pts, why) { score += pts; out.push(why); };
  if (age < MIN_AGE) add(2, 'rempli en moins de 3 secondes');
  if ((message.match(/https?:\/\//gi) || []).length >= 2 || /<a\s|\[url/i.test(message)) add(2, 'plusieurs liens dans le message');
  if (/https?:\/\//i.test(name + ' ' + company)) add(2, 'lien dans le nom');
  // cyrillique, arabe, japonais, chinois
  if (/[Ѐ-ӿ؀-ۿ぀-ヿ一-鿿]/.test(name + company + message)) add(2, 'alphabet inhabituel');
  if ([name, company].some(function (s) { return /^\S{8,}$/.test(s) && (s.match(/[a-z][A-Z]/g) || []).length >= 3; })) add(2, 'nom au hasard');
  if (/^test\b/i.test(name)) add(1, 'nom « Test »');
  if (/^test\b/i.test(company)) add(1, 'entreprise « Test »');
  if ('name' in d && !message) add(1, 'message vide');
  return score >= 2 ? out : [];
}
