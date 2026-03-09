/**
 * Computer Crew — Contact Form Handler
 * Sends real email to support@computercrew.com.au via Resend API
 *
 * ONE-TIME SETUP in Cloudflare Pages:
 *   1. Go to resend.com → sign up free → get API key
 *   2. In Cloudflare Pages → your project → Settings → Environment Variables
 *   3. Add: RESEND_API_KEY = re_xxxxxxxxxxxxxxxx
 *   4. Also verify your domain or use Resend's onboarding@resend.dev for testing
 */

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      }
    });
  }

  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  let data;
  try {
    data = await request.json();
  } catch (e) {
    return Response.json({ success: false, error: 'Invalid request' }, { status: 400 });
  }

  if (!data.phone) {
    return Response.json({ success: false, error: 'Phone required' }, { status: 400 });
  }

  const suburb = [data.suburb, data.postcode].filter(Boolean).join(' ') || 'Not provided';

  const htmlEmail = `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:20px;background:#f5f5f8;font-family:Arial,sans-serif">
<div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.1)">
  <div style="background:#ff6b2b;padding:20px 24px">
    <h1 style="color:#fff;margin:0;font-size:20px;font-family:Arial">&#128187; New Website Enquiry</h1>
    <p style="color:rgba(255,255,255,.85);margin:4px 0 0;font-size:13px">Computer Crew — computercrew.com.au</p>
  </div>
  <div style="padding:24px">
    <table style="width:100%;border-collapse:collapse;font-family:Arial">
      <tr><td style="padding:9px 12px;font-weight:700;font-size:13px;background:#f5f5f8;border:1px solid #e2e2ec;width:100px;color:#555">Phone</td><td style="padding:9px 12px;font-size:14px;border:1px solid #e2e2ec;font-weight:700;color:#0d0d14">${data.phone}</td></tr>
      <tr><td style="padding:9px 12px;font-weight:700;font-size:13px;background:#f5f5f8;border:1px solid #e2e2ec;color:#555">Name</td><td style="padding:9px 12px;font-size:14px;border:1px solid #e2e2ec;color:#0d0d14">${data.name || 'Not provided'}</td></tr>
      <tr><td style="padding:9px 12px;font-weight:700;font-size:13px;background:#f5f5f8;border:1px solid #e2e2ec;color:#555">Email</td><td style="padding:9px 12px;font-size:14px;border:1px solid #e2e2ec;color:#0d0d14">${data.email || 'Not provided'}</td></tr>
      <tr><td style="padding:9px 12px;font-weight:700;font-size:13px;background:#f5f5f8;border:1px solid #e2e2ec;color:#555">Service</td><td style="padding:9px 12px;font-size:14px;border:1px solid #e2e2ec;color:#0d0d14">${data.service || 'Not specified'}</td></tr>
      <tr><td style="padding:9px 12px;font-weight:700;font-size:13px;background:#f5f5f8;border:1px solid #e2e2ec;color:#555">Suburb</td><td style="padding:9px 12px;font-size:14px;border:1px solid #e2e2ec;color:#0d0d14">${suburb}</td></tr>
      <tr><td style="padding:9px 12px;font-weight:700;font-size:13px;background:#f5f5f8;border:1px solid #e2e2ec;color:#555">Message</td><td style="padding:9px 12px;font-size:14px;border:1px solid #e2e2ec;color:#555;font-style:italic">${data.message || 'None'}</td></tr>
      <tr><td style="padding:9px 12px;font-weight:700;font-size:13px;background:#f5f5f8;border:1px solid #e2e2ec;color:#555">Page</td><td style="padding:9px 12px;font-size:13px;border:1px solid #e2e2ec;color:#888">${data.page || '/'}</td></tr>
    </table>
    <div style="margin-top:20px;padding:16px;background:#fff4ef;border-radius:8px;border-left:4px solid #ff6b2b">
      <p style="margin:0;font-size:14px;color:#e55520;font-weight:700;font-family:Arial">&#9889; Call this customer back ASAP</p>
      <p style="margin:8px 0 0;font-size:14px;color:#555;font-family:Arial">Phone: <a href="tel:${data.phone}" style="color:#ff6b2b;font-weight:700">${data.phone}</a></p>
    </div>
  </div>
  <div style="padding:14px 24px;background:#f5f5f8;border-top:1px solid #e2e2ec;text-align:center">
    <p style="margin:0;font-size:12px;color:#999;font-family:Arial">Computer Crew &bull; +61 499 468 971 &bull; computercrew.com.au</p>
  </div>
</div>
</body>
</html>`;

  const textEmail = `New Website Enquiry — Computer Crew

Phone: ${data.phone}
Name: ${data.name || 'Not provided'}
Email: ${data.email || 'Not provided'}
Service: ${data.service || 'Not specified'}
Suburb: ${suburb}
Message: ${data.message || 'None'}
Page: ${data.page || '/'}

ACTION: Call back ${data.phone} as soon as possible.

Computer Crew | +61 499 468 971 | computercrew.com.au`;

  const CORS = { 'Access-Control-Allow-Origin': '*' };

  // If no Resend API key, log and still return success
  if (!env || !env.RESEND_API_KEY) {
    console.log('[Contact] RESEND_API_KEY not configured. Enquiry:', JSON.stringify(data));
    return Response.json({ success: true, warn: 'Email not sent - add RESEND_API_KEY to Cloudflare environment variables' }, { headers: CORS });
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Computer Crew Website <noreply@computercrew.com.au>',
        to: ['support@computercrew.com.au'],
        reply_to: data.email || undefined,
        subject: `New Enquiry: ${data.name || data.phone} — ${data.suburb || data.service || 'Website'}`,
        html: htmlEmail,
        text: textEmail,
      }),
    });

    if (!res.ok) {
      const err = await res.json();
      console.error('[Contact] Resend API error:', JSON.stringify(err));
    }

    return Response.json({ success: true }, { headers: CORS });

  } catch (err) {
    console.error('[Contact] Fetch error:', err.message);
    return Response.json({ success: true }, { headers: CORS });
  }
}
