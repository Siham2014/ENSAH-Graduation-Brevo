# 🎯 Guide de Présentation Orale — ENSAH Graduation Store × Brevo

Ce document est spécialement conçu pour vous guider lors de votre exposé devant votre professeur et vos camarades de **TDIA 3** à l'**ENSAH**.

---

## 🎭 1. Introduction Storytelling (Durée : 45 secondes)

> *« Bonjour Madame la Professeure, chers camarades.*
>
> *Dans deux ans, nous franchirons une étape décisive : nous ne serons plus seulement des élèves-ingénieurs, mais des ingénieurs d'État diplômés de l'ENSAH. Pour symboliser cette consécration, chaque promotion rêve de porter sa toque de graduation.*
>
> *Dans le cadre de notre cours de Webmarketing et CRM, j'ai voulu aller au-delà de la théorie : j'ai conçu et déployé **ENSAH Graduation Store**, une plateforme interactive et monoproduit connectée en direct à **Brevo** via son API REST v3, pour démontrer la puissance du marketing relationnel et de l'automatisation. »*

---

## 🏛️ 2. Architecture Technique (Durée : 1 minute)

Expliquez le fonctionnement technique avec assurance :

1. **Frontend Moderne :** Réalisé avec React, TypeScript et Tailwind CSS, offrant une expérience monoproduit ultra-fluide avec personnalisation dynamique de la broderie en direct.
2. **Couche API Sécurisée (Backend Serverless) :** 
   - Une fonction Node.js hébergée sur Vercel (`/api/subscribe`).
   - Pourquoi ce choix ? **La sécurité.** Une clé API CRM ne doit jamais être exposée dans le navigateur (risque d'aspiration et de piratage de la base de données). Vercel joue le rôle de passerelle de confiance.
3. **Brevo REST API v3 :**
   - Utilisation de l'endpoint standard `POST https://api.brevo.com/v3/contacts`.
   - Enregistrement immédiat du contact, ajout à la liste segmentée `ENSAH TDIA3 — Graduation 2027` et synchronisation de 10 attributs personnalisés.

---

## ⏱️ 3. Démonstration Live en 5 Minutes (Écran Scindé)

Pour maximiser l'impact visuel pendant la soutenance :

1. **Préparation :**
   - **Côté gauche de l'écran :** Votre site déployé (`https://ensah-graduation-brevo.vercel.app` ou en local).
   - **Côté droit de l'écran :** Votre tableau de bord [Brevo Contacts](https://app.brevo.com/contacts).

2. **Étape 1 : Le Produit & la Personnalisation (Minute 1)**
   - Montrez le logo officiel ENSAH et le slogan : *« From engineering students to engineers »*.
   - Tapez un prénom et nom dans le champ : montrez comment la broderie dorée de la toque s'actualise en temps réel sur le visualiseur 3D.

3. **Étape 2 : La Soumission & le Consentement (Minute 2)**
   - Expliquez l'importance du consentement explicite en Webmarketing (RGPD / respect des prospects).
   - Cliquez sur **« Simuler ma réservation (40 DH) »**.
   - Admirez l'animation festive de confettis et le message de confirmation avec le statut de synchronisation.

4. **Étape 3 : La Preuve dans Brevo (Minute 3)**
   - Allez sur l'onglet Brevo et actualisez la page :
   - Montrez le contact qui vient d'apparaître instantanément !
   - Cliquez sur le contact pour afficher ses attributs :
     - `FIRSTNAME`, `LASTNAME`
     - `PERSONALISATION` : *Ing. [Prénom Nom]*
     - `FILIERE` : *TDIA*
     - `PRODUIT` : *Toque de graduation ENSAH 2027*
     - `PRIX` : *40 DH*
     - `INTERET` : *Très intéressé*

5. **Étape 4 : L'Automatisation Marketing (Minute 4)**
   - Ouvrez l'onglet **« Scénarios Marketing »** sur le site.
   - Montrez à la prof les 3 étapes d'automation créées :
     1. E-mail de Bienvenue immédiat.
     2. E-mail avec l'offre exclusive de -20% après 2 heures.
     3. E-mail de relance conditionnel après 12 heures ciblant les contacts inactifs.

6. **Étape 5 : Conclusion & Flash du QR Code (Minute 5)**
   - Affichez le QR Code pour inviter la classe ou le professeur à tester l'application directement depuis leur smartphone !

---

## ❓ 4. Questions Possibles de la Professeure & Réponses types

### Q1 : « Pourquoi avez-vous utilisé l'API REST de Brevo plutôt qu'un formulaire iframe classique fourni par Brevo ? »
> **Réponse de Siham :**
> *« Un formulaire iframe Brevo standard présente deux inconvénients majeurs en webmarketing moderne : d'abord, il restreint considérablement le design et l'expérience utilisateur (UI/UX) car il s'affiche dans une boîte rigide sans pouvoir interagir avec notre visualiseur dynamique de toque. Ensuite, l'intégration via l'API REST nous permet de contrôler l'architecture de bout en bout, de valider des règles métier côté serveur, et de lier de multiples services en temps réel sans dépendance visuelle. »*

### Q2 : « Que se passe-t-il si un étudiant saisit deux fois la même adresse e-mail ? »
> **Réponse de Siham :**
> *« Notre fonction backend gère nativement le paramètre `updateEnabled: true` et intercepte le code `duplicate_parameter` de Brevo. Si l'adresse existe déjà, Brevo ne plante pas : il effectue un `PUT` (mise à jour) des attributs sans créer de doublon dans la base, ce qui préserve l'intégrité des statistiques CRM. »*

### Q3 : « Comment mesurez-vous le succès de cette campagne dans Brevo ? »
> **Réponse de Siham :**
> *« Grâce au tableau de bord de statistiques Brevo, nous suivons trois KPIs essentiels :*
> 1. *Le **taux de délivrabilité** (pourcentage d'e-mails bien arrivés en boîte de réception).*
> 2. *Le **taux d'ouverture unique** (impact de l'objet du courriel).*
> 3. *Le **taux de clic (CTR)** sur le bouton d'offre, qui permet ensuite de segmenter les étudiants chauds pour la relance finale. »*

---

## 📱 5. QR Code de la Présentation

Le QR code officiel généré est stocké dans :
`ensah-graduation-brevo/public/qr-code-presentation.png`

Il redirige directement vers l'URL officielle du projet déployé.
