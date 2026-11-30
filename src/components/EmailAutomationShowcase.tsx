import React, { useState } from 'react';
import { Mail, Sparkles, Clock, Send, Eye, Copy, Check } from 'lucide-react';

interface EmailTemplate {
  id: string;
  step: string;
  trigger: string;
  delay: string;
  subject: string;
  previewText: string;
  badge: string;
  body: (firstName: string) => string;
}

export const EmailAutomationShowcase: React.FC<{ studentName: string }> = ({ studentName }) => {
  const [activeTab, setActiveTab] = useState<'email1' | 'email2' | 'email3'>('email1');
  const [copied, setCopied] = useState(false);

  const cleanName = studentName.trim() || 'Siham';

  const templates: Record<string, EmailTemplate> = {
    email1: {
      id: 'email1',
      step: 'Étape 1 • Bienvenue',
      trigger: 'Déclencheur : Ajout du contact consentant à la liste Graduation 2027',
      delay: 'Immédiat (0 min)',
      badge: 'Bienvenue',
      subject: 'Bienvenue, futur ingénieur ! 🎓',
      previewText: 'Félicitations pour votre parcours d’excellence à l’ENSAH ! Découvrez votre toque personnalisée.',
      body: (name) => `
        <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0F1014; color: #FAF7F2; border-radius: 16px; overflow: hidden; border: 1px solid #2B2E38;">
          <div style="background: linear-gradient(135deg, #1A1C23 0%, #0F1014 100%); padding: 32px 24px; text-align: center; border-bottom: 2px solid #D4AF37;">
            <p style="margin: 0; color: #D4AF37; font-size: 13px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;">École Nationale des Sciences Appliquées d'Al Hoceïma</p>
            <h1 style="margin: 12px 0 0 0; color: #FFFFFF; font-size: 24px; font-weight: 700;">ENSAH Graduation Store 2027</h1>
            <p style="margin: 6px 0 0 0; color: #A0A5B5; font-size: 13px;">Filière Transformation Digitale & Intelligence Artificielle (TDIA)</p>
          </div>
          
          <div style="padding: 32px 24px; background: #13151B;">
            <p style="font-size: 16px; line-height: 1.6; color: #E5E7EB; margin-top: 0;">
              Chère / Cher <strong>${name}</strong>,
            </p>
            <p style="font-size: 15px; line-height: 1.6; color: #CBD5E1;">
              Toutes nos félicitations pour cette dernière ligne droite au sein du cycle ingénieur TDIA 3 ! Bientôt, vous ne serez plus simplement étudiants, mais les <strong>ingénieurs d'État</strong> bâtisseurs de demain.
            </p>
            <div style="background: #1C1F28; border-left: 4px solid #D4AF37; padding: 16px; margin: 24px 0; border-radius: 4px 8px 8px 4px;">
              <h3 style="margin: 0 0 8px 0; color: #D4AF37; font-size: 16px;">🎓 Votre Toque Officielle ENSAH 2027</h3>
              <p style="margin: 0; color: #94A3B8; font-size: 14px; line-height: 1.5;">
                Finitions velours noir d'ébène, pompon fil d'or haute brillance et broderie personnalisée <strong>« Ing. ${name} »</strong>.
              </p>
            </div>
            
            <div style="text-align: center; margin: 32px 0;">
              <a href="https://ensah-graduation-brevo.vercel.app" style="background: linear-gradient(135deg, #D4AF37 0%, #B89626 100%); color: #000000; padding: 14px 28px; border-radius: 8px; font-size: 14px; font-weight: 700; text-decoration: none; display: inline-block;">
                Visualiser ma toque personnalisée →
              </a>
            </div>
          </div>
          
          <div style="background: #0A0B0E; padding: 20px 24px; text-align: center; border-top: 1px solid #1E212B; font-size: 11px; color: #64748B;">
            <p style="margin: 0;">Projet pédagogique — Webmarketing & CRM Brevo — ENSAH TDIA 3</p>
            <p style="margin: 6px 0 0 0;"><a href="{{ unsubscribe }}" style="color: #94A3B8; text-decoration: underline;">Se désinscrire des communications de démonstration</a></p>
          </div>
        </div>
      `,
    },
    email2: {
      id: 'email2',
      step: 'Étape 2 • Offre Promo Exclusive',
      trigger: 'Déclencheur : Attente de 2 heures après inscription (Scénario de bienvenue)',
      delay: '+ 2 heures',
      badge: 'Promotion',
      subject: 'Une offre exclusive pour les futurs ingénieurs TDIA 3 !',
      previewText: 'Bénéficiez de 20% de remise exclusive réservée à la promotion TDIA 2027.',
      body: (name) => `
        <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0F1014; color: #FAF7F2; border-radius: 16px; overflow: hidden; border: 1px solid #2B2E38;">
          <div style="background: linear-gradient(135deg, #1A1C23 0%, #0F1014 100%); padding: 32px 24px; text-align: center; border-bottom: 2px solid #D4AF37;">
            <span style="background: rgba(212,175,55,0.15); color: #D4AF37; font-size: 11px; font-weight: 800; padding: 4px 12px; border-radius: 20px; border: 1px solid rgba(212,175,55,0.3); text-transform: uppercase;">
              Offre Spéciale Promotion TDIA 2027
            </span>
            <h1 style="margin: 14px 0 0 0; color: #FFFFFF; font-size: 24px; font-weight: 700;">-20% sur votre toque de graduation 🎓</h1>
          </div>
          
          <div style="padding: 32px 24px; background: #13151B;">
            <p style="font-size: 15px; line-height: 1.6; color: #CBD5E1;">
              Bonjour <strong>${name}</strong>,
            </p>
            <p style="font-size: 14px; line-height: 1.6; color: #94A3B8;">
              Dans le cadre de l'offre groupée réservée aux futurs ingénieurs TDIA de l'ENSAH, bénéficiez dès maintenant du tarif préférentiel :
            </p>
            
            <div style="text-align: center; background: #181B23; border: 1px solid #D4AF37; border-radius: 12px; padding: 24px; margin: 24px 0;">
              <p style="margin: 0; color: #94A3B8; text-decoration: line-through; font-size: 16px;">Prix standard : 50 DH</p>
              <h2 style="margin: 6px 0; color: #D4AF37; font-size: 36px; font-weight: 800;">40 DH</h2>
              <p style="margin: 0; color: #10B981; font-size: 13px; font-weight: 600;">Économie immédiate de 20% (Simulation)</p>
            </div>
            
            <div style="text-align: center; margin: 32px 0;">
              <a href="https://ensah-graduation-brevo.vercel.app" style="background: linear-gradient(135deg, #D4AF37 0%, #B89626 100%); color: #000000; padding: 14px 28px; border-radius: 8px; font-size: 14px; font-weight: 700; text-decoration: none; display: inline-block;">
                Profiter de mon offre exclusive →
              </a>
            </div>
          </div>
          
          <div style="background: #0A0B0E; padding: 20px 24px; text-align: center; border-top: 1px solid #1E212B; font-size: 11px; color: #64748B;">
            <p style="margin: 0;">Campagne automatisée Brevo • Démonstration pédagogique</p>
            <p style="margin: 6px 0 0 0;"><a href="{{ unsubscribe }}" style="color: #94A3B8; text-decoration: underline;">Se désinscrire</a></p>
          </div>
        </div>
      `,
    },
    email3: {
      id: 'email3',
      step: 'Étape 3 • Relance Personnalisation',
      trigger: 'Déclencheur : Attente de 12 heures + Condition de filtre (Contact n’ayant pas encore cliqué)',
      delay: '+ 12 heures (si aucun clic)',
      badge: 'Relance',
      subject: 'As-tu déjà personnalisé ta toque de graduation ?',
      previewText: 'Plus que quelques toques avec broderie personnalisée réservables pour la promo TDIA 2027.',
      body: (name) => `
        <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0F1014; color: #FAF7F2; border-radius: 16px; overflow: hidden; border: 1px solid #2B2E38;">
          <div style="background: linear-gradient(135deg, #1A1C23 0%, #0F1014 100%); padding: 32px 24px; text-align: center; border-bottom: 2px solid #D4AF37;">
            <p style="margin: 0; color: #D4AF37; font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase;">Dernier rappel d'ingénierie</p>
            <h1 style="margin: 12px 0 0 0; color: #FFFFFF; font-size: 22px; font-weight: 700;">Gravez votre titre d'ingénieur(e) dans l'histoire 🎓</h1>
          </div>
          
          <div style="padding: 32px 24px; background: #13151B;">
            <p style="font-size: 15px; line-height: 1.6; color: #CBD5E1;">
              Bonjour <strong>${name}</strong>,
            </p>
            <p style="font-size: 14px; line-height: 1.6; color: #94A3B8;">
              Votre parcours à l'ENSAH mérite d'être couronné avec élégance. Avez-vous finalisé la personnalisation de votre toque avec la mention officielle :
            </p>
            
            <div style="background: #1C1F28; border: 1px dashed #D4AF37; border-radius: 10px; padding: 18px; text-align: center; margin: 20px 0;">
              <span style="font-family: Georgia, serif; font-size: 18px; color: #FFF1C2; font-weight: 700;">« Ing. ${name} »</span>
              <p style="margin: 6px 0 0 0; font-size: 12px; color: #D4AF37; letter-spacing: 2px;">ENSAH — TDIA — PROMOTION 2027</p>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="https://ensah-graduation-brevo.vercel.app" style="background: linear-gradient(135deg, #D4AF37 0%, #B89626 100%); color: #000000; padding: 14px 28px; border-radius: 8px; font-size: 14px; font-weight: 700; text-decoration: none; display: inline-block;">
                Finaliser ma personnalisation en direct →
              </a>
            </div>
          </div>
          
          <div style="background: #0A0B0E; padding: 20px 24px; text-align: center; border-top: 1px solid #1E212B; font-size: 11px; color: #64748B;">
            <p style="margin: 0;">Relance conditionnelle Brevo • Projet TDIA 3</p>
            <p style="margin: 6px 0 0 0;"><a href="{{ unsubscribe }}" style="color: #94A3B8; text-decoration: underline;">Se désinscrire</a></p>
          </div>
        </div>
      `,
    },
  };

  const current = templates[activeTab];

  const handleCopyHtml = () => {
    navigator.clipboard.writeText(current.body(cleanName));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#12141A] border border-stone-800 rounded-3xl p-6 md:p-8 shadow-2xl">
      {/* En-tête de la section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
              <Mail className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-bold text-white font-serif">
              Scénario Marketing Automation Brevo
            </h3>
          </div>
          <p className="text-xs md:text-sm text-stone-400 mt-1">
            Visualisez les 3 templates d'e-mails professionnels conçus pour le workflow d'automatisation.
          </p>
        </div>

        {/* Workflow chronologique résumé */}
        <div className="flex items-center gap-1.5 text-[11px] bg-[#181B22] p-2 rounded-xl border border-stone-800 text-stone-300 overflow-x-auto">
          <span className="font-semibold text-[#D4AF37]">Inscription</span>
          <span>→</span>
          <span>Bienvenue (T=0)</span>
          <span>→</span>
          <span>+2h Offre -20%</span>
          <span>→</span>
          <span>+12h Relance</span>
        </div>
      </div>

      {/* Onglets des 3 e-mails */}
      <div className="flex flex-wrap gap-2 mt-6">
        <button
          onClick={() => setActiveTab('email1')}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
            activeTab === 'email1'
              ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20'
              : 'bg-stone-900 text-stone-400 hover:text-white border border-stone-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>1. Bienvenue (🎓 Futur ingénieur)</span>
        </button>

        <button
          onClick={() => setActiveTab('email2')}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
            activeTab === 'email2'
              ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20'
              : 'bg-stone-900 text-stone-400 hover:text-white border border-stone-800'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>2. Offre Promo (-20% / 40 DH)</span>
        </button>

        <button
          onClick={() => setActiveTab('email3')}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
            activeTab === 'email3'
              ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20'
              : 'bg-stone-900 text-stone-400 hover:text-white border border-stone-800'
          }`}
        >
          <Send className="w-3.5 h-3.5" />
          <span>3. Relance Conditionnelle</span>
        </button>
      </div>

      {/* Détails du template sélectionné */}
      <div className="mt-6 space-y-4">
        <div className="p-4 rounded-2xl bg-[#171922] border border-stone-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="space-y-1">
            <div className="text-stone-400 flex items-center gap-2">
              <span className="text-[#D4AF37] font-semibold">{current.step}</span> • {current.delay}
            </div>
            <div className="text-stone-200">
              <strong>Objet :</strong> {current.subject}
            </div>
            <div className="text-stone-400 text-[11px]">
              {current.trigger}
            </div>
          </div>

          <button
            onClick={handleCopyHtml}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-[11px] font-medium transition cursor-pointer self-start md:self-auto"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'HTML Copié !' : 'Copier le HTML Brevo'}</span>
          </button>
        </div>

        {/* Aperçu du rendu HTML dans un conteneur simulant un client mail */}
        <div className="border border-stone-800 rounded-2xl overflow-hidden bg-[#0A0B0E] p-4 md:p-6 shadow-inner">
          <div className="flex items-center gap-2 pb-3 mb-4 border-b border-stone-900 text-[11px] text-stone-500">
            <Eye className="w-3.5 h-3.5 text-stone-400" />
            <span>Aperçu client mail responsive (rendu direct pour <strong>{cleanName}</strong>)</span>
          </div>

          <div
            className="max-w-xl mx-auto overflow-hidden rounded-xl border border-stone-800"
            dangerouslySetInnerHTML={{ __html: current.body(cleanName) }}
          />
        </div>
      </div>
    </div>
  );
};
