import React, { useState, useEffect } from 'react';
import { Database, Users, Tag, Mail, RefreshCw, CheckCircle2, AlertTriangle, ArrowUpRight } from 'lucide-react';

export const BrevoIntegrationPanel: React.FC = () => {
  const [status, setStatus] = useState<{
    configured: boolean;
    valid?: boolean;
    accountEmail?: string;
    companyName?: string;
    plan?: string;
    listId?: string | null;
    senderEmail?: string;
    message?: string;
  } | null>(null);

  const [loading, setLoading] = useState(false);

  const checkStatus = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/status');
      const data = await res.json();
      setStatus(data);
    } catch {
      setStatus({
        configured: false,
        message: 'Impossible de contacter l\'endpoint /api/status.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkStatus();
  }, []);

  return (
    <div className="bg-[#12141A] border border-stone-800 rounded-3xl p-6 md:p-8 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Database className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-bold text-white">Statut CRM & Démonstration Brevo REST API v3</h3>
          </div>
          <p className="text-xs text-stone-400 mt-1">
            Visualisation en direct de l'état de la connexion backend et des attributs synchronisés.
          </p>
        </div>

        <button
          onClick={checkStatus}
          disabled={loading}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium transition cursor-pointer self-start md:self-auto disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Vérifier la connexion</span>
        </button>
      </div>

      {/* Cartes d'indicateurs Brevo */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {/* État de la Clé API */}
        <div className="p-4 rounded-2xl bg-[#171922] border border-stone-800 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-stone-400">
            <span>Clé API Brevo</span>
            {status?.valid ? (
              <span className="flex items-center gap-1 text-emerald-400 text-[11px] font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Active
              </span>
            ) : (
              <span className="flex items-center gap-1 text-amber-400 text-[11px] font-semibold">
                <AlertTriangle className="w-3.5 h-3.5" /> À configurer
              </span>
            )}
          </div>
          <div className="text-sm font-semibold text-white font-mono truncate">
            {status?.valid ? status.accountEmail : 'BREVO_API_KEY'}
          </div>
          <p className="text-[10px] text-stone-500">
            {status?.valid ? `Compte : ${status.companyName || 'Actif'} (${status.plan})` : 'Définie côté serveur (Vercel)'}
          </p>
        </div>

        {/* Liste Cible */}
        <div className="p-4 rounded-2xl bg-[#171922] border border-stone-800 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-stone-400">
            <span>Liste Brevo</span>
            <Users className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <div className="text-sm font-semibold text-white font-mono">
            {status?.listId ? `ID: ${status.listId}` : 'ID auto / non filtré'}
          </div>
          <p className="text-[10px] text-stone-500 truncate">
            ENSAH TDIA3 — Graduation 2027
          </p>
        </div>

        {/* Attributs Contact */}
        <div className="p-4 rounded-2xl bg-[#171922] border border-stone-800 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-stone-400">
            <span>Attributs personnalisés</span>
            <Tag className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-sm font-semibold text-white">
            10 Attributs mappés
          </div>
          <p className="text-[10px] text-stone-500 truncate">
            FIRSTNAME, LASTNAME, FILIERE, etc.
          </p>
        </div>

        {/* Expéditeur Email */}
        <div className="p-4 rounded-2xl bg-[#171922] border border-stone-800 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-stone-400">
            <span>Expéditeur Campagne</span>
            <Mail className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-sm font-semibold text-white truncate text-xs">
            {status?.senderEmail || 'alyassoulsiham2004@gmail.com'}
          </div>
          <p className="text-[10px] text-stone-500">
            ENSAH Graduation TDIA
          </p>
        </div>
      </div>

      {/* Mini-guide interactif pour la présentation */}
      <div className="mt-6 p-4 rounded-2xl bg-[#0F1116] border border-stone-800 text-xs text-stone-400 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <span className="text-[#D4AF37] font-semibold">Conseil pour l'exposé devant la prof :</span>
          <p>
            Ouvrez votre tableau de bord <a href="https://app.brevo.com/contacts" target="_blank" rel="noreferrer" className="text-white underline hover:text-[#D4AF37] inline-flex items-center gap-0.5">Brevo Contacts <ArrowUpRight className="w-3 h-3" /></a> sur un écran scindé pour observer l'arrivée du contact en temps réel après la soumission du formulaire !
          </p>
        </div>
      </div>
    </div>
  );
};
