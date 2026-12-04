/**
 * The Sailing Circus – Cloudflare Worker (runs only for /api/* and /partner,
 * everything else is served directly from static assets).
 *
 * 1. GET /partner?for=<slug>  → personalised ticket ("ADMIT ONE — <Company>")
 *    - slug must be in partners.json (whitelist); text is inserted as escaped
 *      text via HTMLRewriter – never raw URL input.
 *    - personalised variants get `X-Robots-Tag: noindex`.
 * 2. POST /api/proposal → validates, checks honeypot + Turnstile, sends the
 *    request by email (Resend). JSON for fetch(), 303 redirect without JS.
 */
import partnersRaw from './partners.json';

export interface Env {
  ASSETS: Fetcher;
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  MAIL_TO?: string;
  MAIL_FROM?: string;
  /** "true" → also send a short confirmation to the requester */
  SEND_CONFIRMATION?: string;
}

const partners = partnersRaw as Record<string, string>;
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,59}$/;

function partnerName(slug: string | null): string | null {
  if (!slug || !SLUG_RE.test(slug)) return null;
  if (!Object.prototype.hasOwnProperty.call(partners, slug) || slug.startsWith('_')) return null;
  const name = partners[slug];
  return typeof name === 'string' && name.length > 0 && name.length <= 80 ? name : null;
}

const SECURITY_HEADERS: Record<string, string> = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'X-Frame-Options': 'DENY',
};

function withHeaders(res: Response, extra: Record<string, string> = {}): Response {
  const out = new Response(res.body, res);
  for (const [k, v] of Object.entries({ ...SECURITY_HEADERS, ...extra })) out.headers.set(k, v);
  return out;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/proposal') return handleProposal(request, env, url);

    if (/^\/(de\/)?partner\/?$/.test(url.pathname)) {
      return handlePartner(request, env, url);
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;

// ---------------------------------------------------------------------------
// /partner personalisation
// ---------------------------------------------------------------------------
async function handlePartner(request: Request, env: Env, url: URL): Promise<Response> {
  const slugParam = url.searchParams.get('for');
  const de = url.pathname.startsWith('/de/');
  const assetUrl = new URL(de ? '/de/partner/' : '/partner/', url.origin);
  const asset = await env.ASSETS.fetch(new Request(assetUrl, { headers: request.headers }));
  if (!slugParam) return withHeaders(asset);

  const name = partnerName(slugParam.toLowerCase());
  const extra = { 'X-Robots-Tag': 'noindex', 'Cache-Control': 'private, max-age=0' };
  if (!name || !asset.ok) return withHeaders(asset, extra);

  const slug = slugParam.toLowerCase();
  const rewritten = new HTMLRewriter()
    .on('[data-admit-name]', {
      element(el) {
        el.setInnerContent(name); // escaped as text
      },
    })
    .on('input[data-for-slug]', {
      element(el) {
        el.setAttribute('value', slug);
      },
    })
    .on('head', {
      element(el) {
        el.append('<meta name="robots" content="noindex">', { html: true });
      },
    })
    .transform(asset);
  return withHeaders(rewritten, extra);
}

// ---------------------------------------------------------------------------
// /api/proposal
// ---------------------------------------------------------------------------
const INTERESTS: Record<string, string> = {
  boats: 'Providing boats',
  gear: 'Gear & props',
  other: 'Something else',
};
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

type Result = { ok: true } | { ok: false; error: string; fields?: string[] };

function reply(
  request: Request,
  url: URL,
  status: number,
  body: Result,
  lang: 'en' | 'de' = 'en',
): Response {
  const wantsJson = (request.headers.get('Accept') ?? '').includes('application/json');
  if (wantsJson) {
    return withHeaders(
      new Response(JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
      }),
    );
  }
  const prefix = lang === 'de' ? '/de' : '';
  const target = `${prefix}${body.ok ? '/thank-you/' : '/thank-you/error/'}`;
  return withHeaders(Response.redirect(new URL(target, url.origin).href, 303));
}

const clean = (v: string | File | null, max: number) =>
  typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim().slice(0, max) : '';
const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, ' ');

async function handleProposal(request: Request, env: Env, url: URL): Promise<Response> {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
  }
  // same-origin only (browsers always send Origin on POST)
  const origin = request.headers.get('Origin');
  if (origin && origin !== url.origin)
    return reply(request, url, 403, { ok: false, error: 'origin' });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(request, url, 400, { ok: false, error: 'bad_request' });
  }

  const lang: 'en' | 'de' = clean(form.get('lang'), 5) === 'de' ? 'de' : 'en';

  // honeypot → pretend success, send nothing
  if (clean(form.get('website'), 200)) return reply(request, url, 200, { ok: true }, lang);

  const data = {
    name: oneLine(clean(form.get('name'), 120)),
    company: oneLine(clean(form.get('company'), 160)),
    email: oneLine(clean(form.get('email'), 200)),
    role: oneLine(clean(form.get('role'), 120)),
    interest: clean(form.get('interest'), 20),
    message: clean(form.get('message'), 3000),
    consent: clean(form.get('consent'), 10),
    consentVersion: oneLine(clean(form.get('consent_version'), 40)),
    consentText: oneLine(clean(form.get('consent_text'), 400)),
    lang,
    slug: clean(form.get('for'), 60).toLowerCase(),
  };

  const missing: string[] = [];
  if (!data.name) missing.push('name');
  if (!data.company) missing.push('company');
  if (!EMAIL_RE.test(data.email)) missing.push('email');
  if (data.consent !== 'yes') missing.push('consent');
  if (missing.length)
    return reply(request, url, 422, { ok: false, error: 'invalid', fields: missing }, lang);

  // Turnstile (only enforced when a secret is configured)
  if (env.TURNSTILE_SECRET_KEY) {
    const token = clean(form.get('cf-turnstile-response'), 2048);
    const ok = token && (await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, request));
    if (!ok) return reply(request, url, 400, { ok: false, error: 'turnstile' }, lang);
  }

  if (!env.RESEND_API_KEY) {
    return reply(request, url, 503, { ok: false, error: 'not_configured' }, lang);
  }

  const partner = partnerName(data.slug);
  const receivedAt = new Date().toISOString();
  const text = [
    'New proposal request via sailing-circus.at',
    '',
    `Name:      ${data.name}`,
    `Company:   ${data.company}`,
    `Email:     ${data.email}`,
    `Role:      ${data.role || '–'}`,
    `Interest:  ${INTERESTS[data.interest] ?? 'Not specified'}`,
    `Letter:    ${partner ? `${partner} (${data.slug})` : data.slug ? `unknown slug "${data.slug}"` : '–'}`,
    `Language:  ${data.lang}`,
    '',
    'Message:',
    data.message || '–',
    '',
    '— Consent record —',
    `Received:  ${receivedAt}`,
    `Version:   ${data.consentVersion || '–'}`,
    `Text:      "${data.consentText || '–'}"`,
    `Consent:   given (checkbox ticked)`,
  ].join('\n');

  const from = env.MAIL_FROM || 'The Sailing Circus <website@sailing-circus.at>';
  const to = env.MAIL_TO || 'contact@sailing-circus.at';

  const sent = await sendMail(env.RESEND_API_KEY, {
    from,
    to: [to],
    reply_to: data.email,
    subject: oneLine(`Proposal request: ${data.company} – ${data.name}`).slice(0, 200),
    text,
  });
  if (!sent) return reply(request, url, 502, { ok: false, error: 'send_failed' }, lang);

  if (env.SEND_CONFIRMATION === 'true') {
    const de = data.lang === 'de';
    await sendMail(env.RESEND_API_KEY, {
      from,
      to: [data.email],
      reply_to: to,
      subject: de
        ? 'Ihr Ticket ist gebucht – The Sailing Circus'
        : 'Your ticket is booked – The Sailing Circus',
      text: de
        ? `Hallo ${data.name},\n\ndanke für Ihr Interesse an The Sailing Circus! Wir melden uns in den nächsten Tagen mit dem vollständigen Partnerschafts-Proposal.\n\nMast- und Schotbruch\nManuel Schneider & die Truppe\nhttps://sailing-circus.at`
        : `Hi ${data.name},\n\nthanks for your interest in The Sailing Circus! We'll be in touch within a few days with the full partnership proposal.\n\nFair winds,\nManuel Schneider & the troupe\nhttps://sailing-circus.at`,
    });
  }

  return reply(request, url, 200, { ok: true }, lang);
}

async function verifyTurnstile(token: string, secret: string, request: Request): Promise<boolean> {
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) body.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    });
    const json = (await res.json()) as { success?: boolean };
    return json.success === true;
  } catch {
    return false;
  }
}

async function sendMail(
  apiKey: string,
  mail: { from: string; to: string[]; reply_to: string; subject: string; text: string },
): Promise<boolean> {
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(mail),
    });
    return res.ok;
  } catch {
    return false;
  }
}
