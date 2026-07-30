import React, { useState } from 'react';
import { 
  MapPin, Star, ShieldCheck, Sparkles, Navigation, 
  Search, SlidersHorizontal, ArrowUpRight, Check
} from 'lucide-react';
import { Professional } from '../types';

interface InteractiveMapProps {
  professionals: Professional[];
  onSelectProfile: (pro: Professional) => void;
  onRequestQuote: (pro: Professional) => void;
  city: string;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  professionals,
  onSelectProfile,
  onRequestQuote,
  city,
}) => {
  const [selectedProId, setSelectedProId] = useState<string | null>(professionals[0]?.id || null);
  const [radiusKm, setRadiusKm] = useState<number>(10);
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(false);

  const filteredPros = professionals.filter(pro => {
    if (pro.distanceKm > radiusKm) return false;
    if (verifiedOnly && !pro.verified) return false;
    return true;
  });

  const selectedPro = professionals.find(p => p.id === selectedProId) || filteredPros[0];

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs flex flex-col md:flex-row h-[620px] relative">
      
      {/* Map Control Sidebar */}
      <div className="w-full md:w-80 bg-slate-50 border-r border-slate-200 p-4 flex flex-col overflow-y-auto shrink-0 z-10">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Navigation className="w-4 h-4 text-[#6C3BFF]" />
              <span>Mapa de Profissionais</span>
            </h3>
            <p className="text-[11px] text-slate-500">{filteredPros.length} prestadores em {city}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="space-y-3 bg-white p-3 rounded-2xl border border-slate-200/80 mb-3 shadow-2xs">
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>Raio de Busca</span>
              <span className="text-[#6C3BFF] font-bold">{radiusKm} km</span>
            </div>
            <input
              type="range"
              min={1}
              max={25}
              value={radiusKm}
              onChange={(e) => setRadiusKm(Number(e.target.value))}
              className="w-full accent-[#6C3BFF] h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer pt-1 border-t border-slate-100">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
              className="rounded-md border-slate-300 text-[#6C3BFF] focus:ring-[#6C3BFF]"
            />
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#6C3BFF]" />
              Apenas Profissionais Verificados
            </span>
          </label>
        </div>

        {/* Pros List on Map */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
          {filteredPros.map((pro) => {
            const isSelected = pro.id === selectedProId;
            return (
              <div
                key={pro.id}
                onClick={() => setSelectedProId(pro.id)}
                className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[#F3EFFF] border-[#6C3BFF] shadow-xs'
                    : 'bg-white border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <img
                    src={pro.avatar}
                    alt={pro.name}
                    className="w-10 h-10 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-slate-900 truncate flex items-center gap-1">
                      {pro.name}
                      {pro.verified && <ShieldCheck className="w-3 h-3 text-[#6C3BFF] shrink-0" />}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">{pro.title}</div>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                      <span className="text-amber-600 font-bold flex items-center gap-0.5">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        {pro.rating.toFixed(1)}
                      </span>
                      <span>• {pro.distanceKm} km de você</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Visual Canvas Map Area */}
      <div className="flex-1 relative bg-slate-900 overflow-hidden flex items-center justify-center">
        
        {/* Map Grid / City Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#2d3748_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-950"></div>

        {/* Simulated Map Roads / SVG Vector Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <path d="M -100 200 Q 300 100 800 400" stroke="#8553FF" strokeWidth="6" fill="none" />
          <path d="M 200 -50 Q 150 300 600 700" stroke="#6C3BFF" strokeWidth="4" fill="none" />
          <path d="M 50 500 L 700 100" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" fill="none" />
          <circle cx="400" cy="300" r="180" stroke="#6C3BFF" strokeWidth="1" strokeDasharray="4,4" fill="none" />
        </svg>

        {/* User Location Marker */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <span className="animate-ping absolute inline-flex h-10 w-10 rounded-full bg-[#6C3BFF] opacity-40"></span>
            <div className="w-6 h-6 rounded-full bg-[#6C3BFF] text-white border-2 border-white flex items-center justify-center shadow-lg">
              <div className="w-2 h-2 rounded-full bg-white"></div>
            </div>
          </div>
          <span className="bg-slate-900/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 border border-slate-700 shadow-md">
            Sua Localização ({city})
          </span>
        </div>

        {/* Professional Pin Markers scattered dynamically */}
        {filteredPros.map((pro, idx) => {
          // Calculate mock offsets on canvas relative to center
          const angle = (idx * 360) / Math.max(filteredPros.length, 1);
          const distanceOffset = Math.min(pro.distanceKm * 18 + 50, 220);
          const rad = (angle * Math.PI) / 180;
          const leftPercent = 50 + (Math.cos(rad) * distanceOffset) / 6;
          const topPercent = 50 + (Math.sin(rad) * distanceOffset) / 6;

          const isSelected = pro.id === selectedProId;

          return (
            <div
              key={pro.id}
              onClick={() => setSelectedProId(pro.id)}
              style={{ left: `${leftPercent}%`, top: `${topPercent}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer transition-all duration-300 ${
                isSelected ? 'scale-125 z-40' : 'hover:scale-110'
              }`}
            >
              <div className={`flex flex-col items-center group`}>
                <div className={`p-1.5 rounded-full border-2 shadow-xl flex items-center gap-1 transition-all ${
                  isSelected 
                    ? 'bg-[#6C3BFF] text-white border-white ring-4 ring-[#6C3BFF]/30' 
                    : 'bg-white text-slate-800 border-slate-200 hover:bg-[#F3EFFF]'
                }`}>
                  <img src={pro.avatar} alt={pro.name} className="w-7 h-7 rounded-full object-cover" />
                  <span className="text-[10px] font-bold px-1 pr-1.5">
                    ★ {pro.rating.toFixed(1)}
                  </span>
                </div>
                <div className={`w-2 h-2 rotate-45 -mt-1 ${isSelected ? 'bg-[#6C3BFF]' : 'bg-white'}`}></div>
              </div>
            </div>
          );
        })}

        {/* Floating Selected Pro Quick Card */}
        {selectedPro && (
          <div className="absolute bottom-4 left-4 right-4 max-w-md mx-auto bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-slate-100 z-50 animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center gap-3">
              <img
                src={selectedPro.avatar}
                alt={selectedPro.name}
                className="w-14 h-14 rounded-2xl object-cover ring-2 ring-[#6C3BFF]/20"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <h4 className="font-bold text-sm text-slate-900 truncate">{selectedPro.name}</h4>
                  {selectedPro.verified && <ShieldCheck className="w-4 h-4 text-[#6C3BFF] shrink-0" />}
                </div>
                <p className="text-xs text-slate-500 truncate">{selectedPro.title}</p>
                <div className="text-xs font-bold text-[#6C3BFF] mt-0.5">{selectedPro.avgPriceRange}</div>
              </div>

              <div className="flex flex-col gap-1.5 shrink-0">
                <button
                  onClick={() => onSelectProfile(selectedPro)}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all"
                >
                  <span>Perfil</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onRequestQuote(selectedPro)}
                  className="bg-[#6C3BFF] hover:bg-[#582AD8] text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Orçamento</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
