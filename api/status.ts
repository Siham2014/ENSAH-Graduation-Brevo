import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const apiKey = process.env.BREVO_API_KEY;
  const listId = process.env.BREVO_LIST_ID;
  const senderEmail = process.env.BREVO_SENDER_EMAIL || 'Non configuré';

  if (!apiKey) {
    return res.status(200).json({
      configured: false,
      message: 'BREVO_API_KEY non définie sur le serveur Vercel/Local',
      listId: listId || null,
      senderEmail,
    });
  }

  try {
    // Vérification de la validité de la clé auprès de Brevo (/v3/account)
    const resp = await fetch('https://api.brevo.com/v3/account', {
      headers: {
        'Accept': 'application/json',
        'api-key': apiKey,
      },
    });

    if (resp.ok) {
      const accountData = await resp.json();
      return res.status(200).json({
        configured: true,
        valid: true,
        accountEmail: accountData.email,
        companyName: accountData.companyName,
        plan: accountData.plan?.[0]?.type || 'Free',
        listId: listId || null,
        senderEmail,
      });
    } else {
      const err = await resp.json().catch(() => ({}));
      return res.status(200).json({
        configured: true,
        valid: false,
        message: 'Clé API fournie rejetée par Brevo',
        details: err,
      });
    }
  } catch (e: any) {
    return res.status(500).json({
      configured: true,
      valid: false,
      error: e.message,
    });
  }
}
