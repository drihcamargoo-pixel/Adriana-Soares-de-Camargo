import React, { useState } from 'react';
import { 
  DollarSign, Briefcase, Calendar, Star, ShieldCheck, 
  Upload, Sparkles, CheckCircle2, TrendingUp, Users, 
  Clock, Plus, MessageSquare, ArrowUpRight
} from 'lucide-react';
import { Professional, ServiceRequest } from '../types';

interface ProviderDashboardProps {
  provider: Professional;
  requests: ServiceRequest[];
  onOpenChat: (reqId: string) => void;
  onSendProposal: (reqId: string, amount: number) => void;
}

export const ProviderDashboard: React.FC<ProviderDashboardProps> = ({
  provider,
  requests,
  onOpenChat,
  onSendProposal,
}) => {
  const [activeTab, setActiveTab] = useState<'leads' | 'agenda' | 'financial' | 'portfolio'>('leads');
  const [proposalAmount, setProposalAmount] = useState<number>(350);
  const [selectedReqId, setSelectedReqId] = useState<string | null>(null);

  const pendingRequests = requests.filter(r => r.status === 'solicitado' || r.status === 'orcamento_recebido');

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img src={provider.avatar} alt={provider.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-[#6C3BFF]" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold">{provider.name}</h1>
              {provider.verified && (
                <span className="bg-[#6C3BFF] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Selo Verificado
                </span>
              )}
            </div>
            <p className="text-xs text-slate-300 mt-0.5">{provider.title}</p>
          </div>
        </div>

        {/* Financial Overview Metrics */}
        <div className="grid grid-cols-3 gap-3 w-full md:w-auto">
          <div className="bg-white/10 p-3 rounded-2xl text-center backdrop-blur-xs">
            <div className="text-[10px] text-slate-300 font-semibold uppercase">Ganhos no Mês</div>
            <div className="text-base font-extrabold text-emerald-400 mt-0.5">R$ 4.280</div>
          </div>
          <div className="bg-white/10 p-3 rounded-2xl text-center backdrop-blur-xs">
            <div className="text-[10px] text-slate-300 font-semibold uppercase">Propostas Enviadas</div>
            <div className="text-base font-extrabold text-white mt-0.5">18</div>
          </div>
          <div className="bg-white/10 p-3 rounded-2xl text-center backdrop-blur-xs">
            <div className="text-[10px] text-slate-300 font-semibold uppercase">Nota Média</div>
            <div className="text-base font-extrabold text-amber-400 mt-0.5">★ {provider.rating.toFixed(1)}</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-bold">
        <button
          onClick={() => setActiveTab('leads')}
          className={`pb-2 px-4 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'leads' ? 'border-[#6C3BFF] text-[#6C3BFF]' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Pedidos Recebidos (Leads)</span>
          <span className="bg-[#6C3BFF] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
            {pendingRequests.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('financial')}
          className={`pb-2 px-4 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'financial' ? 'border-[#6C3BFF] text-[#6C3BFF]' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>Controle Financeiro</span>
        </button>

        <button
          onClick={() => setActiveTab('portfolio')}
          className={`pb-2 px-4 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'portfolio' ? 'border-[#6C3BFF] text-[#6C3BFF]' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Upload className="w-4 h-4" />
          <span>Gerenciar Portfólio</span>
        </button>
      </div>

      {/* TAB 1: Leads Inbox */}
      {activeTab === 'leads' && (
        <div className="space-y-4">
          {pendingRequests.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 space-y-2">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">Sua caixa de pedidos está em dia!</h3>
              <p className="text-xs text-slate-500">Novos pedidos de clientes da sua região aparecerão automaticamente aqui.</p>
            </div>
          ) : (
            pendingRequests.map((req) => (
              <div key={req.id} className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="bg-[#F3EFFF] text-[#6C3BFF] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                        {req.category}
                      </span>
                      <span className="text-xs text-slate-400">• {req.clientAddress}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mt-1">{req.title}</h3>
                    <p className="text-xs text-slate-600 mt-1">{req.description}</p>
                  </div>

                  <div className="text-right">
                    <div className="text-xs text-slate-400">Cliente</div>
                    <div className="font-bold text-slate-900 text-xs">{req.clientName}</div>
                  </div>
                </div>

                {/* Send Quote Inline */}
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-700">Seu Valor Proposto (R$):</span>
                    <input
                      type="number"
                      value={proposalAmount}
                      onChange={(e) => setProposalAmount(Number(e.target.value))}
                      className="bg-white border border-slate-300 rounded-lg px-2.5 py-1 text-xs font-bold w-28"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenChat(req.id)}
                      className="bg-white border border-slate-300 text-slate-800 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#6C3BFF]" />
                      <span>Abrir Chat</span>
                    </button>
                    <button
                      onClick={() => onSendProposal(req.id, proposalAmount)}
                      className="bg-[#6C3BFF] hover:bg-[#582AD8] text-white text-xs font-bold px-4 py-1.5 rounded-xl shadow-xs"
                    >
                      Enviar Proposta de R$ {proposalAmount},00
                    </button>
                  </div>
                </div>

              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: Financial */}
      {activeTab === 'financial' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-6">
          <h3 className="text-sm font-bold text-slate-900">Histórico de Recebimentos e Saques</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
              <div className="text-xs text-emerald-800 font-semibold">Saldo Disponível para Saque</div>
              <div className="text-2xl font-black text-emerald-900 mt-1">R$ 2.450,00</div>
              <button className="mt-3 bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl">
                Sacar via PIX
              </button>
            </div>
            <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
              <div className="text-xs text-blue-800 font-semibold">Em Garantia (Serviços em Andamento)</div>
              <div className="text-2xl font-black text-blue-900 mt-1">R$ 1.830,00</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div className="text-xs text-slate-600 font-semibold">Taxa da Plataforma</div>
              <div className="text-2xl font-black text-slate-900 mt-1">5%</div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Portfolio Manager */}
      {activeTab === 'portfolio' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900">Seu Portfólio de Obras</h3>
            <button className="bg-[#6C3BFF] text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1">
              <Plus className="w-4 h-4" /> Adicionar Foto de Trabalho
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {provider.portfolio.map((p) => (
              <div key={p.id} className="relative rounded-2xl overflow-hidden border border-slate-200 group aspect-video">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60 text-white p-3 flex flex-col justify-end text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="font-bold">{p.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
