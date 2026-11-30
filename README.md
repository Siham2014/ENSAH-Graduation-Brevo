# 🎓 ENSAH Graduation Store × Brevo REST API v3

Projet pédagogique conçu dans le cadre du module **Webmarketing et CRM** pour les élèves-ingénieurs en **Transformation Digitale et Intelligence Artificielle (TDIA 3)** à l'**École Nationale des Sciences Appliquées d'Al Hoceïma (ENSAH)** — Université Abdelmalek Essaâdi.

---

## 📌 Présentation du Projet

**ENSAH Graduation Store** est une mini-boutique monoproduit épurée et moderne permettant aux futurs ingénieurs de la **Promotion 2027** de :
1. Visualiser en direct une toque de graduation noire ornée d'un pompon doré.
2. Personnaliser la broderie avec leur titre : `Ing. [Prénom] [Nom]` et la mention `ENSAH — TDIA — Promotion 2027`.
3. Bénéficier d'une réduction promotionnelle exclusive de **-20% (40 DH au lieu de 50 DH)**.
4. Synchroniser leurs données en temps réel avec le CRM **Brevo** via l'API REST v3 de manière sécurisée (Serverless Functions Vercel).

> ⚠️ **Note pédagogique :** Il s'agit d'une simulation académique complète. Aucun paiement réel ni engagement financier n'est exigé.

---

## 🛠️ Stack Technique

- **Frontend :** React 19, TypeScript, Vite, Tailwind CSS, Lucide Icons, Canvas Confetti.
- **Backend Serverless :** Vercel Functions (Node.js/TypeScript) — `POST /api/subscribe` et `GET /api/status`.
- **CRM & Marketing Automation :** Brevo (anciennement Sendinblue) REST API v3.
- **Hébergement & Déploiement :** Vercel + GitHub.

---

## 🧠 Concepts Clés du Module Webmarketing & CRM

### 1. Qu'est-ce que Brevo ?
Brevo est une plateforme tout-en-un de gestion de la relation client (CRM) et de marketing digital permettant de :
- Centraliser des listes de contacts qualifiés.
- Enrichir les profils clients avec des attributs personnalisés (statut, filière, préférences).
- Déclencher des campagnes automatisées (Marketing Automation) basées sur des événements ou des délais.
- Analyser les performances de communication (taux de délivrabilité, d'ouverture, de clics).

### 2. Qu'est-ce qu'une API REST ?
Une API REST (*Representational State Transfer*) est une interface de communication standardisée entre deux systèmes informatiques via le protocole HTTP.
- **Endpoint Brevo utilisé :** `POST https://api.brevo.com/v3/contacts`
- **Authentification :** En-tête sécurisé `api-key: [VOTRE_CLE_SECRETE]`.

### 3. Pourquoi la clé API doit impérativement rester côté serveur ?
Si la clé API était intégrée dans le code React frontend :
- N'importe quel internaute pourrait ouvrir les outils de développement de son navigateur (F12) et copier la clé.
- Cette clé donnerait un accès total à votre compte Brevo (suppression de contacts, envoi massif d'e-mails indésirables).
- **Solution mise en place :** Le frontend communique avec `/api/subscribe` (notre fonction backend sur Vercel), et c'est Vercel qui interroge Brevo avec la variable secrète `BREVO_API_KEY`.

---

## 📋 Configuration de Brevo étape par étape

### Étape 1 : Obtenir votre clé API Brevo
1. Connectez-vous sur votre compte [Brevo](https://app.brevo.com/).
2. Cliquez sur votre profil en haut à droite > **SMTP & API**.
3. Dans l'onglet **Clés API**, cliquez sur **Générer une nouvelle clé API**.
4. Nommez la clé `ENSAH_Graduation_Store` et copiez la valeur (commence par `xkeysib-...`).

### Étape 2 : Créer la Liste de Contacts
1. Dans Brevo, rendez-vous dans le menu **Contacts > Listes**.
2. Cliquez sur **Ajouter une nouvelle liste**.
3. Nom : `ENSAH TDIA3 — Graduation 2027`.
4. Notez le numéro identifiant (**ID**, par exemple `2` ou `3`).

### Étape 3 : Configurer les Attributs Personnalisés
Dans **Contacts > Paramètres > Attributs des contacts**, vérifiez ou ajoutez les attributs de type **Texte** :
- `FIRSTNAME` (Prénom)
- `LASTNAME` (Nom)
- `PERSONALISATION` (Texte brodé, ex: `Ing. Siham Al Yassoul`)
- `FILIERE` (Ex: `TDIA`)
- `PROMOTION` (Ex: `2027`)
- `PRODUIT` (Ex: `Toque de graduation ENSAH 2027`)
- `PRIX` (Ex: `40 DH`)
- `INTERET` (Niveau d'intérêt sélectionné)
- `SOURCE` (`ENSAH_Graduation_Store`)
- `CONSENT_MARKETING` (Booléen : `true`)

---

## 🚀 Scénario d'Automatisation Marketing (Workflow)

Un workflow d'automatisation pédagogique à 3 e-mails est prévu :
1. **E-mail 1 : Bienvenue (T = 0 min)**
   - *Objet :* Bienvenue, futur ingénieur ! 🎓
   - *Déclencheur :* Inscription à la liste `ENSAH TDIA3 — Graduation 2027`.
2. **E-mail 2 : Offre Exclusive -20% (T = + 2 heures)**
   - *Objet :* Une offre exclusive pour les futurs ingénieurs TDIA 3 !
   - *Contenu :* Réduction de 50 DH à 40 DH.
3. **E-mail 3 : Relance Personnalisation (T = + 12 heures conditionnel)**
   - *Objet :* As-tu déjà personnalisé ta toque de graduation ?
   - *Filtre :* Uniquement envoyé aux contacts n'ayant pas encore cliqué sur l'offre.

---

## 💻 Installation & Démarrage en Local

```bash
# Cloner le projet
git clone https://github.com/Siham2014/ENSAH-Graduation-Brevo.git
cd ENSAH-Graduation-Brevo

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env
# Renseigner votre BREVO_API_KEY dans .env

# Lancer le serveur local
npm run dev
```

---

## 🛡️ Sécurité & Confidentialité
- Les clés d'API et secrets ne sont jamais enregistrés dans le dépôt Git (protégés par `.gitignore`).
- Les requêtes sont filtrées par un contrôle strict de consentement RGPD/Webmarketing.
- Lien de désinscription automatique (`{{ unsubscribe }}`) inclus dans tous les modèles d'e-mails.
