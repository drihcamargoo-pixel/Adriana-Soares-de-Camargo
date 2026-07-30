import React from 'react';
import { 
  Star, MapPin, ShieldCheck, Heart, MessageSquare, 
  Sparkles, Award, ArrowUpRight, Check
} from 'lucide-react';
import { Professional } from '../types';

interface ProfessionalCardProps {
  professional: Professional;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectProfile: (pro: Professional) => void;
  onRequestQuote: (pro: Professional) => void;
  onStartChat: (pro: Professional) => void;
}

export const ProfessionalCard: React.FC<ProfessionalCardProps> = ({
  professional,
  isFavorite,
  onToggleFavorite,
  onSelectProfile,
  onRequestQuote,
  onStartChat,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between overflow-hidden group">
      
      {/* Top Card Header */}
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          
          {/* Avatar & Badges */}
          <div className="relative">
            <img
              src={professional.avatar}
              alt={professional.name}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-slate-100 group-hover:ring-[#6C3BFF]/40 transition-all"
            />
            {professional.verified && (
              <div className="absolute -bottom-1 -right-1 bg-[#6C3BFF] text-white p-1 rounded-full shadow-md" title="Profissional Verificado pelo Conecta Serviços">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
            )}
          </div>

          {/* Info Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 
                onClick={() => onSelectProfile(professional)}
                className="font-bold text-sm text-slate-900 truncate hover:text-[#6C3BFF] cursor-pointer transition-colors"
              >
                {professional.name}
              </h3>
              {professional.verified && (
                <span className="bg-[#EBE5FF] text-[#6C3BFF] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Check className="w-2.5 h-2.5" /> Verificado
                </span>
              )}
            </div>

            <p className="text-xs font-medium text-slate-600 line-clamp-1 mt-0.5">
              {professional.title}
            </p>

            <div className="flex items-center gap-3 text-xs text-slate-500 mt-2 flex-wrap">
              {/* Rating */}
              <div className="flex items-center gap-1 bg-amber-50 text-amber-900 px-2 py-0.5 rounded-md font-semibold text-[11px]">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>{professional.rating.toFixed(1)}</span>
                <span className="text-slate-400 font-normal">({professional.reviewCount})</span>
              </div>

              {/* Distance */}
              <div className="flex items-center gap-1 text-[11px]">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{professional.neighborhood}, {professional.distanceKm} km</span>
              </div>
            </div>
          </div>

          {/* Favorite Toggle */}
          <button
            onClick={() => onToggleFavorite(professional.id)}
            className={`p-2 rounded-full transition-all ${
              isFavorite
                ? 'text-rose-500 bg-rose-50'
                : 'text-slate-400 hover:text-rose-500 hover:bg-slate-100'
            }`}
            title={isFavorite ? 'Remover dos Favoritos' : 'Salvar Favorito'}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
          </button>
        </div>

        {/* Bio Excerpt */}
        <p className="text-xs text-slate-600 mt-3 line-clamp-2 leading-relaxed">
          {professional.bio}
        </p>

        {/* Key Highlights / Badges */}
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <span className="bg-slate-100 text-slate-700 text-[11px] font-medium px-2.5 py-1 rounded-lg flex items-center gap-1">
            <Award className="w-3 h-3 text-[#6C3BFF]" />
            {professional.experienceYears} anos exp.
          </span>
          <span className="bg-emerald-50 text-emerald-800 text-[11px] font-medium px-2.5 py-1 rounded-lg">
            {professional.completedJobs} trabalhos
          </span>
          {professional.availableForEmergency && (
            <span className="bg-rose-50 text-rose-700 text-[11px] font-semibold px-2.5 py-1 rounded-lg">
              ⚡ Atendimento 24h
            </span>
          )}
        </div>

        {/* Portfolio Mini Preview */}
        {professional.portfolio.length > 0 && (
          <div className="mt-3.5 pt-3 border-t border-slate-100">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              Portfólio de Trabalhos
            </div>
            <div className="grid grid-cols-3 gap-2">
              {professional.portfolio.slice(0, 3).map((item) => (
                <div 
                  key={item.id}
                  onClick={() => onSelectProfile(professional)}
                  className="relative aspect-video rounded-lg overflow-hidden bg-slate-100 cursor-pointer group/img"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Card Footer Actions */}
      <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="text-left">
          <div className="text-[10px] font-medium text-slate-400 uppercase">Preço Estimado</div>
          <div className="text-xs font-bold text-slate-900">{professional.avgPriceRange}</div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onStartChat(professional)}
            className="p-2 bg-white text-slate-700 hover:text-[#6C3BFF] border border-slate-200 hover:border-[#6C3BFF] rounded-xl text-xs font-semibold flex items-center gap-1 transition-all"
            title="Chat com Profissional"
          >
            <MessageSquare className="w-4 h-4" />
          </button>

          <button
            onClick={() => onRequestQuote(professional)}
            className="bg-[#6C3BFF] hover:bg-[#582AD8] text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 shadow-sm transition-all hover:scale-102"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Orçamento</span>
          </button>
        </div>
      </div>

    </div>
  );
};
