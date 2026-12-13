import { getSettingsMap, json, type Env } from './_auth';
import { SITE } from '../../src/config/site';

const BOT_UA_RE =
  /bot|crawl|spider|slurp|curl|wget|python|httpx|axios|go-http|java\/|node-fetch|undici|headless|phantom|playwright|puppeteer|selenium|lighthouse|pingdom|uptime|checker|scraper/i;

function escHtml(s: string): string {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const ua = context.request.headers.get('User-Agent') || '';
    const origin = context.request.headers.get('Origin') || context.request.headers.get('Referer') || '';
    if (!ua || BOT_UA_RE.test(ua) || !/^https:\/\/(www\.)?clearbillofsale\.com(\/|$)/i.test(origin)) {
      return json({ ok: false, error: 'Invalid request origin.' }, 403);
    }

    const body = (await context.request.json().catch(() => ({}))) as {
      email?: string;
      stateCode?: string;
      docType?: string;
      shareUrl?: string;
    };

    const email = String(body.email || '').trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 160) {
      return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
    }

    const stateCode = String(body.stateCode || 'US').trim().toUpperCase().slice(0, 8);
    const docType = String(body.docType || 'Vehicle Bill of Sale').trim().slice(0, 60);
    const rawShare = String(body.shareUrl || `${SITE.url}/builder/`).trim();
    const safeShareUrl = rawShare.startsWith(`${SITE.url}/`) ? rawShare : `${SITE.url}/builder/`;

    const settings = context.env.DB ? await getSettingsMap(context.env.DB) : {};
    const apiKey = (settings.resend_api_key_override || '').trim() || context.env.RESEND_API_KEY || '';
    if (!apiKey) {
      return json({ ok: false, error: 'Email backup is temporarily unavailable.' }, 503);
    }
    const from = (settings.resend_from || '').trim() || `${SITE.name} <${SITE.email}>`;
    const checkoutUrl = (settings.checkout_url || '').trim() || `${SITE.url}/builder/`;

    let affHtml = '';
    try {
      const affs = JSON.parse(settings.affiliates_json || '[]') as Array<{
        slug?: string;
        name?: string;
        enabled?: boolean;
        url?: string;
        desc?: string;
      }>;
      const activeAff = affs.find((a) => a && a.enabled && a.url && a.slug);
      if (activeAff) {
        const goUrl = `${SITE.url}/api/go?p=${encodeURIComponent(activeAff.slug!)}&from=email_backup`;
        affHtml = `<div style="margin-top:16px;padding:12px 14px;border:1px solid #fde68a;border-radius:10px;background:#fffbeb;">
          <p style="margin:0;font-size:12px;color:#78350f;"><strong>Before Handing Over Cash or Keys:</strong> <a href="${goUrl}" style="color:#b45309;font-weight:700;">${escHtml(activeAff.name || 'Verify VIN & Lien History')} →</a>${activeAff.desc ? ` — ${escHtml(activeAff.desc)}` : ''}</p>
        </div>`;
      }
    } catch {}

    let alreadyPaid = false;
    if (context.env.DB) {
      try {
        const existingOrder = await context.env.DB.prepare('SELECT id FROM orders WHERE LOWER(email) = ? LIMIT 1')
          .bind(email)
          .first<{ id: number }>();
        alreadyPaid = Boolean(existingOrder);
      } catch {}
    }

    const immediateHtml = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#0f2537;background:#ffffff;border:1px solid #e5dfd3;border-radius:14px;">
      <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#b45309;">ClearBillOfSale Backup</p>
      <h2 style="margin:8px 0 6px;font-size:20px;color:#0f2537;">Your ${escHtml(stateCode)} ${escHtml(docType)} Draft Link &amp; Closing Checklist</h2>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#4b5e6f;">
        Open this private serverless link on your phone or laptop on closing day to review, edit, or print your ${escHtml(stateCode)} Bill of Sale PDF.
      </p>
      <div style="margin:18px 0;">
        <a href="${escHtml(safeShareUrl)}" style="display:inline-block;background:#0f2537;color:#ffffff;text-decoration:none;font-size:14px;font-weight:700;padding:12px 20px;border-radius:10px;margin-right:8px;">Open Saved Draft →</a>
        <a href="${SITE.url}/builder/?state=${encodeURIComponent(stateCode)}" style="display:inline-block;background:#faf8f4;color:#0f2537;text-decoration:none;font-size:13px;font-weight:600;padding:12px 16px;border-radius:10px;border:1px solid #d6cfc2;">Back to Builder</a>
      </div>
      <div style="margin-top:18px;padding:16px;background:#faf8f4;border:1px solid #e5dfd3;border-radius:10px;">
        <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#0f2537;">Private-Party Closing Checklist (${escHtml(stateCode)})</p>
        <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.65;color:#334155;">
          <li><strong>Verify the 17-digit VIN:</strong> Match the windshield plate, door jamb sticker, and Certificate of Title character-for-character.</li>
          <li><strong>Notary &amp; Odometer check:</strong> 2011+ vehicles require a Federal Odometer Disclosure; LA, MD, MT, NE, OH &amp; WV require notarization.</li>
          <li><strong>Protect against post-sale tickets:</strong> Record the exact time of sale, remove your plates where required, and file your state’s online Release of Liability the same day.</li>
        </ul>
      </div>
      ${affHtml}
      ${alreadyPaid ? '' : `<div style="margin-top:18px;padding-top:16px;border-top:1px solid #e5dfd3;">
        <p style="margin:0 0 10px;font-size:13px;color:#334155;line-height:1.55;">
          Ready to hand over a clean, DMV-ready copy with zero <strong>DRAFT</strong> watermark? Unlock the <strong>Pro Dual-Copy PDF Pack</strong> (Clean Buyer + Seller copies, Notary block, EN/ES, all 50 states) for <strong>${SITE.priceDisplay} one-time</strong> — zero $39/mo subscription.
        </p>
        <a href="${escHtml(checkoutUrl)}" style="font-size:13px;font-weight:700;color:#b45309;text-decoration:underline;">Unlock Pro Dual-Copy PDF (${SITE.priceDisplay} One-Time) →</a>
      </div>`}
      <p style="margin:20px 0 0;font-size:11px;color:#94a3b8;">100% browser-local PDF generator — your buyer/seller names and VIN are never stored on our servers.</p>
    </div>`;

    const r1 = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [email],
        subject: `Your ${stateCode} ${docType} Link & Closing Checklist — ClearBillOfSale`,
        html: immediateHtml,
      }),
    });
    const d1 = (await r1.json().catch(() => ({}))) as Record<string, any>;
    if (!r1.ok) {
      return json({ ok: false, error: d1.message || `Email service returned HTTP ${r1.status}` }, 502);
    }

    if (!alreadyPaid) {
      const followupAt = new Date(Date.now() + 24 * 3600 * 1000).toISOString();
      const followupHtml = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#0f2537;background:#ffffff;border:1px solid #e5dfd3;border-radius:14px;">
        <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#b45309;">Closing Day Reminder</p>
        <h2 style="margin:8px 0 10px;font-size:19px;color:#0f2537;">Printing your ${escHtml(stateCode)} ${escHtml(docType)} today?</h2>
        <p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#4b5e6f;">
          Your private draft link is still ready whenever you need to print clean copies for signing. Unlock the watermark-free <strong>Buyer + Seller Dual-Copy PDF Pack</strong> for <strong>${SITE.priceDisplay} one-time</strong> (no $39/mo subscription).
        </p>
        <div style="margin:18px 0;">
          <a href="${escHtml(safeShareUrl)}" style="display:inline-block;background:#0f2537;color:#ffffff;text-decoration:none;font-size:14px;font-weight:700;padding:12px 20px;border-radius:10px;margin-right:8px;">Resume Saved Draft →</a>
          <a href="${escHtml(checkoutUrl)}" style="display:inline-block;background:#b45309;color:#ffffff;text-decoration:none;font-size:14px;font-weight:700;padding:12px 18px;border-radius:10px;">Unlock Clean PDF (${SITE.priceDisplay})</a>
        </div>
        <p style="margin:18px 0 0;font-size:11px;color:#94a3b8;">One-time reminder triggered by your draft backup request on clearbillofsale.com.</p>
      </div>`;
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from,
          to: [email],
          subject: `Ready for signing day? Your ${stateCode} Bill of Sale draft`,
          html: followupHtml,
          scheduled_at: followupAt,
        }),
      }).catch(() => {});
    }

    if (context.env.DB) {
      try {
        await context.env.DB.prepare(
          'INSERT INTO email_leads (email, state_code, doc_type, share_url) VALUES (?, ?, ?, ?)'
        )
          .bind(email, stateCode, docType, safeShareUrl.slice(0, 400))
          .run();
      } catch {}
    }

    return json({ ok: true, id: d1.id || '' });
  } catch (err: any) {
    return json({ ok: false, error: err?.message || 'Unexpected email error.' }, 500);
  }
};
