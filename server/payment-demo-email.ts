function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export function subscriptionConfirmationEmail({ plan, amount, invoice, invoiceUrl }: {
  plan: string;
  amount: string;
  invoice: string;
  invoiceUrl: string | null;
}) {
  const title = "Test subscription confirmed";
  const intro = "Stripe confirmed the payment for your Tax Velocity test subscription.";
  const sandboxNotice = "This was a sandbox payment. No real funds were charged.";
  const details = [
    ["Plan", plan],
    ["Amount paid in test mode", amount],
    ["Invoice", invoice],
  ];
  const rows = details.map(([label, value]) => `
    <tr>
      <th scope="row" width="33%" style="padding:10px 12px 10px 0;border-top:1px solid #dce7f1;text-align:left;vertical-align:top;">${label}</th>
      <td style="padding:10px 0;border-top:1px solid #dce7f1;overflow-wrap:anywhere;">${escapeHtml(value)}</td>
    </tr>`).join("");

  return {
    subject: "Tax Velocity subscription confirmed (test)",
    textContent: [title, intro, "", ...details.map(([label, value]) => `${label}: ${value}`),
      ...(invoiceUrl ? ["", `View invoice: ${invoiceUrl}`] : []), "", sandboxNotice].join("\n"),
    htmlContent: `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;background:#edf3f8;color:#172d44;font:16px/1.5 Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;border:1px solid #d5e2ee;border-top:5px solid #0078c8;background:#fff;">
    <tr><td style="padding:24px;">
      <img src="https://taxvelocity.ai/assets/logos/tax-velocity-wordmark.png" width="180" height="40" alt="Tax Velocity" style="display:block;margin:0 0 12px;border:0;">
      <h1 style="margin:0 0 8px;color:#024188;font-size:28px;line-height:1.2;">${title}</h1>
      <p style="margin:0 0 22px;color:#405971;">${intro}</p>
      <table aria-label="Subscription payment details" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:15px;">${rows}</table>
      ${invoiceUrl ? `<p style="margin:20px 0 0;"><a href="${escapeHtml(invoiceUrl)}" style="display:inline-block;padding:10px 18px;background:#024188;color:#fff;border-radius:6px;text-decoration:none;font-weight:bold;">View invoice</a></p>` : ""}
    </td></tr>
    <tr><td style="padding:15px 24px;border-top:1px solid #dce7f1;color:#405971;font-size:14px;">${sandboxNotice}</td></tr>
  </table>
</body>
</html>`,
  };
}
