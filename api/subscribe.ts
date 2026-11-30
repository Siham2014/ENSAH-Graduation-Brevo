import type { VercelRequest, VercelResponse } from '@vercel/node';

interface SubscribeBody {
  firstName: string;
  lastName: string;
  email: string;
  filiere: string;
  productName?: string;
  productPrice?: number;
  personalisationText?: string;
  consentMarketing?: boolean;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Méthode non autorisée. Seul POST est accepté.',
    });
  }

  try {
    const {
      firstName,
      lastName,
      email,
      filiere,
      productName = 'Tenue complète : toge, toque et écharpe',
      productPrice = 50,
      personalisationText,
      consentMarketing = false,
    } = req.body as SubscribeBody;

    // 1. Validation obligatoire des champs
    if (!firstName?.trim() || !lastName?.trim() || !email?.trim() || !filiere?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Le prénom, le nom, l\'adresse e-mail et la filière sont obligatoires.',
      });
    }

    // 2. Vérification obligatoire du consentement côté backend
    if (!consentMarketing) {
      return res.status(400).json({
        success: false,
        message: 'Pour participer à notre expérience pédagogique et recevoir les e-mails de démonstration, veuillez donner votre accord.',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Format d\'adresse e-mail invalide.',
      });
    }

    const apiKey = process.env.BREVO_API_KEY;
    const rawListId = process.env.BREVO_LIST_ID || '3';

    // Si la clé API n'est pas encore enregistrée sur Vercel
    if (!apiKey) {
      return res.status(503).json({
        success: false,
        configured: false,
        message: 'Clé API Brevo non configurée sur le serveur. La synchronisation ne peut pas aboutir.',
      });
    }

    // Liste réelle 3
    const listIds: number[] = [];
    if (rawListId && !isNaN(Number(rawListId))) {
      listIds.push(Number(rawListId));
    }

    const cleanFirst = firstName.trim();
    const cleanLast = lastName.trim();
    const cleanFiliere = filiere.trim();
    const finalPersonalisation =
      personalisationText?.trim() || `Ing. ${cleanFirst} ${cleanLast} — ENSAH — ${cleanFiliere} — 2027`;

    // Attributs exacts Brevo
    const contactAttributes: Record<string, any> = {
      NOM: cleanLast,
      PRENOM: cleanFirst,
      FILIERE: cleanFiliere,
      PRODUIT: productName,
      PRIX: Number(productPrice) || 50,
      PERSONNALISATION: finalPersonalisation,
      PROMOTION: 2027,
      SOURCE: 'Graduation Store',
      OPT_IN: true,
    };

    const contactPayload: Record<string, any> = {
      email: email.trim().toLowerCase(),
      attributes: contactAttributes,
      updateEnabled: true,
    };

    if (listIds.length > 0) {
      contactPayload.listIds = listIds;
    }

    // Appel direct sécurisé vers Brevo REST API v3
    const brevoResponse = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify(contactPayload),
    });

    const brevoData = await brevoResponse.json().catch(() => ({}));

    if (brevoResponse.status === 201 || brevoResponse.status === 204) {
      return res.status(200).json({
        success: true,
        status: brevoResponse.status === 201 ? 'created' : 'updated',
        message: 'Félicitations, futur ingénieur ! Votre réservation simulée a bien été enregistrée.',
      });
    }

    // Gestion du cas de doublon dans Brevo
    if (brevoData && brevoData.code === 'duplicate_parameter') {
      const updateResponse = await fetch(
        `https://api.brevo.com/v3/contacts/${encodeURIComponent(email.trim().toLowerCase())}`,
        {
          method: 'PUT',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'api-key': apiKey,
          },
          body: JSON.stringify({
            attributes: contactAttributes,
            listIds: listIds.length > 0 ? listIds : undefined,
          }),
        }
      );

      if (updateResponse.status === 204 || updateResponse.status === 200) {
        return res.status(200).json({
          success: true,
          status: 'updated',
          message: 'Félicitations, futur ingénieur ! Votre réservation simulée a bien été mise à jour.',
        });
      }
    }

    return res.status(brevoResponse.status || 500).json({
      success: false,
      message: brevoData.message || 'Erreur lors de la communication avec le CRM Brevo.',
      brevoCode: brevoData.code || 'UNKNOWN_ERROR',
    });
  } catch (err: any) {
    console.error('Erreur serveur API subscribe:', err);
    return res.status(500).json({
      success: false,
      message: 'Erreur interne du serveur lors de la synchronisation Brevo.',
      error: err?.message || String(err),
    });
  }
}
