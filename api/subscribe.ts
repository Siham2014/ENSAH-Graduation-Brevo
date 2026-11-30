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

    // 1. Validation obligatoire
    if (!firstName?.trim() || !lastName?.trim() || !email?.trim() || !filiere?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Le prénom, le nom, l\'adresse e-mail et la filière sont obligatoires.',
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
        message: 'Clé API Brevo (BREVO_API_KEY) non configurée pour l\'instant sur le serveur Vercel.',
      });
    }

    // Liste réelle 3
    const listIds: number[] = [];
    if (consentMarketing && rawListId && !isNaN(Number(rawListId))) {
      listIds.push(Number(rawListId));
    }

    const cleanFirst = firstName.trim();
    const cleanLast = lastName.trim();
    const cleanFiliere = filiere.trim();
    const finalPersonalisation =
      personalisationText?.trim() || `Ing. ${cleanFirst} ${cleanLast} — ENSAH — ${cleanFiliere} — 2027`;

    // Attributs exacts selon les spécifications :
    // NOM : Texte
    // PRENOM : Texte
    // FILIERE : Texte
    // PRODUIT : Texte
    // PRIX : Nombre
    // PERSONNALISATION : Texte
    // PROMOTION : Nombre (2027)
    // SOURCE : Texte
    // OPT_IN : Booléen
    const contactAttributes: Record<string, any> = {
      NOM: cleanLast,
      PRENOM: cleanFirst,
      FILIERE: cleanFiliere,
      PRODUIT: productName,
      PRIX: Number(productPrice) || 50,
      PERSONNALISATION: finalPersonalisation,
      PROMOTION: 2027,
      SOURCE: 'Graduation Store',
      OPT_IN: Boolean(consentMarketing),
    };

    // Payload complet conforme Brevo REST API v3
    // Endpoint: POST https://api.brevo.com/v3/contacts
    const contactPayload: Record<string, any> = {
      email: email.trim().toLowerCase(),
      attributes: contactAttributes,
      updateEnabled: true,
    };

    if (listIds.length > 0) {
      contactPayload.listIds = listIds;
    }

    // Appel direct sécurisé vers Brevo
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

    // Gestion du cas où le contact existe déjà (code duplicate_parameter dans Brevo)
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
