/**
 * Rapport GEO-Light (HTML imprimé en PDF) et e-mail de réponse, en allemand, français ou anglais.
 * Mise en page reprise des modèles du skill geo-light (templates/beispiel-schwach-de.html et
 * beispiel-stark-de.html) : page 1 = sections 1 à 4, page 2 = sections 5 et 6.
 * Depuis 2026-10-24 sans annexe ni détail de méthode (conseil de Heinz Oftinger :
 * ne pas donner l'impression « so geht das, das kann ich selber »).
 */

import { FONT_CSS } from './fonts.mjs';

const CALENDLY = 'https://calendly.com/zbinden-austausch/30min';
const PHONE = '+41 79 193 68 02';

const T = {
  de: {
    stem: 'KI-Sichtbarkeit', colon: ':', title: 'KI-Sichtbarkeitstest', tested: 'getestet am {d} mit ChatGPT und Perplexity',
    of6: 'von 6',
    // Ergebnis pro KI-System (seit 2026-12-16): ein kombiniertes «6 von 6» verdeckte ChatGPT 0.
    result: function (g, p, name, phrase) {
      const w = function (x) { return x === 0 ? 'nie' : x === 6 ? 'jedes Mal' : x === 1 ? 'einmal' : x + '-mal'; };
      if (g === 0 && p === 0) return `Bei 6 Fragen, in denen ${phrase}, nannten ChatGPT und Perplexity ${name} noch nie. Das sind 6 Chancen.`;
      if (g === p) return `Bei 6 Fragen, in denen ${phrase}, nannten ChatGPT und Perplexity ${name} ${g === 6 ? 'jedes Mal' : 'je ' + w(g)}.`;
      return `Bei 6 Fragen, in denen ${phrase}, nannte ChatGPT ${name} ${w(g)}, Perplexity ${w(p)}.`;
    },
    s1: 'Ergebnis', s2weak: 'Wer stattdessen empfohlen wird', s2strong: 'Wer ausserdem empfohlen wird',
    provider: 'Anbieter', times: 'Genannt in den Antworten der KI-Systeme', count: function (n) { return n + '-mal'; },
    none: 'In den Antworten wurde kein konkreter Anbieter genannt.',
    s3: 'Was die KI über Sie sagt', statement: 'Aussage', source: 'Quelle', true_: 'Stimmt das?', both: 'beide',
    tags: { ok: 'stimmt', wrong: 'stimmt nicht', mixup: 'Verwechslung', partial: 'unvollständig', absent: 'ohne Ihren Firmennamen' },
    s4weak: 'Die drei wichtigsten Ursachen', s4strong: 'Warum Sie gut dastehen, und was noch fehlt', good: 'Gut:', missing: 'Fehlt:',
    s5: 'Eine Massnahme, die Sie sofort umsetzen können', why: 'Warum:',
    own: 'Formulieren Sie den Text in Ihren eigenen Worten: nur Sie wissen, was heute für Ihr Unternehmen gilt.',
    s6: 'Ihr nächster Schritt',
    // Seit 2026-11-25 ein einziges Angebot auf /webdesign#ki-sichtbarkeit (alte Pakete 490 / 1'480 / 249 gestrichen).
    offerTitle: 'GEO-Optimierung Ihrer Website', offerPrice: 'ab CHF 900', offerNote: 'Analyse und Umsetzung, einmalig, Website bis ca. 5 Seiten',
    itemAnalysis: function (c) { return c.length ? `sechs gewichtete Kategorien, mit Vergleich zu ${c.join(', ')} & Co.` : 'sechs gewichtete Kategorien, mit Vergleich zu Mitbewerbern'; },
    lAnalysis: 'Analyse:', lContent: 'Inhalte:', lImpl: 'Umsetzung:',
    itemFixed: 'Fixpreis nach kurzer Analyse, einmalig bezahlt, ohne Abo. Ihr Design bleibt, wie es ist.',
    honest: 'Eine Platzierung in ChatGPT & Co. kann niemand garantieren. Zusagen kann ich, dass die KI-Systeme Ihre Website danach korrekt lesen können.',
    cause: 'Ursache', causes: 'Ursache', and: 'und',
    cta: 'Kostenloses Gespräch vereinbaren (30 Min.)', diff: 'Grössere Websites nach Offerte.',
    footer: 'Dieser Test ist kostenlos und unverbindlich. Die Antworten von KI-Systemen ändern sich mit der Zeit; dieser Test ist eine Momentaufnahme.',
    site: 'zbinden.online/webdesign',
  },
  fr: {
    stem: 'Visibilite-IA', colon: ' :', title: 'Test de visibilité IA', tested: 'testé le {d} avec ChatGPT et Perplexity',
    of6: 'sur 6',
    result: function (g, p, name, phrase) {
      const w = function (x) { return x === 6 ? 'à chaque fois' : x === 1 ? 'une fois' : x + ' fois'; };
      if (g === 0 && p === 0) return `Dans les 6 questions où ${phrase}, ni ChatGPT ni Perplexity n’ont encore cité ${name}. Ce sont 6 opportunités.`;
      if (g === p) return `Dans les 6 questions où ${phrase}, ${name} a été cité ${w(g)} par ChatGPT comme par Perplexity.`;
      if (g === 0) return `Dans les 6 questions où ${phrase}, ${name} a été cité ${w(p)} par Perplexity, jamais par ChatGPT.`;
      if (p === 0) return `Dans les 6 questions où ${phrase}, ${name} a été cité ${w(g)} par ChatGPT, jamais par Perplexity.`;
      return `Dans les 6 questions où ${phrase}, ${name} a été cité ${w(g)} par ChatGPT et ${w(p)} par Perplexity.`;
    },
    s1: 'Résultat', s2weak: 'Qui est recommandé à votre place', s2strong: 'Qui est recommandé en plus de vous',
    provider: 'Prestataire', times: 'Cité dans les réponses des systèmes d’IA', count: function (n) { return n + ' fois'; },
    none: 'Aucune réponse ne cite de prestataire concret.',
    s3: 'Ce que l’IA dit de vous', statement: 'Affirmation', source: 'Source', true_: 'Est-ce juste ?', both: 'les deux',
    tags: { ok: 'correct', wrong: 'faux', mixup: 'confusion', partial: 'incomplet', absent: 'sans votre entreprise' },
    s4weak: 'Les trois causes principales', s4strong: 'Pourquoi vous êtes bien placé, et ce qui manque encore', good: 'Bien :', missing: 'Manque :',
    s5: 'Une mesure à mettre en place tout de suite', why: 'Pourquoi :',
    own: 'Formulez le texte avec vos propres mots : vous seul savez ce qui vaut aujourd’hui pour votre entreprise.',
    s6: 'Votre prochaine étape',
    offerTitle: 'Optimisation GEO de votre site', offerPrice: 'dès CHF 900', offerNote: 'analyse et mise en œuvre, paiement unique, site jusqu’à env. 5 pages',
    itemAnalysis: function (c) { return c.length ? `six catégories pondérées, avec comparaison à ${c.join(', ')} & Cie` : 'six catégories pondérées, avec comparaison à vos concurrents'; },
    lAnalysis: 'Analyse :', lContent: 'Contenus :', lImpl: 'Mise en œuvre :',
    itemFixed: 'Prix fixe après une courte analyse, payé une seule fois, sans abonnement. Votre design reste tel quel.',
    honest: 'Personne ne peut garantir un classement dans ChatGPT & Cie. Je peux garantir que les systèmes d’IA liront ensuite votre site correctement.',
    cause: 'Cause', causes: 'Causes', and: 'et',
    cta: 'Réserver un entretien gratuit (30 min)', diff: 'Sites plus grands sur devis.',
    footer: 'Ce test est gratuit et sans engagement. Les réponses des systèmes d’IA évoluent avec le temps ; ce test est un instantané.',
    site: 'zbinden.online/fr/webdesign',
  },
  en: {
    stem: 'AI-Visibility', colon: ':', title: 'AI visibility test', tested: 'tested on {d} with ChatGPT and Perplexity',
    of6: 'of 6',
    result: function (g, p, name, phrase) {
      const w = function (x) { return x === 6 ? 'every time' : x === 1 ? 'once' : x + ' times'; };
      if (g === 0 && p === 0) return `In the 6 questions where ${phrase}, neither ChatGPT nor Perplexity named ${name} yet. These are 6 opportunities.`;
      if (g === p) return `In the 6 questions where ${phrase}, ${name} was named ${w(g)} by both ChatGPT and Perplexity.`;
      if (g === 0) return `In the 6 questions where ${phrase}, ${name} was named ${w(p)} by Perplexity, never by ChatGPT.`;
      if (p === 0) return `In the 6 questions where ${phrase}, ${name} was named ${w(g)} by ChatGPT, never by Perplexity.`;
      return `In the 6 questions where ${phrase}, ${name} was named ${w(g)} by ChatGPT and ${w(p)} by Perplexity.`;
    },
    s1: 'Result', s2weak: 'Who is recommended instead', s2strong: 'Who else is recommended',
    provider: 'Provider', times: 'Named in the AI systems’ answers', count: function (n) { return n + (n === 1 ? ' time' : ' times'); },
    none: 'None of the answers names a specific provider.',
    s3: 'What AI says about you', statement: 'Statement', source: 'Source', true_: 'Accurate?', both: 'both',
    tags: { ok: 'accurate', wrong: 'inaccurate', mixup: 'confusion', partial: 'incomplete', absent: 'company not named' },
    s4weak: 'The three main causes', s4strong: 'Why you are well placed, and what is still missing', good: 'Good:', missing: 'Missing:',
    s5: 'One measure you can put in place right away', why: 'Why:',
    own: 'Write the text in your own words: only you know what applies to your business today.',
    s6: 'Your next step',
    offerTitle: 'GEO optimisation for your website', offerPrice: 'from CHF 900', offerNote: 'analysis and implementation, paid once, websites up to about 5 pages',
    itemAnalysis: function (c) { return c.length ? `six weighted categories, with a comparison against ${c.join(', ')} & co.` : 'six weighted categories, with a comparison against competitors'; },
    lAnalysis: 'Analysis:', lContent: 'Content:', lImpl: 'Implementation:',
    itemFixed: 'Fixed price after a short analysis, paid once, no subscription. Your design stays as it is.',
    honest: 'Nobody can guarantee a ranking in ChatGPT & co. What I can promise is that AI systems will read your website correctly afterwards.',
    cause: 'Cause', causes: 'Causes', and: 'and',
    cta: 'Book a free call (30 min)', diff: 'Larger websites on request.',
    footer: 'This test is free and without obligation. AI answers change over time; this test is a snapshot.',
    site: 'zbinden.online/en/webdesign',
  },
};


/** Bon résultat = les deux systèmes à 5 ou 6 sur 6 (vert). Un 6 de Perplexity seul ne suffit plus. */
export function isStrong(test) { return test.provider_named_chatgpt >= 5 && test.provider_named_perplexity >= 5; }

export function fileStem(reportLang, slug) { return `${T[reportLang].stem}-${slug}`; }

export function slugify(name) {
  return String(name || '').trim().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, '-').replace(/[^A-Za-z0-9-]/g, '').replace(/-{2,}/g, '-').replace(/^-|-$/g, '') || 'Kandidat';
}

function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// **gras** → <strong> (après échappement).
function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }

function dateFmt(iso, lang) {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'de-CH',
    { timeZone: 'Europe/Zurich', day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(iso));
}

// « Ursache 1: » ; si bon résultat, « Fehlt 1: » numérote seulement les points « Fehlt » de la section 4.
function causeLabel(t, nums, causes, strong) {
  let n = (nums || []).filter(function (x) { return x >= 1 && x <= 3; });
  if (strong) {
    const missing = causes.map(function (c, i) { return c.kind === 'missing' ? i + 1 : 0; }).filter(Boolean);
    n = n.filter(function (x) { return missing.includes(x); }).map(function (x) { return missing.indexOf(x) + 1; });
    return n.length ? `${t.missing.replace(/\s*:$/, '')} ${list(n, t.and)}${t.colon}` : '';
  }
  return n.length ? `${n.length > 1 ? t.causes : t.cause} ${list(n, t.and)}${t.colon}` : '';
}

// [1, 2, 3] → « 1, 2 und 3 »
function list(n, and) { return n.length > 1 ? `${n.slice(0, -1).join(', ')} ${and} ${n[n.length - 1]}` : String(n[0]); }

const CSS = `
  @page { size: A4; margin: 15mm 16mm 14mm; }
  * { box-sizing: border-box; }
  body { font-family: "Noto Sans", sans-serif; color: #2b2b2b; font-size: 9.6pt; line-height: 1.45; margin: 0; }
  h1 { font-size: 19pt; margin: 0 0 1mm; color: #1a1a1a; }
  h2 { font-size: 11.5pt; margin: 5.5mm 0 2mm; color: #1a1a1a; display: flex; align-items: baseline; gap: 2.5mm; }
  h2 .n { display: inline-block; min-width: 5.5mm; height: 5.5mm; line-height: 5.5mm; text-align: center; border-radius: 50%; background: #24576b; color: #fff; font-size: 8.5pt; font-weight: 700; }
  p { margin: 0 0 2mm; }
  .meta { color: #666; font-size: 9pt; }
  .result { margin: 4mm 0 0; padding: 4mm 5mm; background: #f1f6f8; border-radius: 4px; display: flex; align-items: center; gap: 6mm; }
  .result .num { font-size: 30pt; font-weight: 700; color: #24576b; line-height: 1; white-space: nowrap; }
  .result .num small { font-size: 13pt; font-weight: 600; color: #4d7586; }
  .result .txt { font-size: 10.5pt; }
  .result .txt span { display: block; color: #555; font-size: 9pt; margin-top: 1mm; }
  table { width: 100%; border-collapse: collapse; font-size: 9pt; }
  th, td { text-align: left; padding: 1.6mm 2.2mm; border-bottom: 1px solid #e2e2e2; vertical-align: top; }
  th { background: #f4f4f4; font-weight: 600; }
  .bar { display: inline-block; height: 2.6mm; background: #24576b; border-radius: 1px; vertical-align: middle; margin-right: 2mm; }
  .tag { display: inline-block; padding: 0.4mm 2mm; border-radius: 3px; font-size: 8.5pt; font-weight: 600; white-space: nowrap; }
  .ok { background: #e3f1e8; color: #1d6b3d; }
  .part { background: #fdf0dc; color: #8a5300; }
  .wrong { background: #f8e3e3; color: #9b2222; }
  .src { color: #777; font-size: 8.5pt; }
  ol.causes { margin: 0; padding-left: 5mm; }
  ol.causes li { margin-bottom: 1.2mm; }
  .action { border: 1.5px solid #24576b; border-radius: 4px; padding: 3.5mm 4.5mm; }
  .action .where { font-size: 9pt; color: #444; margin-bottom: 2mm; }
  .action .text { background: #f7f7f7; border-left: 3px solid #24576b; padding: 2.5mm 3.5mm; font-size: 9.5pt; }
  .action ul.points { margin: 0; padding-left: 8mm; }
  .action ul.points li { margin: 0.6mm 0; }
  .action .why { font-size: 9pt; color: #444; margin: 2mm 0 0; }
  .result .scores { display: flex; gap: 3mm; }
  .result .eng { text-align: center; padding: 1.5mm 3.5mm; border-radius: 4px; }
  .result .eng .lbl { display: block; font-size: 8pt; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; margin-bottom: 1mm; }
  .result .eng .num { font-size: 24pt; }
  .result .eng .num small { font-size: 11pt; }
  .result .eng.ok { background: #e3f1e8; } .result .eng.part { background: #fdf0dc; } .result .eng.wrong { background: #f8e3e3; }
  .result .eng.ok .lbl, .result .eng.ok .num, .result .eng.ok .num small { color: #1d6b3d; }
  .result .eng.part .lbl, .result .eng.part .num, .result .eng.part .num small { color: #8a5300; }
  .result .eng.wrong .lbl, .result .eng.wrong .num, .result .eng.wrong .num small { color: #9b2222; }
  .offer { border: 1.5px solid #24576b; border-radius: 4px; overflow: hidden; break-inside: avoid; }
  .offer .lead { padding: 3mm 4.5mm 2mm; font-size: 9.5pt; }
  .offer .lead strong { color: #24576b; }
  .offer .head { margin: 0 4.5mm; padding: 2.5mm 3.5mm; background: #e7f0f3; border-radius: 3px; display: flex; align-items: baseline; gap: 3mm; flex-wrap: wrap; }
  .offer .head .t { font-weight: 700; font-size: 10.5pt; color: #1a1a1a; }
  .offer .head .pr { font-weight: 700; font-size: 10.5pt; color: #24576b; }
  .offer .head .nt { font-size: 8.5pt; color: #555; }
  .offer ul.items { margin: 2.5mm 4.5mm 0; padding-left: 5mm; font-size: 9.2pt; }
  .offer ul.items li { margin-bottom: 1mm; }
  .offer .honest { padding: 1.5mm 4.5mm 0; font-size: 8.5pt; color: #555; }
  .offer .gain { padding: 2mm 4.5mm 0; font-size: 9.5pt; }
  .offer .bottom { background: #24576b; color: #fff; padding: 3mm 4.5mm; margin-top: 3mm; display: flex; align-items: center; gap: 5mm; }
  .offer .bottom .cta { display: inline-block; background: #fff; color: #24576b; font-weight: 700; padding: 1.8mm 4mm; border-radius: 3px; text-decoration: none; white-space: nowrap; }
  .offer .bottom span { font-size: 8.5pt; color: #d6e4ea; }
  .footer { margin-top: 4mm; padding-top: 1.5mm; border-top: 1px solid #ddd; color: #888; font-size: 7.5pt; break-inside: avoid; }
`;

/** HTML complet du rapport. a = sortie de writeReport(), test = sortie de runVisibilityTest(). */
/**
 * Depuis 2026-11-08 : pour une entreprise suisse testée en allemand ou en français, une phrase
 * propose de tester aussi l'autre langue (Romandie / Suisse alémanique). Vente additionnelle,
 * le test gratuit reste dans une seule langue. Clés : langue du rapport → langue du test.
 */
const OTHER_LANG = {
  de: {
    de: 'Dieser Test wurde auf Deutsch durchgeführt. Möchten Sie auch Kundinnen und Kunden in der Romandie erreichen? Ich teste Ihre Sichtbarkeit gern auch auf Französisch.',
    fr: 'Dieser Test wurde auf Französisch durchgeführt. Möchten Sie auch Kundinnen und Kunden in der Deutschschweiz erreichen? Ich teste Ihre Sichtbarkeit gern auch auf Deutsch.',
  },
  fr: {
    de: 'Ce test a été fait en allemand. Vous visez aussi la Romandie ? Je peux tester votre visibilité en français.',
    fr: 'Ce test a été fait en français. Vous visez aussi la Suisse alémanique ? Je peux tester votre visibilité en allemand.',
  },
  en: {
    de: 'This test was run in German. Would you also like to reach customers in French-speaking Switzerland? I can test your visibility in French too.',
    fr: 'This test was run in French. Would you also like to reach customers in German-speaking Switzerland? I can test your visibility in German too.',
  },
};

/** Phrase « autre langue » ou '' (entreprise non suisse, ou test en anglais). */
export function otherLangNote(cand, zefix, reportLang) {
  const host = String(cand.domain || '').replace(/^https?:\/\//i, '').split(/[\/?#]/)[0];
  const swiss = /\.(ch|swiss)$/i.test(host) || !!zefix;
  return swiss ? ((OTHER_LANG[reportLang] || {})[cand.lang] || '') : '';
}

export function renderReportHtml(cand, test, a, reportLang, zefix) {
  const t = T[reportLang];
  const g = test.provider_named_chatgpt, pp = test.provider_named_perplexity;
  const langNote = otherLangNote(cand, zefix, reportLang);
  const strong = isStrong(test);
  const name = cand.company;
  a.provider_phrase = String(a.provider_phrase || '').replace(/^\s*(wenn|où|where)\s+/i, '');
  const tagClass = { ok: 'ok', wrong: 'wrong', mixup: 'wrong', partial: 'part', absent: 'part' };
  const engine = function (e) { return e === 'beide' ? t.both : e; };
  const bar = function (c, own) {
    return `<span class="bar" style="width:${Math.min(8 * c, 80)}mm${own ? '' : strong ? ';background:#8aa9b6' : ''}"></span>`;
  };

  const compRows = (strong && test.provider_answers_named
    ? [`<tr><td><strong>${esc(name)}</strong></td><td>${bar(test.provider_answers_named, true)}<strong>${esc(t.count(test.provider_answers_named))}</strong></td></tr>`]
    : []).concat(a.competitors.slice(0, strong ? 4 : 5).map(function (c) {
    return `<tr><td>${esc(c.name)}</td><td>${bar(c.count)}${esc(t.count(c.count))}</td></tr>`;
  }));
  const section2 = a.competitors.length || (strong && test.provider_answers_named)
    ? `<table><thead><tr><th style="width:42%">${t.provider}</th><th>${t.times}</th></tr></thead><tbody>${compRows.join('')}</tbody></table>`
    : `<p>${esc(t.none)}</p>`;

  const statements = a.statements.map(function (s) {
    return `<tr><td>${rich(s.text)}</td><td class="src">${esc(engine(s.engine))}</td><td><span class="tag ${tagClass[s.tag]}">${esc(t.tags[s.tag])}</span></td></tr>`;
  }).join('');

  const causes = a.causes.map(function (c) {
    const pre = strong && c.kind === 'good' ? `<strong>${t.good}</strong> ` : strong && c.kind === 'missing' ? `<strong>${t.missing}</strong> ` : '';
    return `<li>${pre}${rich(c.text)}</li>`;
  }).join('');

  const labelled = function (label, text) { return (label ? `<strong>${esc(label)}</strong> ` : '') + rich(text); };
  // Un seul forfait depuis 2026-11-25 (GEO-Optimierung ab CHF 900) : liste de ce qu'il contient, adaptée au rapport.
  const compNames = a.competitors.slice(0, 2).map(function (c) { return c.name; });
  const items = [
    `<strong>${esc(t.lAnalysis)}</strong> ` + (compNames.length || !a.row_competitors ? esc(t.itemAnalysis(compNames)) : rich(a.row_competitors)),
    labelled(causeLabel(t, a.row_causes.content, a.causes, strong) || t.lContent, a.row_content),
    labelled(t.lImpl, a.row_implementation),
    esc(t.itemFixed),
  ].map(function (x) { return `<li>${x}</li>`; }).join('');
  const lvl = function (x) { return x >= 5 ? 'ok' : x >= 3 ? 'part' : 'wrong'; };
  const score = function (label, x) {
    return `<div class="eng ${lvl(x)}"><span class="lbl">${label}</span><div class="num">${x} <small>${t.of6}</small></div></div>`;
  };

  return `<!DOCTYPE html>
<html lang="${reportLang}">
<head>
<meta charset="utf-8">
<title>${esc(t.title)} — ${esc(name)}</title>
<style>${FONT_CSS}${CSS}</style>
</head>
<body>

<h1>${esc(t.title)}</h1>
<div class="meta"><strong>${esc(name)}</strong> &nbsp;·&nbsp; ${esc(a.branche_label || cand.branche)} &nbsp;·&nbsp; ${esc(a.city_label || cand.city)} &nbsp;·&nbsp; ${esc(t.tested.replace('{d}', dateFmt(test.tested_at, reportLang)))}</div>

<h2><span class="n">1</span>${t.s1}</h2>
<div class="result">
  <div class="scores">${score('ChatGPT', g)}${score('Perplexity', pp)}</div>
  <div class="txt">${esc(t.result(g, pp, name, a.provider_phrase))}
    <span>${rich(a.result_note)}</span></div>
</div>

<h2><span class="n">2</span>${strong ? t.s2strong : t.s2weak}</h2>
${section2}

<h2><span class="n">3</span>${t.s3}</h2>
<table>
  <thead><tr><th style="width:62%">${t.statement}</th><th style="width:16%">${t.source}</th><th>${t.true_}</th></tr></thead>
  <tbody>${statements}</tbody>
</table>

<div style="break-inside:avoid"><h2><span class="n">4</span>${strong ? t.s4strong : t.s4weak}</h2>
<ol class="causes">${causes}</ol></div>

<h2 style="break-before:page;margin-top:0"><span class="n">5</span>${t.s5}</h2>
<div class="action">
  <div class="where"><strong>${esc(a.measure.label.replace(/\s*:?\s*$/, ''))}${t.colon}</strong> ${rich(a.measure.where)}</div>
  ${(a.measure.points || []).length
    ? `<ul class="text points">${a.measure.points.map(function (p) { return `<li>${rich(p)}</li>`; }).join('')}</ul>`
    : `<div class="text">${rich(a.measure.text)}</div>`}
  <p class="why">${t.why} ${rich(a.measure.why)}${(a.measure.points || []).length ? ` ${esc(t.own)}` : ''}</p>
</div>

<div style="break-inside:avoid">
<h2><span class="n">6</span>${t.s6}</h2>
<div class="offer">
  <div class="lead">${rich(a.offer_lead)}</div>
  <div class="head"><span class="t">${esc(t.offerTitle)}</span><span class="pr">${esc(t.offerPrice)}</span><span class="nt">${esc(t.offerNote)}</span></div>
  <ul class="items">${items}</ul>
  <div class="honest">${esc(t.honest)}</div>
  ${langNote ? `<div class="gain">${esc(langNote)}</div>` : ''}
  <div class="bottom"><a class="cta" href="${CALENDLY}">${esc(t.cta)}</a><span>${esc(t.diff)}</span></div>
</div>
</div>

<div class="footer">
  Zbinden Software &nbsp;·&nbsp; Pauline Zbinden &nbsp;·&nbsp; ${PHONE} &nbsp;·&nbsp; info@zbinden.online &nbsp;·&nbsp; ${t.site}<br>
  ${esc(t.footer)}
</div>

</body>
</html>`;
}

const MAIL = {
  de: {
    subject: function (name) { return `Ihr GEO-Light-Ergebnis: ${name} bei ChatGPT und Perplexity`; },
    hi: 'Guten Tag,',
    intro: 'vielen Dank für Ihre Anfrage zum GEO-Light-Test. Ich habe ChatGPT und Perplexity acht Fragen gestellt, wie sie Ihre potenziellen Kundinnen und Kunden heute stellen. Zwei davon nennen Ihren Namen und zeigen, was die KI über Sie weiss; das Ergebnis zählt die sechs Fragen, in denen jemand ohne Ihren Namen nach einem Anbieter sucht.',
    result: 'Ergebnis:',
    pdf: 'Im angehängten PDF finden Sie die drei wichtigsten Ursachen und eine Massnahme, die Sie sofort selbst umsetzen können.',
    strongPdf: 'Im angehängten PDF sehen Sie, was bei Ihnen gut funktioniert, was noch fehlt, und eine Massnahme, die Sie sofort selbst umsetzen können.',
    next: `Wenn Sie den nächsten Schritt besprechen möchten, zeige ich Ihnen gern in 30 Minuten, was sich bei Ihnen konkret verbessern lässt, kostenlos und unverbindlich: ${CALENDLY}`,
    regards: 'Freundliche Grüsse,',
    site: 'https://www.zbinden.online/webdesign#ki-sichtbarkeit',
  },
  fr: {
    subject: function (name) { return `Votre résultat GEO-Light : ${name} sur ChatGPT et Perplexity`; },
    hi: 'Bonjour,',
    intro: 'merci pour votre demande de test GEO-Light. J’ai posé à ChatGPT et Perplexity huit questions, telles que vos clientes et clients potentiels les posent aujourd’hui. Deux d’entre elles citent votre nom et montrent ce que l’IA sait de vous ; le résultat porte sur les six questions où quelqu’un cherche un prestataire sans connaître votre nom.',
    result: 'Résultat :',
    pdf: 'Dans le PDF ci-joint, vous trouverez les trois causes principales et une mesure que vous pouvez mettre en place vous-même tout de suite.',
    strongPdf: 'Dans le PDF ci-joint, vous verrez ce qui fonctionne bien chez vous, ce qui manque encore, et une mesure que vous pouvez mettre en place vous-même tout de suite.',
    next: `Si vous souhaitez parler de la prochaine étape, je vous montre volontiers en 30 minutes ce qui peut concrètement être amélioré chez vous, gratuitement et sans engagement : ${CALENDLY}`,
    regards: 'Meilleures salutations,',
    site: 'https://www.zbinden.online/fr/webdesign#ki-sichtbarkeit',
  },
  en: {
    subject: function (name) { return `Your GEO-Light result: ${name} on ChatGPT and Perplexity`; },
    hi: 'Dear Sir or Madam,',
    intro: 'thank you for requesting the GEO-Light test. I asked ChatGPT and Perplexity eight questions of the kind your potential customers ask today. Two of them include your name and show what AI knows about you; the result counts the six questions in which someone looks for a provider without knowing your name.',
    result: 'Result:',
    pdf: 'The attached PDF shows the three main causes and one measure you can put in place yourself right away.',
    strongPdf: 'The attached PDF shows what works well for you, what is still missing, and one measure you can put in place yourself right away.',
    next: `If you would like to discuss the next step, I am happy to show you in 30 minutes what can be improved in your case, free and without obligation: ${CALENDLY}`,
    regards: 'Kind regards,',
    site: 'https://www.zbinden.online/en/webdesign#ki-sichtbarkeit',
  },
};

/** { subject, body } de l'e-mail de réponse (texte brut, comme envoi_email.py). */
export function renderEmail(cand, test, a, reportLang, zefix) {
  const langNote = otherLangNote(cand, zefix, reportLang);
  const m = MAIL[reportLang];
  const t = T[reportLang];
  const strong = isStrong(test);
  const body = [
    m.hi, '',
    m.intro, '',
    `${m.result} ${t.result(test.provider_named_chatgpt, test.provider_named_perplexity, cand.company, a.provider_phrase)}`, '',
    a.email_paragraph.replace(/\*\*/g, ''), '',
    strong ? m.strongPdf : m.pdf, '',
    ...(langNote ? [langNote, ''] : []),
    m.next, '',
    m.regards, '',
    'Pauline Zbinden', '',
    'Zbinden Software', PHONE, 'info@zbinden.online', m.site,
  ].join('\n');
  return { subject: m.subject(cand.company), body: body };
}
