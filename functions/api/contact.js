// ─────────────────────────────────────────────────────────────
// Contact form email handler
// Uses Resend (resend.com) — free tier: 3,000 emails/month
//
// SETUP (one time):
//  1. Sign up at resend.com — it's free
//  2. Create an API key
//  3. In Cloudflare Pages → Settings → Environment Variables
//     add: RESEND_API_KEY = re_xxxxxxxxxxxx
//  4. Also verify computercrew.com.au domain in Resend dashboard
//
// Form still works without RESEND_API_KEY — just won't email
// ─────────────────────────────────────────────────────────────
export async function onRequest(c) {
  const { request: req, env } = c;
  const CORS = { 'Access-Control-Allow-Origin': '*' };

  if (req.method === 'OPTIONS') return new Response(null, {
    headers: { ...CORS, 'Access-Control-Allow-Methods': 'POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' }
  });
  if (req.method !== 'POST') return new Response('', { status: 405 });

  let d;
  try { d = await req.json(); } catch { return Response.json({ success: false }, { status: 400, headers: CORS }); }
  if (!d.phone) return Response.json({ success: false, error: 'Phone required' }, { status: 400, headers: CORS });

  const fields = [
    ['Phone',   d.phone],
    ['Name',    d.name    || 'Not provided'],
    ['Email',   d.email   || 'Not provided'],
    ['Service', d.service || 'Not specified'],
    ['Suburb',  d.suburb  || 'Not provided'],
    ['Message', d.message || 'None'],
    ['Page',    d.page    || '/'],
  ];

  const rows = fields.map(([k, v]) =>
    `<tr><td style="padding:9px 14px;background:#f5f5f8;border:1px solid #e2e2ec;font-weight:700;font-size:13px;width:90px;font-family:Arial,sans-serif">${k}</td>` +
    `<td style="padding:9px 14px;border:1px solid #e2e2ec;font-size:14px;font-family:Arial,sans-serif;color:#111">${String(v).replace(/</g,'&lt;')}</td></tr>`
  ).join('');

  const html = `<!DOCTYPE html><html><body style="margin:0;padding:24px;background:#f5f5f8">
<div style="max-width:500px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,.1)">
  <div style="background:#ff6b2b;padding:18px 22px">
    <h1 style="color:#fff;margin:0;font-size:19px;font-family:Arial,sans-serif">&#128187; New Website Enquiry</h1>
    <p style="color:rgba(255,255,255,.8);margin:4px 0 0;font-size:12px;font-family:Arial,sans-serif">Computer Crew — computercrew.com.au</p>
  </div>
  <div style="padding:22px">
    <table style="width:100%;border-collapse:collapse">${rows}</table>
    <div style="margin-top:18px;padding:14px;background:#fff4ef;border-radius:8px;border-left:4px solid #ff6b2b">
      <p style="margin:0;font-size:14px;color:#e55520;font-weight:700;font-family:Arial,sans-serif">&#9889; Call this customer back ASAP</p>
      <p style="margin:6px 0 0;font-size:14px;color:#555;font-family:Arial,sans-serif">Phone: <strong>${d.phone}</strong></p>
    </div>
  </div>
</div></body></html>`;

  if (env?.RESEND_API_KEY) {
    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: 'Computer Crew Website <noreply@computercrew.com.au>',
          to: ['support@computercrew.com.au'],
          reply_to: d.email || undefined,
          subject: `New Enquiry: ${d.name || d.phone} — ${d.suburb || d.service || 'Website'}`,
          html,
          text: fields.map(([k, v]) => `${k}: ${v}`).join('\n'),
        }),
      });
    } catch (e) { console.error('Email send error:', e.message); }
  } else {
    console.log('RESEND_API_KEY not set. Enquiry logged:', JSON.stringify(d));
  }

  return Response.json({ success: true }, { headers: CORS });
}
