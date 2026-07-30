import React, { useState } from 'react';
import { 
  ShieldCheck, Users, Grid, Tag, Bell, 
  Check, X, AlertCircle, TrendingUp, DollarSign, 
  FileText, Plus, Sparkles
} from 'lucide-react';
import { Professional, Category, Coupon, Notification } from '../types';

interface AdminDashboardProps {
  professionals: Professional[];
  categories: Category[];
  coupons: Coupon[];
  onApprovePro: (proId: string) => void;
  onGrantBadge: (proId: string) => void;
  onCreateCoupon: (coupon: Coupon) => void;
  onSendGlobalNotif: (notif: Notification) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  professionals,
  categories,
  coupons,
  onApprovePro,
  onGrantBadge,
  onCreateCoupon,
  onSendGlobalNotif,
}) => {
  const [activeTab, setActiveTab] = useState<'approvals' | 'users' | 'categories' | 'coupons'>('approvals');
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscount, setNewCouponDiscount] = useState(10);
  const [newCouponDesc, setNewCouponDesc] = useState('');

  const handleCreateCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode) return;
    onCreateCoupon({
      code: newCouponCode.toUpperCase(),
      discountPercentage: newCouponDiscount,
      maxDiscount: 100,
      description: newCouponDesc || `${newCouponDiscount}% de Desconto`,
      validUntil: '2026-12-31'
    });
    setNewCouponCode('');
    setNewCouponDesc('');
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-[#6C3BFF] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Painel Administrativo Conecta Serviços</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">Gestão Global da Plataforma</h1>
          <p className="text-xs text-slate-300 mt-1">Moderação de prestadores, auditoria de selos, categorias e cupons de desconto.</p>
        </div>

        {/* Global Admin Metrics */}
        <div className="grid grid-cols-3 gap-3 w-full md:w-auto">
          <div className="bg-white/10 p-3 rounded-2xl text-center backdrop-blur-xs">
            <div className="text-[10px] text-slate-300 font-semibold uppercase">Total GMV</div>
            <div className="text-base font-extrabold text-emerald-400 mt-0.5">R$ 142.800</div>
          </div>
          <div className="bg-white/10 p-3 rounded-2xl text-center backdrop-blur-xs">
            <div className="text-[10px] text-slate-300 font-semibold uppercase">Prestadores</div>
            <div className="text-base font-extrabold text-white mt-0.5">{professionals.length}</div>
          </div>
          <div className="bg-white/10 p-3 rounded-2xl text-center backdrop-blur-xs">
            <div className="text-[10px] text-slate-300 font-semibold uppercase">Comissão Conecta (5%)</div>
            <div className="text-base font-extrabold text-[#8553FF] mt-0.5">R$ 7.140</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-bold">
        <button
          onClick={() => setActiveTab('approvals')}
          className={`pb-2 px-4 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'approvals' ? 'border-[#6C3BFF] text-[#6C3BFF]' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Aprovação & Selos Verificados</span>
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`pb-2 px-4 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'users' ? 'border-[#6C3BFF] text-[#6C3BFF]' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Usuários e Prestadores</span>
        </button>

        <button
          onClick={() => setActiveTab('coupons')}
          className={`pb-2 px-4 border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'coupons' ? 'border-[#6C3BFF] text-[#6C3BFF]' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>Gerenciar Cupons</span>
        </button>
      </div>

      {/* TAB 1: Approvals & Badges */}
      {activeTab === 'approvals' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Aprovação de Cadastros e Auditoria de Documentos</h3>
          <div className="space-y-3">
            {professionals.map((pro) => (
              <div key={pro.id} className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-4 flex-wrap bg-slate-50">
                <div className="flex items-center gap-3">
                  <img src={pro.avatar} alt={pro.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">{pro.name}</span>
                      {pro.verified && (
                        <span className="bg-[#6C3BFF] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                          Selo Conectado
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500">{pro.title} • {pro.city}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {!pro.verified && (
                    <button
                      onClick={() => onGrantBadge(pro.id)}
                      className="bg-[#6C3BFF] text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-xs"
                    >
                      Conceder Selo Verificado
                    </button>
                  )}
                  <button className="bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl">
                    Aprovado
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Users List */}
      {activeTab === 'users' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3">
          <h3 className="text-sm font-bold text-slate-900">Lista de Prestadores Cadastrados</h3>
          <div className="divide-y divide-slate-100">
            {professionals.map((pro) => (
              <div key={pro.id} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900">{pro.name}</div>
                  <div className="text-slate-400">{pro.phone} • {pro.categories.join(', ')}</div>
                </div>
                <div className="text-emerald-600 font-bold">Ativo na Plataforma</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Coupon Generator */}
      {activeTab === 'coupons' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-6">
          <h3 className="text-sm font-bold text-slate-900">Criar Novo Cupom Promocional</h3>
          
          <form onSubmit={handleCreateCouponSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Código (Ex: VERAO20)"
              value={newCouponCode}
              onChange={(e) => setNewCouponCode(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold uppercase"
            />
            <input
              type="number"
              placeholder="Desconto %"
              value={newCouponDiscount}
              onChange={(e) => setNewCouponDiscount(Number(e.target.value))}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold"
            />
            <input
              type="text"
              placeholder="Descrição do Cupom"
              value={newCouponDesc}
              onChange={(e) => setNewCouponDesc(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="col-span-full sm:col-span-1 bg-[#6C3BFF] text-white text-xs font-bold py-2 rounded-xl"
            >
              Gerar Cupom
            </button>
          </form>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="text-xs font-bold text-slate-400">Cupons Ativos</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {coupons.map((c) => (
                <div key={c.code} className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex justify-between items-center text-xs">
                  <div>
                    <span className="font-mono font-bold text-[#6C3BFF]">{c.code}</span>
                    <p className="text-[10px] text-slate-500">{c.description}</p>
                  </div>
                  <span className="font-bold text-slate-900">{c.discountPercentage}% OFF</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
