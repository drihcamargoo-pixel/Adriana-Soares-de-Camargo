import React, { useState } from 'react';
import { 
  FileText, Clock, CheckCircle2, Heart, Tag, 
  Phone, MessageSquare, ArrowRight, ShieldCheck, 
  Sparkles, AlertCircle, Trash2, ExternalLink
} from 'lucide-react';
import { ServiceRequest, Professional, Coupon } from '../types';

interface ClientDashboardProps {
  requests: ServiceRequest[];
  favorites: Professional[];
  coupons: Coupon[];
  onOpenNewRequest: () => void;
  onSelectPro: (pro: Professional) => void;
  onOpenChatWithPro: (proId: string) => void;
  onOpenPayment: (amount: number, title: string) => void;
}

export const ClientDashboard: React.FC<ClientDashboardProps> = ({
  requests,
  favorites,
  coupons,
  onOpenNewRequest,
  onSelectPro,
  onOpenChatWithPro,
  onOpenPayment,
}) => {
  const [activeTab, setActiveTab] = useState<'requests' | 'favorites' | 'coupons'>('requests');

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      
      {/* Top Welcome Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-[#6C3BFF] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Área do Cliente</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Seus Pedidos & Serviços
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Acompanhe orçamentos, converse com prestadores e gerencie suas contratações com a garantia de segurança Conecta Serviços.
          </p>
        </div>

        <button
          onClick={onOpenNewRequest}
          className="bg-[#6C3BFF] hover:bg-[#582AD8] text-white text-xs font-bold px-5 py-3 rounded-2xl shadow-lg shadow-[#6C3BFF]/30 flex items-center gap-2 transition-all hover:scale-103 shrink-0 relative z-10"
        >
          <Sparkles className="w-4 h-4" />
          <span>Solicitar Novo Orçamento</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-bold">
        <button
          onClick={() => setActiveTab('requests')}
          className={`pb-2 px-4 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'requests'
              ? 'border-[#6C3BFF] text-[#6C3BFF]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Minhas Solicitações</span>
          <span className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded-full font-bold">
            {requests.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('favorites')}
          className={`pb-2 px-4 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'favorites'
              ? 'border-[#6C3BFF] text-[#6C3BFF]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>Profissionais Favoritos</span>
          <span className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded-full font-bold">
            {favorites.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('coupons')}
          className={`pb-2 px-4 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'coupons'
              ? 'border-[#6C3BFF] text-[#6C3BFF]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>Meus Cupons & Descontos</span>
          <span className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded-full font-bold">
            {coupons.length}
          </span>
        </button>
      </div>

      {/* TAB CONTENT: Requests */}
      {activeTab === 'requests' && (
        <div className="space-y-4">
          {requests.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 space-y-3">
              <FileText className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">Você ainda não possui pedidos de orçamento</h3>
              <p className="text-xs text-slate-500">Clique no botão abaixo para encontrar profissionais capacitados na sua área.</p>
              <button
                onClick={onOpenNewRequest}
                className="bg-[#6C3BFF] text-white text-xs font-bold px-4 py-2 rounded-xl"
              >
                Criar Primeiro Pedido
              </button>
            </div>
          ) : (
            requests.map((req) => (
              <div
                key={req.id}
                className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-all space-y-4"
              >
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="bg-[#F3EFFF] text-[#6C3BFF] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                        {req.category}
                      </span>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                        req.status === 'orcamento_recebido' ? 'bg-amber-100 text-amber-800' :
                        req.status === 'agendado' ? 'bg-blue-100 text-blue-800' :
                        req.status === 'concluido' ? 'bg-emerald-100 text-emerald-800' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {req.status === 'orcamento_recebido' ? 'Orçamento Recebido' :
                         req.status === 'agendado' ? 'Agendado' :
                         req.status === 'concluido' ? 'Concluído' : 'Solicitado'}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 mt-1.5">{req.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{req.description}</p>
                  </div>

                  <div className="text-right text-xs">
                    <div className="text-slate-400">Data Preferencial</div>
                    <div className="font-bold text-slate-800 mt-0.5">{req.preferredDate}</div>
                  </div>
                </div>

                {/* Proposals Received */}
                {req.proposals.length > 0 && (
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                    <div className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
                      <span>Proposta de Profissional</span>
                      <span className="text-[#6C3BFF]">R$ {req.proposals[0].amount},00</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={req.proposals[0].providerAvatar}
                          alt={req.proposals[0].providerName}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <div className="text-xs font-bold text-slate-900">{req.proposals[0].providerName}</div>
                          <div className="text-[11px] text-slate-500">{req.proposals[0].notes}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {req.providerId && (
                          <button
                            onClick={() => onOpenChatWithPro(req.providerId!)}
                            className="bg-white border border-slate-300 text-slate-800 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-[#6C3BFF]" />
                            <span>Conversar</span>
                          </button>
                        )}

                        <button
                          onClick={() => onOpenPayment(req.proposals[0].amount, req.title)}
                          className="bg-[#6C3BFF] text-white text-xs font-bold px-4 py-1.5 rounded-xl shadow-xs"
                        >
                          Aceitar & Pagar
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB CONTENT: Favorites */}
      {activeTab === 'favorites' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {favorites.length === 0 ? (
            <div className="col-span-full bg-white rounded-3xl p-8 text-center border border-slate-200 space-y-2">
              <Heart className="w-10 h-10 text-slate-300 mx-auto" />
              <div className="text-sm font-bold text-slate-800">Sua lista de favoritos está vazia</div>
              <p className="text-xs text-slate-500">Clique no ícone de coração nos cards de profissionais para salvá-los aqui.</p>
            </div>
          ) : (
            favorites.map((pro) => (
              <div key={pro.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center gap-3">
                <img src={pro.avatar} alt={pro.name} className="w-12 h-12 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-xs text-slate-900 truncate">{pro.name}</div>
                  <div className="text-[11px] text-slate-500 truncate">{pro.title}</div>
                  <div className="text-[10px] text-amber-600 font-bold mt-0.5">★ {pro.rating.toFixed(1)}</div>
                </div>
                <button
                  onClick={() => onSelectPro(pro)}
                  className="bg-[#6C3BFF] text-white text-xs font-bold px-3 py-1.5 rounded-xl"
                >
                  Ver Perfil
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB CONTENT: Coupons */}
      {activeTab === 'coupons' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {coupons.map((c) => (
            <div key={c.code} className="bg-gradient-to-br from-[#6C3BFF] to-[#582AD8] text-white p-5 rounded-3xl shadow-md relative overflow-hidden">
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/80">Cupom de Desconto</div>
              <div className="text-2xl font-black mt-1">{c.discountPercentage}% OFF</div>
              <div className="text-xs text-white/90 mt-2 font-medium">{c.description}</div>

              <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs">
                <span className="font-mono font-bold bg-white/20 px-2.5 py-1 rounded-lg">{c.code}</span>
                <span className="text-[10px] text-white/70">Válido até {c.validUntil}</span>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
