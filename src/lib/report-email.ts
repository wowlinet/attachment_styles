import { BUSINESS_DETAILS } from './product';

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

const guide = [
  ['Start with your attachment profile', 'See how your answers fit the four attachment patterns. Which one feels most familiar in your closest relationships?'],
  ['Notice a moment of tension', 'Think of a recent disagreement as you read about communication and compatibility. What did you need in that moment?'],
  ['Choose one small practice', 'In your growth plan, pick one thing to try in your next conversation.'],
];

export function buildReportEmail(link: URL) {
  const { supportEmail } = BUSINESS_DETAILS;
  const support = escapeHtml(supportEmail);
  const href = escapeHtml(link.href);
  const subject = 'Your personal attachment & relationship guide is ready';
  const preview = 'Open your private guide and save a PDF for later. No sign-in needed.';
  const welcome = 'Thank you for taking the time to reflect on your relationships. We’ve used your quiz responses to prepare a personal guide to how you connect, communicate, and build trust.';
  const save = 'To keep a copy, select “Download PDF” on the guide cover.';
  const privacy = 'Anyone with this link can open your guide. Save this email for later and avoid forwarding it.';

  const text = [
    'Attachment Styles', subject, welcome,
    'Open my guide', link.href, 'No sign-in needed. ' + save,
    'Where to begin',
    ...guide.map(([title, body], i) => `${i + 1}. ${title}\n${body}`),
    privacy, `Need help opening your report? Contact ${supportEmail}.`,
    'The Attachment Styles Team',
  ].join('\n\n');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${subject}</title>
  <style>
    @media only screen and (max-width:480px) {
      .outer { padding:0 !important }
      .body { padding:28px 22px !important }
      .title { font-size:32px !important; line-height:37px !important }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#eeefe8">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all">${preview}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#eeefe8">
    <tr><td class="outer" align="center" style="padding:32px 12px">
      <!--[if mso]><table role="presentation" width="600" cellspacing="0" cellpadding="0"><tr><td><![endif]-->
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#fffdf7"
        style="max-width:600px;border-radius:18px;overflow:hidden;color:#193e32;font-family:Arial,Helvetica,sans-serif">
        <tr><td align="center" bgcolor="#183d32" style="padding:21px;color:#faebd0;font:26px/32px Georgia,serif">
          Attachment Styles
        </td></tr>
        <tr><td class="body" align="center" style="padding:36px 32px 32px">
          <p style="margin:0 0 14px;color:#88592f;font:bold 11px/16px Arial,sans-serif;letter-spacing:2px">PRIVATE ASSESSMENT</p>
          <h1 class="title" style="margin:0;color:#193e32;font:normal 40px/45px Georgia,serif">Your relationship<br>guide is ready</h1>
          <p style="margin:18px 0 24px;color:#465c53;font:16px/25px Arial,sans-serif">${welcome}</p>
          <table role="presentation" align="center" cellspacing="0" cellpadding="0" border="0">
            <tr><td align="center" bgcolor="#235443" style="border-radius:30px;mso-padding-alt:16px 32px">
              <a href="${href}" style="display:inline-block;padding:16px 32px;color:#ffffff;text-decoration:none;font:bold 16px/20px Arial,sans-serif">Open my guide &nbsp; &#8594;</a>
            </td></tr>
          </table>
          <p style="margin:18px 0 0;font:14px/22px Arial,sans-serif;color:#51655b">No sign-in needed. ${save}</p>
        </td></tr>
        <tr><td class="body" style="padding:30px 32px 12px;border-top:1px solid #e4dfd1">
          <h2 style="margin:0 0 22px;color:#193e32;font:normal 26px/32px Georgia,serif">Where to begin</h2>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            ${guide.map(([title, body], i) => `<tr>
              <td width="44" valign="top" style="color:#996837;font:italic 21px/24px Georgia,serif">0${i + 1}</td>
              <td valign="top" style="padding-bottom:20px;font:15px/23px Arial,sans-serif;color:#465c53">
                <strong style="color:#193e32;font-size:16px">${title}</strong><br>${body}
              </td>
            </tr>`).join('')}
          </table>
        </td></tr>
        <tr><td class="body" bgcolor="#e6ede4" style="padding:24px 32px;font:14px/22px Arial,sans-serif;color:#385347">
          <p style="margin:0 0 12px">${privacy}</p>
          <p style="margin:0">If the button doesn’t work, <a href="${href}" style="color:#204c3c;text-decoration:underline">open your private link</a> or contact
          <a href="mailto:${support}" style="color:#204c3c;text-decoration:underline;overflow-wrap:anywhere;word-break:break-word">${support}</a>.</p>
        </td></tr>
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
    </td></tr>
  </table>
</body></html>`;

  return { subject, html, text };
}
