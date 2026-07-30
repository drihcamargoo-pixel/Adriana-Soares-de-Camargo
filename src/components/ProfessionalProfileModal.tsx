import React, { useState } from 'react';
import { 
  X, Star, MapPin, ShieldCheck, Heart, MessageSquare, 
  Phone, Share2, Award, Sparkles, Check, 
  ExternalLink, Calendar, CheckCircle2, ThumbsUp
} from 'lucide-react';
import { Professional } from '../types';

interface ProfessionalProfileModalProps {
  professional: Professional | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onRequestQuote: (pro: Professional) => void;
  onStartChat: (pro: Professional) => void;
}

export const ProfessionalProfileModal: React.FC<ProfessionalProfileModalProps> = ({
  professional,
  onClose,
  isFavorite,
  onToggleFavorite,
  onRequestQuote,
  onStartChat,
}) => {
  if (!professional) return null;

  const [activeTab, setActiveTab] = useState<'overview' | 'portfolio' | 'reviews'>('overview');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col relative border border-slate-100">
        
        {/* Sticky Header Bar */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white relative flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="relative">
              <img
                src={professional.avatar}
                alt={professional.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-4 ring-white/20 shadow-lg"
              />
              {professional.verified && (
                <div className="absolute -bottom-1 -right-1 bg-[#6C3BFF] text-white p-1.5 rounded-full shadow-lg" title="Selo de Verificação Conecta">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  {professional.name}
                </h1>
                {professional.verified && (
                  <span className="bg-[#6C3BFF] text-white text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Selo Verificado
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-300 font-medium mt-0.5">
                {professional.title}
              </p>

              <div className="flex items-center gap-4 text-xs text-slate-300 mt-2 flex-wrap">
                <div className="flex items-center gap-1 text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded-md">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{professional.rating.toFixed(1)}</span>
                  <span className="text-slate-400 font-normal">({professional.reviewCount} avaliações)</span>
                </div>

                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-[#8553FF]" />
                  <span>{professional.city} - {professional.neighborhood} ({professional.distanceKm} km de você)</span>
                </div>
              </div>
            </div>

            {/* Top Quick Actions */}
            <div className="flex items-center gap-2 self-start sm:self-center">
              <button
                onClick={handleShare}
                className="p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-semibold flex items-center gap-1 transition-all"
                title="Compartilhar Perfil"
              >
                <Share2 className="w-4 h-4" />
                {copiedLink && <span className="text-[10px] text-emerald-400">Link copiado!</span>}
              </button>

              <button
                onClick={() => onToggleFavorite(professional.id)}
                className={`p-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isFavorite ? 'bg-rose-500 text-white' : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 mt-6 border-b border-white/10 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-2.5 px-3 border-b-2 transition-all ${
                activeTab === 'overview'
                  ? 'border-[#8553FF] text-white font-bold'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Visão Geral
            </button>
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`pb-2.5 px-3 border-b-2 transition-all flex items-center gap-1 ${
                activeTab === 'portfolio'
                  ? 'border-[#8553FF] text-white font-bold'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <span>Portfólio de Fotos</span>
              <span className="bg-white/10 text-white text-[10px] px-1.5 py-0.2 rounded-full">
                {professional.portfolio.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-2.5 px-3 border-b-2 transition-all flex items-center gap-1 ${
                activeTab === 'reviews'
                  ? 'border-[#8553FF] text-white font-bold'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <span>Avaliações</span>
              <span className="bg-white/10 text-white text-[10px] px-1.5 py-0.2 rounded-full">
                {professional.reviews.length}
              </span>
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* TAB 1: Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Bio & Stats Grid */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Sobre o Profissional
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed font-normal">
                  {professional.bio}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center">
                    <div className="text-xs text-slate-400">Experiência</div>
                    <div className="text-base font-extrabold text-slate-900 mt-0.5">{professional.experienceYears} Anos</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center">
                    <div className="text-xs text-slate-400">Serviços Concluídos</div>
                    <div className="text-base font-extrabold text-emerald-600 mt-0.5">{professional.completedJobs}+</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center">
                    <div className="text-xs text-slate-400">Valor Médio</div>
                    <div className="text-xs font-extrabold text-slate-900 mt-1">{professional.avgPriceRange}</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center">
                    <div className="text-xs text-slate-400">Atendimento 24h</div>
                    <div className="text-xs font-extrabold text-slate-900 mt-1">
                      {professional.availableForEmergency ? 'Sim (Emergência)' : 'Horário Comercial'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Skills Tags */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Especialidades e Habilidades
                </h3>
                <div className="flex flex-wrap gap-2">
                  {professional.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-[#F3EFFF] text-[#6C3BFF] text-xs font-semibold px-3 py-1.5 rounded-xl border border-[#6C3BFF]/20 flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Rating Breakdown */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Reputação do Profissional
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <div className="text-xs text-slate-500">Pontualidade</div>
                    <div className="text-sm font-bold text-slate-800 flex items-center gap-1 mt-0.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {professional.ratingBreakdown.punctuality} / 5
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Qualidade da Obra</div>
                    <div className="text-sm font-bold text-slate-800 flex items-center gap-1 mt-0.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {professional.ratingBreakdown.quality} / 5
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Comunicação</div>
                    <div className="text-sm font-bold text-slate-800 flex items-center gap-1 mt-0.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {professional.ratingBreakdown.communication} / 5
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Custo-Benefício</div>
                    <div className="text-sm font-bold text-slate-800 flex items-center gap-1 mt-0.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {professional.ratingBreakdown.value} / 5
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: Portfolio Gallery */}
          {activeTab === 'portfolio' && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Fotos de Obras e Serviços Realizados
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {professional.portfolio.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedImage(item.image)}
                    className="group relative bg-slate-100 rounded-2xl overflow-hidden cursor-pointer border border-slate-200 hover:shadow-md transition-all"
                  >
                    <div className="aspect-video relative overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-end text-white">
                        <div className="text-xs font-bold">{item.title}</div>
                        <div className="text-[10px] text-slate-300 line-clamp-1">{item.description}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Lightbox Modal */}
              {selectedImage && (
                <div 
                  onClick={() => setSelectedImage(null)}
                  className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4"
                >
                  <div className="relative max-w-3xl w-full">
                    <img src={selectedImage} alt="Ampliado" className="w-full h-auto max-h-[80vh] object-contain rounded-2xl" />
                    <button 
                      onClick={() => setSelectedImage(null)}
                      className="absolute top-2 right-2 bg-white/20 text-white p-2 rounded-full"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Reviews */}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Opiniões dos Clientes
                </h3>
                <div className="text-xs text-slate-500 font-semibold">
                  Média ★ {professional.rating.toFixed(1)} de 5.0
                </div>
              </div>

              {professional.reviews.map((rev) => (
                <div key={rev.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={rev.clientAvatar}
                        alt={rev.clientName}
                        className="w-9 h-9 rounded-full object-cover"
                      />
                      <div>
                        <div className="text-xs font-bold text-slate-900">{rev.clientName}</div>
                        <div className="text-[10px] text-slate-400">{rev.date} • {rev.serviceProvided}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 mt-2.5 leading-relaxed">
                    "{rev.comment}"
                  </p>

                  {rev.photos && rev.photos.length > 0 && (
                    <div className="flex gap-2 mt-3">
                      {rev.photos.map((photo, idx) => (
                        <img
                          key={idx}
                          src={photo}
                          alt="Foto do cliente"
                          className="w-16 h-12 object-cover rounded-lg border border-slate-200"
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 flex-wrap flex-shrink-0">
          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/${professional.whatsapp}?text=Olá%20${encodeURIComponent(professional.name)},%20encontrei%20seu%20perfil%20no%20Conecta%20Serviços!`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => {
                onClose();
                onStartChat(professional);
              }}
              className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#6C3BFF]" />
              <span>Abrir Chat</span>
            </button>
          </div>

          <button
            onClick={() => {
              onClose();
              onRequestQuote(professional);
            }}
            className="bg-[#6C3BFF] hover:bg-[#582AD8] text-white px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-md shadow-[#6C3BFF]/25 transition-all hover:scale-102"
          >
            <Sparkles className="w-4 h-4" />
            <span>Solicitar Orçamento Grátis</span>
          </button>
        </div>

      </div>
    </div>
  );
};
