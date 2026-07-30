import React, { useState } from 'react';
import { 
  X, Sparkles, Image, MapPin, Calendar, Clock, 
  DollarSign, Check, AlertCircle, Upload, ShieldCheck
} from 'lucide-react';
import { Professional, Category, ServiceRequest } from '../types';

interface QuoteRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetProvider?: Professional | null;
  categories: Category[];
  onSubmitRequest: (request: Partial<ServiceRequest>) => void;
  userAddress: string;
}

export const QuoteRequestModal: React.FC<QuoteRequestModalProps> = ({
  isOpen,
  onClose,
  targetProvider,
  categories,
  onSubmitRequest,
  userAddress,
}) => {
  if (!isOpen) return null;

  const [category, setCategory] = useState<string>(targetProvider?.categories[0] || 'pedreiros');
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [urgency, setUrgency] = useState<'baixa' | 'media' | 'alta' | 'emergencia'>('media');
  const [preferredDate, setPreferredDate] = useState<string>('2026-08-05');
  const [budgetMin, setBudgetMin] = useState<number>(200);
  const [budgetMax, setBudgetMax] = useState<number>(800);
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([]);
  const [submittedSuccess, setSubmittedSuccess] = useState<boolean>(false);

  const SAMPLE_PHOTOS = [
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600',
  ];

  const handleSimulatePhotoUpload = () => {
    if (uploadedPhotos.length < 3) {
      setUploadedPhotos(prev => [...prev, SAMPLE_PHOTOS[prev.length]]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    onSubmitRequest({
      category,
      title,
      description,
      urgency,
      preferredDate,
      budgetMin,
      budgetMax,
      photos: uploadedPhotos,
      providerId: targetProvider?.id,
      providerName: targetProvider?.name,
      clientAddress: userAddress,
      status: 'solicitado',
    });

    setSubmittedSuccess(true);
    setTimeout(() => {
      setSubmittedSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden my-auto relative border border-slate-100">
        
        {/* Header */}
        <div className="p-5 bg-[#6C3BFF] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold">
                {targetProvider ? `Solicitar Orçamento para ${targetProvider.name}` : 'Novo Pedido de Orçamento'}
              </h2>
              <p className="text-xs text-white/80">Receba propostas sem compromisso e com garantia de qualidade</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedSuccess ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Solicitação Enviada com Sucesso!</h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              Seu pedido já foi distribuído para os profissionais da sua região. Você receberá notificações no chat em breve!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            
            {/* Category Selector */}
            {!targetProvider && (
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Categoria do Serviço *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:outline-hidden focus:border-[#6C3BFF] focus:ring-2 focus:ring-[#6C3BFF]/20"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Título Resumido da Necessidade *
              </label>
              <input
                type="text"
                placeholder="Ex: Instalação de porcelanato na cozinha, Pintura de sala..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 font-medium focus:outline-hidden focus:border-[#6C3BFF] focus:ring-2 focus:ring-[#6C3BFF]/20"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Descrição Detalhada do Trabalho *
              </label>
              <textarea
                rows={3}
                placeholder="Descreva as medidas, estado atual do local, material que já possui, etc..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-800 font-medium focus:outline-hidden focus:border-[#6C3BFF] focus:ring-2 focus:ring-[#6C3BFF]/20"
              ></textarea>
            </div>

            {/* Photos Upload Simulation */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Anexar Fotos do Local
                </label>
                <span className="text-[10px] text-slate-400">Até 3 fotos</span>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                {uploadedPhotos.map((img, i) => (
                  <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-200">
                    <img src={img} alt="Anexo" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setUploadedPhotos(prev => prev.filter((_, idx) => idx !== i))}
                      className="absolute top-1 right-1 bg-black/60 text-white p-0.5 rounded-full"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                {uploadedPhotos.length < 3 && (
                  <button
                    type="button"
                    onClick={handleSimulatePhotoUpload}
                    className="w-20 h-20 rounded-xl border-2 border-dashed border-slate-300 hover:border-[#6C3BFF] bg-slate-50 flex flex-col items-center justify-center gap-1 text-slate-500 hover:text-[#6C3BFF] transition-colors"
                  >
                    <Upload className="w-5 h-5" />
                    <span className="text-[10px] font-semibold">Anexar</span>
                  </button>
                )}
              </div>
            </div>

            {/* Urgency & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Urgência
                </label>
                <select
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800"
                >
                  <option value="baixa">Baixa (Nas próximas semanas)</option>
                  <option value="media">Média (Até 7 dias)</option>
                  <option value="alta">Alta (Até 48h)</option>
                  <option value="emergencia">Emergência (Imediato 24h)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Data Preferencial
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 font-semibold"
                />
              </div>
            </div>

            {/* Budget Range */}
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                <span>Orçamento Estimado (Opcional)</span>
                <span className="text-[#6C3BFF]">R$ {budgetMin} - R$ {budgetMax}</span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={100}
                  max={5000}
                  step={50}
                  value={budgetMax}
                  onChange={(e) => setBudgetMax(Number(e.target.value))}
                  className="w-full accent-[#6C3BFF] h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-[#6C3BFF] hover:bg-[#582AD8] text-white px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-[#6C3BFF]/25 transition-all hover:scale-102"
              >
                <Sparkles className="w-4 h-4" />
                <span>Enviar Solicitação</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
