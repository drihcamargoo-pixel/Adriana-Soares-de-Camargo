import React from 'react';
import { 
  HardHat, Hammer, Paintbrush, Zap, Droplet, Trees, Sparkles, 
  Layers, Ruler, Shield, Grid, Wrench, Box, Briefcase, Home, 
  Wind, Waves, LayoutGrid
} from 'lucide-react';
import { Category } from '../types';

interface CategoryGridProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  HardHat,
  Hammer,
  Paintbrush,
  Zap,
  Droplet,
  Trees,
  Sparkles,
  Layers,
  Ruler,
  Shield,
  Grid,
  Wrench,
  Box,
  Briefcase,
  Home,
  Wind,
  Waves,
};

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3 px-1">
        <div>
          <h2 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Categorias Principais</span>
            <span className="text-[11px] font-normal text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
              {categories.length} serviços
            </span>
          </h2>
          <p className="text-xs text-slate-500">Selecione uma especialidade para filtrar profissionais qualificados</p>
        </div>
        {selectedCategory && (
          <button
            onClick={() => onSelectCategory('')}
            className="text-xs font-semibold text-[#6C3BFF] hover:underline flex items-center gap-1"
          >
            Ver Todas
          </button>
        )}
      </div>

      {/* Horizontal Scroll / Responsive Grid */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none snap-x">
        {/* 'All' Category Chip */}
        <button
          onClick={() => onSelectCategory('')}
          className={`snap-start shrink-0 flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-semibold border transition-all ${
            selectedCategory === ''
              ? 'bg-[#6C3BFF] text-white border-[#6C3BFF] shadow-md shadow-[#6C3BFF]/25 scale-102'
              : 'bg-white text-slate-700 border-slate-200 hover:border-[#6C3BFF]/50 hover:bg-[#F8F9FE]'
          }`}
        >
          <div className={`p-1 rounded-lg ${selectedCategory === '' ? 'bg-white/20' : 'bg-slate-100 text-slate-600'}`}>
            <LayoutGrid className="w-4 h-4" />
          </div>
          <span>Todas Categorias</span>
        </button>

        {categories.map((cat) => {
          const IconComponent = ICON_MAP[cat.icon] || Briefcase;
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(isSelected ? '' : cat.id)}
              className={`snap-start shrink-0 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-xs font-medium border transition-all ${
                isSelected
                  ? 'bg-[#6C3BFF] text-white border-[#6C3BFF] shadow-md shadow-[#6C3BFF]/25 scale-102'
                  : 'bg-white text-slate-700 border-slate-200/90 hover:border-[#6C3BFF]/40 hover:bg-[#F8F9FE]'
              }`}
            >
              <div className={`p-1.5 rounded-xl transition-colors ${
                isSelected 
                  ? 'bg-white/20 text-white' 
                  : 'bg-[#F3EFFF] text-[#6C3BFF]'
              }`}>
                <IconComponent className="w-4 h-4" />
              </div>

              <div className="text-left leading-tight">
                <div className="font-semibold">{cat.name}</div>
                <div className={`text-[10px] ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>
                  {cat.count} pros
                </div>
              </div>

              {cat.popular && !isSelected && (
                <span className="ml-1 bg-amber-100 text-amber-800 text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                  Alta Busca
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
