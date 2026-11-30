import React, { useState } from 'react';
import { EnsahLogo } from './components/EnsahLogo';
import { CapCustomizer } from './components/CapCustomizer';
import { OrderForm } from './components/OrderForm';
import { BrevoIntegrationPanel } from './components/BrevoIntegrationPanel';
import { EmailAutomationShowcase } from './components/EmailAutomationShowcase';
import { Sparkles, GraduationCap, Award, Shield, ArrowDown, ExternalLink } from 'lucide-react';

export function App() {
  const [firstName, setFirstName] = useState('Siham');
  const [lastName, setLastName] = useState('Al Yassoul');
  const [activeTab, setActiveTab] = useState<'store' | 'brevo' | 'automation'>('store');

  const scrollToCustomizer = () => {
    document.getElementById('customizer-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-stone-100 flex flex-col font-sans selection:bg-[#D4AF37] selection:text-black">
      {/* Top Banner Promotionnelle */}
      <div className="bg-gradient-to-r from-[#D4AF37] via-[#F3DE97] to-[#B89626] text-black text-xs font-semibold py-2 px-4 text-center tracking-wide">
        🎓 <span className="font-bold">Promotion TDIA 2027 :</span> Bénéficiez du tarif exclusif promotionnel à <strong>40 DH</strong> au lieu de 50 DH sur la toque officielle !
      </div>

      {/* Header & Navigation */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0D0E12]/85 border-b border-stone-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <EnsahLogo />

          <nav className="hidden md:flex items-center gap-1 bg-[#14161E] p-1.5 rounded-2xl border border-stone-800">
            <button
              onClick={() => setActiveTab('store')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                activeTab === 'store'
                  ? 'bg-[#D4AF37] text-black shadow-md shadow-[#D4AF37]/20'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              Boutique & Personnalisation
            </button>
            <button
              onClick={() => setActiveTab('brevo')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                activeTab === 'brevo'
                  ? 'bg-[#D4AF37] text-black shadow-md shadow-[#D4AF37]/20'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              Statut API Brevo
            </button>
            <button
              onClick={() => setActiveTab('automation')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                activeTab === 'automation'
                  ? 'bg-[#D4AF37] text-black shadow-md shadow-[#D4AF37]/20'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              Scénarios Marketing
            </button>
          </nav>

          <button
            onClick={scrollToCustomizer}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89626] text-black font-bold text-xs shadow-lg shadow-[#D4AF37]/15 hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Personnaliser ma toque</span>
          </button>
        </div>
      </header>

      {/* Onglets Mobiles */}
      <div className="md:hidden flex border-b border-stone-800 bg-[#0F1015] px-4 py-2.5 gap-2 overflow-x-auto text-xs">
        <button
          onClick={() => setActiveTab('store')}
          className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium ${
            activeTab === 'store' ? 'bg-[#D4AF37] text-black' : 'text-stone-400'
          }`}
        >
          Boutique
        </button>
        <button
          onClick={() => setActiveTab('brevo')}
          className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium ${
            activeTab === 'brevo' ? 'bg-[#D4AF37] text-black' : 'text-stone-400'
          }`}
        >
          Statut Brevo
        </button>
        <button
          onClick={() => setActiveTab('automation')}
          className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium ${
            activeTab === 'automation' ? 'bg-[#D4AF37] text-black' : 'text-stone-400'
          }`}
        >
          Campagnes E-mail
        </button>
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        {activeTab === 'store' && (
          <>
            {/* HERO SECTION */}
            <section className="text-center relative pt-6 pb-8 md:pt-12 md:pb-14 max-w-4xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A1C24] border border-[#D4AF37]/40 text-xs text-[#D4AF37] font-semibold tracking-wider uppercase shadow-xl">
                <GraduationCap className="w-4 h-4" />
                <span>Class of 2027 • ENSAH TDIA 3</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-extrabold tracking-tight text-white leading-tight">
                From engineering students <br />
                <span className="gold-gradient-text">to engineers.</span>
              </h1>

              <p className="text-base sm:text-lg text-stone-300 max-w-2xl mx-auto leading-relaxed">
                Célébrez l'aboutissement de vos études à l'École Nationale des Sciences Appliquées d'Al Hoceïma. Personnalisez en direct votre toque de graduation exclusive gravée à votre titre.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <button
                  onClick={scrollToCustomizer}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#B89626] text-black font-extrabold text-sm tracking-wide shadow-xl shadow-[#D4AF37]/25 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Personnaliser ma toque (40 DH)</span>
                  <ArrowDown className="w-4 h-4 ml-1" />
                </button>
              </div>

              {/* Badges de confiance */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-8 border-t border-stone-800/80 max-w-2xl mx-auto text-stone-400 text-xs">
                <div className="flex items-center justify-center gap-2">
                  <Award className="w-4 h-4 text-[#D4AF37]" />
                  <span>Broderie or de prestige</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>Sans engagement financier</span>
                </div>
                <div className="flex items-center justify-center gap-2 col-span-2 sm:col-span-1">
                  <GraduationCap className="w-4 h-4 text-[#D4AF37]" />
                  <span>Officiel ENSAH TDIA</span>
                </div>
              </div>
            </section>

            {/* SECTION PRODUIT & PERSONNALISATION INTERACTIVE */}
            <section id="customizer-section" className="scroll-mt-28">
              <div className="text-center mb-10 space-y-2">
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  Créez Votre Toque Unique TDIA 2027
                </h2>
                <p className="text-sm text-stone-400 max-w-xl mx-auto">
                  Entrez vos coordonnées pour visualiser instantanément la broderie dorée et synchroniser votre profil avec l'API Brevo.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Visualiseur interactif 3D vectoriel */}
                <div className="lg:col-span-6 sticky top-28">
                  <CapCustomizer firstName={firstName} lastName={lastName} />
                </div>

                {/* Formulaire natif connecté à Brevo REST API */}
                <div className="lg:col-span-6">
                  <OrderForm
                    firstName={firstName}
                    lastName={lastName}
                    onFirstNameChange={setFirstName}
                    onLastNameChange={setLastName}
                    onSuccessSubmit={() => {}}
                  />
                </div>
              </div>
            </section>
          </>
        )}

        {/* SECTION MONITEUR D'INTÉGRATION BREVO */}
        {activeTab === 'brevo' && (
          <section className="space-y-6">
            <BrevoIntegrationPanel />
            <div className="bg-[#101217] p-6 rounded-3xl border border-stone-800 space-y-4">
              <h4 className="text-sm font-bold text-stone-200 uppercase tracking-wider">
                Architecture de l'Intégration API REST Brevo v3
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-[#161820] border border-stone-800 space-y-2">
                  <div className="font-semibold text-[#D4AF37]">1. Frontend Réactif</div>
                  <p className="text-stone-400">
                    Formulaire natif TypeScript + Tailwind. Aucune clé API exposée dans le navigateur client.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#161820] border border-stone-800 space-y-2">
                  <div className="font-semibold text-emerald-400">2. Vercel Serverless Function</div>
                  <p className="text-stone-400">
                    Endpoint <code>POST /api/subscribe</code> validant le consentement, le format e-mail et injectant la clé secrète.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#161820] border border-stone-800 space-y-2">
                  <div className="font-semibold text-blue-400">3. Brevo CRM v3</div>
                  <p className="text-stone-400">
                    Création/mise à jour du contact, attribution des attributs personnalisés et inscription à la liste cible.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SECTION AUTOMATION & TEMPLATES D'E-MAILS */}
        {activeTab === 'automation' && (
          <section className="space-y-6">
            <EmailAutomationShowcase studentName={firstName} />
          </section>
        )}
      </main>

      {/* FOOTER OFFICIEL PÉDAGOGIQUE */}
      <footer className="mt-auto border-t border-stone-800/80 bg-[#07080A] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-1">
            <EnsahLogo variant="compact" />
            <p className="text-xs text-stone-400 font-medium pt-2">
              Projet pédagogique — Webmarketing & CRM — ENSAH TDIA 3
            </p>
            <p className="text-[11px] text-stone-500">
              École Nationale des Sciences Appliquées d'Al Hoceïma • Université Abdelmalek Essaâdi
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-2 text-xs text-stone-400">
            <div className="flex items-center gap-3">
              <span className="text-[#D4AF37] font-semibold">Promotion 2027</span>
              <span>•</span>
              <span>Class of 2027</span>
              <span>•</span>
              <a
                href="https://developers.brevo.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition flex items-center gap-1 underline"
              >
                Brevo API v3 <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="text-[11px] text-stone-500">
              Simulation académique sans paiement réel • Conçu et développé par Siham Al Yassoul
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
