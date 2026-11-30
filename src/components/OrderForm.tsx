import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2, ShieldCheck, Mail, User, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface OrderFormProps {
  firstName: string;
  lastName: string;
  onFirstNameChange: (val: string) => void;
  onLastNameChange: (val: string) => void;
  onSuccessSubmit: (email: string) => void;
}

export const OrderForm: React.FC<OrderFormProps> = ({
  firstName,
  lastName,
  onFirstNameChange,
  onLastNameChange,
  onSuccessSubmit,
}) => {
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('tres_interesse');
  const [consentMarketing, setConsentMarketing] = useState(true);
  const [customNotes, setCustomNotes] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{ status: string; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation locale
    if (!firstName.trim() || !lastName.trim()) {
      setError('Veuillez renseigner votre prénom et nom.');
      return;
    }

    if (!email.trim() || !email.includes('@') || !email.includes('.')) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }

    if (!consentMarketing) {
      setError('Vous devez accepter de recevoir les e-mails de démonstration pour participer à la simulation.');
      return;
    }

    setLoading(true);

    const generatedPersonalisation = `Ing. ${firstName.trim()} ${lastName.trim()}${
      customNotes.trim() ? ` (${customNotes.trim()})` : ''
    }`;

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim().toLowerCase(),
          personalisationText: generatedPersonalisation,
          interest,
          consentMarketing,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // En cas d'absence de clé serveur (mock pedagogique si Brevo pas encore renseigné)
        if (data.mock) {
          triggerSuccessAnimation();
          setSuccessData({
            status: 'simulation',
            message: 'Mode simulation activé : ' + data.message,
          });
          onSuccessSubmit(email);
          return;
        }

        throw new Error(data.message || 'Erreur lors de la synchronisation avec Brevo.');
      }

      // Succès
      triggerSuccessAnimation();
      setSuccessData({
        status: data.status || 'created',
        message: data.message || 'Votre réservation simulée a été synchronisée avec Brevo !',
      });
      onSuccessSubmit(email);
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue lors de l\'envoi vers Brevo.');
    } finally {
      setLoading(false);
    }
  };

  const triggerSuccessAnimation = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#FFF1BE', '#F59E0B', '#FAF7F2'],
    });
  };

  if (successData) {
    return (
      <div className="bg-[#121419] border border-[#D4AF37]/40 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl" />
        <div className="text-center space-y-5">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
            <CheckCircle className="w-8 h-8" />
          </div>

          <h3 className="text-2xl md:text-3xl font-serif font-bold text-white">
            Félicitations, futur(e) ingénieur(e) !
          </h3>

          <p className="text-stone-300 text-sm md:text-base leading-relaxed max-w-lg mx-auto">
            Votre demande pour la toque <span className="text-[#D4AF37] font-semibold">Ing. {firstName} {lastName}</span> a été transmise en temps réel au CRM Brevo.
          </p>

          <div className="bg-[#181B22] p-4 rounded-2xl border border-stone-800 text-left space-y-2 max-w-md mx-auto">
            <div className="flex items-center justify-between text-xs text-stone-400">
              <span>Contact synchronisé :</span>
              <span className="font-mono text-white">{email}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-stone-400">
              <span>Statut Brevo :</span>
              <span className="text-emerald-400 font-semibold uppercase">{successData.status}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-stone-400">
              <span>Tarif promotionnel :</span>
              <span className="text-[#D4AF37] font-bold">40 DH (Simulation)</span>
            </div>
          </div>

          <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-200 text-xs">
            💡 <strong>Vérifiez votre boîte e-mail</strong> : Si le workflow d'automatisation Brevo est activé, un e-mail de bienvenue vous attend !
          </div>

          <button
            onClick={() => {
              setSuccessData(null);
            }}
            className="text-xs text-stone-400 hover:text-white underline transition-colors pt-2 block mx-auto"
          >
            Effectuer une nouvelle simulation de test
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-[#16181F] to-[#0F1014] border border-stone-800/90 rounded-3xl p-6 md:p-10 shadow-2xl relative">
      <div className="flex items-center justify-between pb-6 border-b border-stone-800">
        <div>
          <h3 className="text-xl md:text-2xl font-serif font-bold text-white flex items-center gap-2">
            Simuler ma réservation <Sparkles className="w-5 h-5 text-[#D4AF37]" />
          </h3>
          <p className="text-xs md:text-sm text-stone-400 mt-1">
            Rejoignez la promotion TDIA 2027 et testez l'intégration CRM Brevo en direct.
          </p>
        </div>
        <div className="hidden sm:flex flex-col items-end">
          <span className="text-xs text-stone-400">Prix exclusif</span>
          <span className="text-lg font-bold text-[#D4AF37]">40 DH</span>
        </div>
      </div>

      {error && (
        <div className="mt-6 p-4 bg-red-950/40 border border-red-500/40 rounded-2xl flex items-start gap-3 text-red-200 text-xs md:text-sm">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold">Oups, vérifiez votre formulaire :</p>
            <p className="text-red-300">{error}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {/* Prénom & Nom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-stone-300 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#D4AF37]" /> Prénom *
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Siham"
              value={firstName}
              onChange={(e) => onFirstNameChange(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#0B0C0E] border border-stone-700/80 text-white placeholder-stone-600 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-stone-300 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#D4AF37]" /> Nom de famille *
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Al Yassoul"
              value={lastName}
              onChange={(e) => onLastNameChange(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#0B0C0E] border border-stone-700/80 text-white placeholder-stone-600 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition text-sm"
            />
          </div>
        </div>

        {/* E-mail */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-stone-300 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-[#D4AF37]" /> Adresse e-mail (pour le test Brevo) *
          </label>
          <input
            type="email"
            required
            placeholder="etudiant@uae.ac.ma ou email personnel"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#0B0C0E] border border-stone-700/80 text-white placeholder-stone-600 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition text-sm"
          />
          <p className="text-[11px] text-stone-500">
            Ce courriel servira d'identifiant unique dans la base contacts Brevo.
          </p>
        </div>

        {/* Intérêt pour le produit */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-stone-300">
            Votre niveau d'intérêt pour la toque de graduation
          </label>
          <select
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#0B0C0E] border border-stone-700/80 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition text-sm"
          >
            <option value="tres_interesse">🔥 Très intéressé(e) — Je veux réserver immédiatement</option>
            <option value="hesitant">🤔 Intéressé(e) — J'attends l'offre de groupe TDIA</option>
            <option value="curieux">👀 Simple curiosité — Simulation pédagogique</option>
          </select>
        </div>

        {/* Précision optionnelle */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-stone-300">
            Remarque sur la personnalisation (optionnel)
          </label>
          <input
            type="text"
            placeholder="Ex: Surnom souhaité, date spéciale, etc."
            value={customNotes}
            onChange={(e) => setCustomNotes(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#0B0C0E] border border-stone-800 text-white placeholder-stone-600 text-xs focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        {/* Consentement Marketing Explicite */}
        <div className="p-4 rounded-2xl bg-[#0B0C0E]/80 border border-stone-800/80 space-y-2">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={consentMarketing}
              onChange={(e) => setConsentMarketing(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-stone-700 text-[#D4AF37] focus:ring-[#D4AF37] bg-stone-900 cursor-pointer accent-[#D4AF37]"
            />
            <span className="text-xs text-stone-300 leading-relaxed">
              J'accepte explicitement de recevoir les <strong>e-mails marketing simulés de Brevo</strong> (Bienvenue, Offre -20%, Relance) dans le cadre strict de cette démonstration académique Webmarketing & CRM TDIA 3.
            </span>
          </label>
          <div className="text-[11px] text-stone-500 pl-7 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Aucun paiement réel requis. Désinscription en 1 clic incluse dans chaque e-mail.
          </div>
        </div>

        {/* Bouton de Soumission */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#B89626] text-black font-bold text-sm tracking-wide shadow-xl shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/35 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Synchronisation en cours avec Brevo API...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Simuler ma réservation (40 DH)</span>
            </>
          )}
        </button>

        <p className="text-[11px] text-center text-stone-500">
          Projet pédagogique ENSAH TDIA 3 • Données transmises de façon sécurisée via Vercel Functions
        </p>
      </form>
    </div>
  );
};
