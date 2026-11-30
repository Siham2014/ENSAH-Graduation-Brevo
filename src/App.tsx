import React, { useState } from 'react';
import { Check, ShieldCheck, Sparkles, Loader2, Award, ArrowRight, Info, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  featured?: boolean;
}

const PRODUCTS: Product[] = [
  {
    id: 'pack_complet',
    name: 'Tenue complète : toge, toque et écharpe',
    description: 'Ensemble d\'ingénierie complet avec broderie personnalisée et finitions dorées.',
    price: 50,
    image: '/product_pack_complet.svg',
    featured: true,
  },
  {
    id: 'toge',
    name: 'Toge de graduation',
    description: 'Toge noire d\'ébène, coupe académique supérieure et liseré doré.',
    price: 35,
    image: '/product_toge.svg',
  },
  {
    id: 'toque',
    name: 'Toque de graduation',
    description: 'Toque de graduation avec son pompon doré brillant et broderie officielle.',
    price: 15,
    image: '/product_toque.svg',
  },
  {
    id: 'echarpe',
    name: 'Écharpe personnalisée',
    description: 'Écharpe d\'honneur satinée brodée aux mentions ENSAH 2027.',
    price: 10,
    image: '/product_echarpe.svg',
  },
];

const FILIERES = [
  { value: 'TDIA 3', label: 'Transformation Digitale & Intelligence Artificielle (TDIA 3)' },
  { value: 'ID 3', label: 'Ingénierie des Données (ID 3)' },
  { value: 'GI 3', label: 'Génie Informatique (GI 3)' },
];

export function App() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [filiere, setFiliere] = useState('TDIA 3');
  const [selectedProductId, setSelectedProductId] = useState<string>('pack_complet');
  
  // Case décochée par défaut
  const [consentMarketing, setConsentMarketing] = useState(false);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
  const hasEnteredName = firstName.trim().length > 0 || lastName.trim().length > 0;
  
  // Format demandé : « Ing. Prénom Nom — ENSAH — Filière — 2027 »
  const personalisationDisplay = hasEnteredName
    ? `Ing. ${firstName.trim() || 'Prénom'} ${lastName.trim() || 'Nom'} — ENSAH — ${filiere} — 2027`
    : `Ing. Votre Nom — ENSAH — ${filiere} — 2027`;

  const handleConfirmReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Contrôle strict du consentement obligatoire
    if (!consentMarketing) {
      setFormError('Pour participer à notre expérience pédagogique et recevoir les e-mails de démonstration, veuillez donner votre accord.');
      return;
    }

    if (!firstName.trim() || !lastName.trim()) {
      setFormError('Veuillez renseigner votre prénom et votre nom.');
      return;
    }

    if (!filiere.trim()) {
      setFormError('Veuillez sélectionner votre filière.');
      return;
    }

    if (!email.trim() || !email.includes('@') || !email.includes('.')) {
      setFormError('Veuillez renseigner une adresse e-mail valide.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim().toLowerCase(),
          filiere: filiere.trim(),
          productName: selectedProduct.name,
          productPrice: selectedProduct.price,
          personalisationText: `Ing. ${firstName.trim()} ${lastName.trim()} — ENSAH — ${filiere.trim()} — 2027`,
          consentMarketing: true,
        }),
      });

      const data = await response.json();

      // Règle stricte : Ne jamais afficher une confirmation de réussite si la synchronisation échoue
      if (!response.ok || !data.success) {
        setFormError(
          data.message || 'La synchronisation avec Brevo a échoué. Veuillez vérifier la configuration de votre clé API Brevo.'
        );
        return;
      }

      // Succès réel Brevo
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#0E1626', '#D4AF37', '#FFF0BE', '#2563EB'],
      });

      setStatusMessage(
        'Félicitations, futur ingénieur ! Votre réservation simulée a bien été enregistrée. Consultez votre boîte mail pour découvrir la suite.'
      );
      setSubmitted(true);
    } catch (err: any) {
      setFormError(
        'Impossible de contacter le serveur de synchronisation Brevo. La confirmation ne peut pas être validée.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans selection:bg-[#D4AF37] selection:text-black">
      {/* HEADER ÉPURÉ & ÉLÉGANT */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          {/* Véritable Logo Authentique ENSAH */}
          <div className="flex items-center gap-3">
            <img
              src="/logo_ensah.png"
              alt="Logo ENSAH officiel"
              className="h-12 w-auto object-contain"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="border-l border-slate-200 pl-3">
              <span className="text-xs uppercase font-extrabold tracking-wider text-[#0E1626] block">
                ENSAH
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                École Nationale des Sciences Appliquées d'Al Hoceïma
              </span>
            </div>
          </div>

          {/* Badge officiel de promotion */}
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E1626] text-white text-xs font-semibold shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>ENSAH — Promotion 2027</span>
          </div>
        </div>
      </header>

      {/* CONTENU PRINCIPAL EN 3 ÉTAPES INTUITIVES */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 md:py-14 space-y-12">
        {/* TITRE ACCROCHEUR & INTRODUCTION */}
        <section className="text-center space-y-3 max-w-2xl mx-auto">
          {/* Remplacement exact : Graduation Store — Projet pédagogique */}
          <div className="inline-block px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold tracking-wide uppercase">
            Graduation Store — Projet pédagogique
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0E1626] tracking-tight">
            Réservez votre tenue de graduation
          </h1>
          <p className="text-slate-600 text-base md:text-lg font-medium">
            ENSAH — Promotion 2027
          </p>
        </section>

        {submitted ? (
          /* MESSAGE DE CONFIRMATION SUCCÈS (UNIQUEMENT APRÈS RÉUSSITE RÉELLE BREVO) */
          <div className="bg-white border-2 border-[#D4AF37] rounded-3xl p-8 sm:p-12 text-center shadow-xl space-y-6 max-w-2xl mx-auto animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 mx-auto flex items-center justify-center">
              <Check className="w-10 h-10 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0E1626]">
                Réservation confirmée !
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {statusMessage}
              </p>
            </div>

            {/* Récapitulatif compact */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left space-y-2.5 text-sm">
              <div className="flex justify-between text-slate-500">
                <span>Étudiant :</span>
                <span className="font-semibold text-slate-800">{firstName} {lastName}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Filière :</span>
                <span className="font-semibold text-[#0E1626]">{filiere}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Mention brodée :</span>
                <span className="font-semibold text-[#0E1626]">{personalisationDisplay}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Article choisi :</span>
                <span className="font-semibold text-slate-800">{selectedProduct.name}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Tarif préférentiel :</span>
                <span className="font-bold text-[#D4AF37] text-base">{selectedProduct.price} DH</span>
              </div>
              <div className="flex justify-between text-slate-500 border-t border-slate-200 pt-2 text-xs">
                <span>Statut Brevo CRM :</span>
                <span className="text-emerald-600 font-semibold">
                  Synchronisé en direct avec Brevo (Liste 3)
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setSubmitted(false);
                setConsentMarketing(false);
              }}
              className="text-xs text-slate-500 hover:text-slate-800 underline transition cursor-pointer"
            >
              Effectuer une autre réservation de test
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirmReservation} className="space-y-12">
            {/* ÉTAPE 1 : IDENTIFICATION */}
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <span className="w-8 h-8 rounded-full bg-[#0E1626] text-white flex items-center justify-center text-sm font-bold">
                  1
                </span>
                <div>
                  <h2 className="text-lg font-bold text-[#0E1626]">Vos informations</h2>
                  <p className="text-xs text-slate-500">
                    Saisissez vos coordonnées pour personnaliser votre tenue en direct.
                  </p>
                </div>
              </div>

              {formError && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-semibold flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Prénom *</label>
                  <input
                    type="text"
                    required
                    placeholder="Votre prénom"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E1626] focus:bg-white text-sm transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Nom de famille *</label>
                  <input
                    type="text"
                    required
                    placeholder="Votre nom de famille"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E1626] focus:bg-white text-sm transition"
                  />
                </div>
              </div>

              {/* Menu déroulant obligatoire : Filière */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                  Filière d'ingénierie (Dernière année) *
                </label>
                <select
                  required
                  value={filiere}
                  onChange={(e) => setFiliere(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0E1626] focus:bg-white text-sm transition cursor-pointer font-medium"
                >
                  {FILIERES.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
                <span className="text-[11px] text-slate-400 block">
                  Cible les promotions de sortie 2027 : TDIA 3, ID 3 ou GI 3.
                </span>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Adresse e-mail *</label>
                <input
                  type="email"
                  required
                  placeholder="Votre adresse e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E1626] focus:bg-white text-sm transition"
                />
                <span className="text-[11px] text-slate-400 block">
                  Nécessaire si vous souhaitez recevoir les e-mails de test envoyés par Brevo.
                </span>
              </div>
            </section>

            {/* ÉTAPE 2 : SÉLECTION DE LA TENUE (Découverte et personnalisation libres pour tous) */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#0E1626] text-white flex items-center justify-center text-sm font-bold">
                    2
                  </span>
                  <div>
                    <h2 className="text-lg font-bold text-[#0E1626]">Choisissez votre tenue</h2>
                    <p className="text-xs text-slate-500">
                      Vous pouvez découvrir et personnaliser votre tenue librement en temps réel.
                    </p>
                  </div>
                </div>

                {/* Badge d'aperçu dynamique de personnalisation */}
                <div className="hidden sm:flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#0E1626]">
                  <Award className="w-4 h-4 text-[#D4AF37]" />
                  <span>Broderie : <strong className="font-bold text-amber-900">{personalisationDisplay}</strong></span>
                </div>
              </div>

              {/* Grille des 4 Cartes Produits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {PRODUCTS.map((prod) => {
                  const isSelected = selectedProductId === prod.id;
                  return (
                    <div
                      key={prod.id}
                      onClick={() => setSelectedProductId(prod.id)}
                      className={`relative rounded-3xl p-4 bg-white border-2 transition-all cursor-pointer flex flex-col justify-between hover:shadow-md ${
                        isSelected
                          ? 'border-[#0E1626] shadow-lg ring-2 ring-[#0E1626]/10'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {/* Ruban Mis en Avant */}
                      {prod.featured && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-[#0E1626] text-[10px] font-extrabold uppercase tracking-wider px-3 py-0.5 rounded-full shadow-sm">
                          Recommandé
                        </div>
                      )}

                      {/* Indicateur de sélection circulaire */}
                      <div className="flex justify-end mb-2">
                        <div
                          className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                            isSelected
                              ? 'bg-[#0E1626] border-[#0E1626] text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </div>

                      {/* Image Réaliste du Produit */}
                      <div className="aspect-[4/3] w-full rounded-2xl bg-[#F8FAFC] border border-slate-100 overflow-hidden flex items-center justify-center p-2 mb-3">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      {/* Détails Produit */}
                      <div className="space-y-1.5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-bold text-sm text-[#0E1626] leading-snug">
                            {prod.name}
                          </h3>
                          <p className="text-[11px] text-slate-500 mt-1 leading-normal line-clamp-2">
                            {prod.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between mt-3">
                          <span className="text-xs text-slate-400 font-medium">Prix fictif</span>
                          <span className="text-base font-extrabold text-[#0E1626]">
                            {prod.price} DH
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Aperçu Personnalisé Compact sous les cartes */}
              <div className="p-4 rounded-2xl bg-slate-100/70 border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span className="text-slate-600">Aperçu broderie personnalisée :</span>
                  <span className="font-bold text-[#0E1626]">{personalisationDisplay}</span>
                </div>
                <div className="text-slate-500 font-mono text-[11px]">
                  ENSAH — {filiere} — 2027
                </div>
              </div>
            </section>

            {/* ÉTAPE 3 : CONFIRMATION & RÉSUMÉ COMPACT */}
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <span className="w-8 h-8 rounded-full bg-[#0E1626] text-white flex items-center justify-center text-sm font-bold">
                  3
                </span>
                <div>
                  <h2 className="text-lg font-bold text-[#0E1626]">Confirmation de votre commande</h2>
                  <p className="text-xs text-slate-500">
                    Vérifiez le résumé ci-dessous avant de valider votre simulation.
                  </p>
                </div>
              </div>

              {/* Tableau / Résumé Compact */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 block">Étudiant(e) :</span>
                    <span className="font-semibold text-slate-800 text-sm">
                      {firstName.trim() || lastName.trim() ? `${firstName} ${lastName}` : 'À renseigner'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Filière sélectionnée :</span>
                    <span className="font-semibold text-[#0E1626] text-sm">
                      {filiere}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">E-mail :</span>
                    <span className="font-semibold text-slate-800 text-sm truncate block">
                      {email.trim() || 'À renseigner'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Produit sélectionné :</span>
                    <span className="font-semibold text-slate-800 text-sm">
                      {selectedProduct.name}
                    </span>
                  </div>
                  <div className="sm:col-span-2 border-t border-slate-200/80 pt-2 flex items-center justify-between">
                    <div>
                      <span className="text-slate-400 block">Personnalisation :</span>
                      <span className="font-mono text-xs text-[#0E1626] font-bold">
                        {personalisationDisplay}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 block text-[11px]">Total simulation</span>
                      <span className="font-extrabold text-[#D4AF37] text-lg">
                        {selectedProduct.price} DH
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Case de consentement OBLIGATOIRE (décochée par défaut) */}
              <div className={`p-4 rounded-2xl border transition-colors space-y-2.5 ${
                consentMarketing ? 'bg-emerald-50/40 border-emerald-300' : 'bg-slate-50 border-slate-200'
              }`}>
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={consentMarketing}
                    onChange={(e) => {
                      setConsentMarketing(e.target.checked);
                      if (e.target.checked) setFormError(null);
                    }}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0E1626] focus:ring-[#0E1626] cursor-pointer accent-[#0E1626]"
                  />
                  <span className="text-xs text-slate-700 leading-relaxed font-medium">
                    J'accepte de recevoir les e-mails de démonstration de cette expérience pédagogique (Bienvenue, rappel et offres) envoyés via le CRM <strong>Brevo</strong>.
                  </span>
                </label>

                {/* Message informatif conditionnel lorsque la case n'est pas cochée */}
                {!consentMarketing && (
                  <div className="flex items-center gap-2 text-[11px] text-amber-700 bg-amber-50/80 px-3 py-2 rounded-xl border border-amber-200/70">
                    <Info className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                    <span>Pour participer à notre expérience pédagogique et recevoir les e-mails de démonstration, veuillez donner votre accord.</span>
                  </div>
                )}
              </div>

              {/* CTA Désactivé tant que la case n'est pas cochée */}
              <button
                type="submit"
                disabled={loading || !consentMarketing}
                className="w-full py-4 px-6 rounded-2xl bg-[#0E1626] hover:bg-[#1A2640] text-white font-bold text-sm tracking-wide shadow-xl shadow-[#0E1626]/15 hover:scale-[1.01] active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:bg-[#0E1626]"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-[#D4AF37]" />
                    <span>Synchronisation Brevo en cours...</span>
                  </>
                ) : (
                  <>
                    <span>OK — Confirmer ma réservation</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                  </>
                )}
              </button>

              {/* Mentions de réassurance discrètes */}
              <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400 text-center">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  Sans paiement
                </span>
                <span>•</span>
                <span>Sans engagement d'achat</span>
                <span>•</span>
                <span>Projet pédagogique Webmarketing & CRM Brevo</span>
                <span>•</span>
                <span>Informations traitées dans le cadre de la démonstration</span>
              </div>
            </section>
          </form>
        )}
      </main>

      {/* FOOTER SIMPLE & ÉLÉGANT */}
      <footer className="bg-white border-t border-slate-200 py-8 px-4 sm:px-6 mt-16">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#0E1626]">ENSAH Graduation Store</span>
            <span>—</span>
            <span>Promotion 2027</span>
          </div>

          <div className="text-center sm:text-right text-[11px]">
            Projet pédagogique — ENSAH (TDIA 3 • ID 3 • GI 3) • Intégration Brevo REST API v3
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
