import type { VercelRequest, VercelResponse } from '@vercel/node';

interface SubscribeBody {
  firstName: string;
  lastName: string;
  email: string;
  personalisationText: string;
  interest: string;
  consentMarketing: boolean;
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
    const { firstName, lastName, email, personalisationText, interest, consentMarketing } =
      req.body as SubscribeBody;

    // 1. Validation des champs obligatoires
    if (!firstName || !lastName || !email) {
      return res.status(400).json({
        success: false,
        message: 'Le prénom, le nom et l\'adresse e-mail sont obligatoires.',
      });
    }

    // 2. Validation du format de l'e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Format d\'adresse e-mail invalide.',
      });
    }

    // 3. Vérification du consentement
    if (!consentMarketing) {
      return res.status(400).json({
        success: false,
        message: 'Le consentement explicite est requis pour recevoir les e-mails pédagogiques.',
      });
    }

    const apiKey = process.env.BREVO_API_KEY;
    const rawListId = process.env.BREVO_LIST_ID;

    // Si la clé Brevo n'est pas configurée dans l'environnement (ex: test local sans compte immédiat)
    if (!apiKey) {
      return res.status(503).json({
        success: false,
        mock: true,
        message: 'Clé API Brevo (BREVO_API_KEY) non configurée sur le serveur. Veuillez renseigner la variable d\'environnement.',
      });
    }

    const listIds: number[] = [];
    if (rawListId && !isNaN(Number(rawListId))) {
      listIds.push(Number(rawListId));
    }

    // Préparation de la charge utile pour Brevo REST API v3
    // Endpoint: POST https://api.brevo.com/v3/contacts
    const contactPayload: Record<string, any> = {
      email: email.trim().toLowerCase(),
      attributes: {
        FIRSTNAME: firstName.trim(),
        LASTNAME: lastName.trim(),
        PERSONALISATION: personalisationText?.trim() || `Ing. ${firstName.trim()} ${lastName.trim()}`,
        FILIERE: 'TDIA',
        PROMOTION: '2027',
        PRODUIT: 'Toque de graduation ENSAH 2027',
        PRIX: '40 DH',
        INTERET: interest || 'reservation_immediate',
        SOURCE: 'ENSAH_Graduation_Store',
        CONSENT_MARKETING: true,
      },
      updateEnabled: true, // Met à jour le contact si déjà présent
    };

    if (listIds.length > 0) {
      contactPayload.listIds = listIds;
    }

    // Appel direct à l'API Brevo v3
    const brevoResponse = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify(contactPayload),
    });

    const brevoData = await brevoResponse.json().catch(() => ({}));

    // Succès de création (201) ou mise à jour (204)
    if (brevoResponse.status === 201 || brevoResponse.status === 204) {
      return res.status(200).json({
        success: true,
        status: brevoResponse.status === 201 ? 'created' : 'updated',
        message: 'Réservation simulée enregistrée avec succès dans Brevo !',
        data: brevoData,
      });
    }

    // Gestion du cas où le contact existe déjà (code duplicate_parameter dans Brevo)
    if (brevoData && brevoData.code === 'duplicate_parameter') {
      // Tenter une mise à jour directe via PUT /v3/contacts/{email}
      const updateResponse = await fetch(
        `https://api.brevo.com/v3/contacts/${encodeURIComponent(email.trim().toLowerCase())}`,
        {
          method: 'PUT',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'api-key': apiKey,
          },
          body: JSON.stringify({
            attributes: contactPayload.attributes,
            listIds: listIds.length > 0 ? listIds : undefined,
          }),
        }
      );

      if (updateResponse.status === 204 || updateResponse.status === 200) {
        return res.status(200).json({
          success: true,
          status: 'updated',
          message: 'Contact existant mis à jour avec succès dans Brevo.',
        });
      }
    }

    // Si Brevo renvoie une erreur explicite
    return res.status(brevoResponse.status || 500).json({
      success: false,
      message: brevoData.message || 'Erreur lors de la communication avec l\'API Brevo.',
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
