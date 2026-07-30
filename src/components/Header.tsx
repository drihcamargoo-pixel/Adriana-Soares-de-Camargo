import React, { useState } from 'react';
import { 
  Search, MapPin, Bell, Heart, User, ShieldCheck, 
  Briefcase, SlidersHorizontal, ChevronDown, Check,
  Menu, X, Sparkles, MessageSquare
} from 'lucide-react';
import { UserRole, Notification, FilterState } from '../types';

interface HeaderProps {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  notifications: Notification[];
  unreadCount: number;
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenNotifications: () => void;
  onOpenNewRequest: () => void;
  onOpenChat: () => void;
  city: string;
  setCity: (city: string) => void;
  activeTab: 'explore' | 'map' | 'my_requests' | 'provider_dashboard' | 'admin_dashboard';
  setActiveTab: (tab: 'explore' | 'map' | 'my_requests' | 'provider_dashboard' | 'admin_dashboard') => void;
}

export const Header: React.FC<HeaderProps> = ({
  userRole,
  setUserRole,
  filters,
  setFilters,
  notifications,
  unreadCount,
  favoritesCount,
  onOpenFavorites,
  onOpenNotifications,
  onOpenNewRequest,
  onOpenChat,
  city,
  setCity,
  activeTab,
  setActiveTab,
}) => {
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [showRolePicker, setShowRolePicker] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const CITIES = ['São Paulo, SP', 'Rio de Janeiro, RJ', 'Belo Horizonte, MG', 'Curitiba, PR', 'Campinas, SP', 'Porto Alegre, RS'];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-xs transition-all">
      {/* Top Banner Accent */}
      <div className="bg-gradient-to-r from-[#6C3BFF] via-[#8553FF] to-[#6C3BFF] text-white text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 animate-pulse text-lilac-200" />
        <span>Precisa de um serviço urgente? Encontre profissionais verificados em minutos!</span>
        <button 
          onClick={onOpenNewRequest}
          className="ml-2 bg-white/20 hover:bg-white/30 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full transition-all"
        >
          Pedir Orçamento
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab('explore')}
              className="flex items-center gap-2.5 group focus:outline-hidden"
            >
              <div className="w-10 h-10 rounded-xl bg-[#6C3BFF] text-white flex items-center justify-center font-bold text-xl shadow-md shadow-[#6C3BFF]/25 group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-extrabold text-lg text-slate-900 tracking-tight leading-none group-hover:text-[#6C3BFF] transition-colors">
                  Conecta<span className="text-[#6C3BFF]">Serviços</span>
                </span>
                <span className="text-[10px] text-slate-500 font-medium tracking-wide uppercase mt-0.5">
                  Marketplace de Confiança
                </span>
              </div>
            </button>

            {/* Location Selector Pill */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setShowLocationPicker(!showLocationPicker)}
                className="flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200/80 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#6C3BFF]" />
                <span className="max-w-[120px] truncate">{city}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {showLocationPicker && (
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-1 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Selecione a Cidade
                  </div>
                  {CITIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCity(c);
                        setShowLocationPicker(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-[#F3EFFF] hover:text-[#6C3BFF] flex items-center justify-between transition-colors"
                    >
                      {c}
                      {city === c && <Check className="w-3.5 h-3.5 text-[#6C3BFF]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Search Input (Desktop) */}
          <div className="hidden lg:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Qual serviço você procura? Ex: Eletricista, Pintor..."
                value={filters.searchQuery}
                onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-xs font-medium text-slate-800 placeholder-slate-400 rounded-full border border-slate-200 focus:outline-hidden focus:border-[#6C3BFF] focus:ring-2 focus:ring-[#6C3BFF]/20 transition-all"
              />
              {filters.searchQuery && (
                <button 
                  onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Navigation Links & Action Buttons */}
          <div className="hidden md:flex items-center gap-2">
            
            {/* View Tabs */}
            <div className="flex items-center bg-slate-100 p-1 rounded-full text-xs font-medium mr-2">
              <button
                onClick={() => setActiveTab('explore')}
                className={`px-3 py-1.5 rounded-full transition-all ${
                  activeTab === 'explore'
                    ? 'bg-white text-[#6C3BFF] font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Explorar
              </button>
              <button
                onClick={() => setActiveTab('map')}
                className={`px-3 py-1.5 rounded-full transition-all flex items-center gap-1 ${
                  activeTab === 'map'
                    ? 'bg-white text-[#6C3BFF] font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <MapPin className="w-3 h-3" />
                Mapa
              </button>
              {userRole === 'client' && (
                <button
                  onClick={() => setActiveTab('my_requests')}
                  className={`px-3 py-1.5 rounded-full transition-all ${
                    activeTab === 'my_requests'
                      ? 'bg-white text-[#6C3BFF] font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Meus Pedidos
                </button>
              )}
              {userRole === 'provider' && (
                <button
                  onClick={() => setActiveTab('provider_dashboard')}
                  className={`px-3 py-1.5 rounded-full transition-all ${
                    activeTab === 'provider_dashboard'
                      ? 'bg-white text-[#6C3BFF] font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Painel Prestador
                </button>
              )}
              {userRole === 'admin' && (
                <button
                  onClick={() => setActiveTab('admin_dashboard')}
                  className={`px-3 py-1.5 rounded-full transition-all ${
                    activeTab === 'admin_dashboard'
                      ? 'bg-white text-[#6C3BFF] font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Painel Admin
                </button>
              )}
            </div>

            {/* New Job Request Button */}
            {userRole === 'client' && (
              <button
                onClick={onOpenNewRequest}
                className="bg-[#6C3BFF] hover:bg-[#582AD8] text-white text-xs font-semibold px-4 py-2 rounded-full shadow-md shadow-[#6C3BFF]/20 flex items-center gap-1.5 transition-all hover:scale-102 active:scale-98"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Pedir Orçamento</span>
              </button>
            )}

            {/* Chat Icon */}
            <button
              onClick={onOpenChat}
              className="p-2 text-slate-600 hover:text-[#6C3BFF] hover:bg-slate-100 rounded-full transition-colors relative"
              title="Chat e Mensagens"
            >
              <MessageSquare className="w-4 h-4" />
            </button>

            {/* Favorites Icon */}
            <button
              onClick={onOpenFavorites}
              className="p-2 text-slate-600 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors relative"
              title="Meus Favoritos"
            >
              <Heart className="w-4 h-4" />
              {favoritesCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Notification Bell */}
            <button
              onClick={onOpenNotifications}
              className="p-2 text-slate-600 hover:text-[#6C3BFF] hover:bg-slate-100 rounded-full transition-colors relative"
              title="Notificações"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[#6C3BFF] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Role Switcher Dropdown */}
            <div className="relative ml-1">
              <button
                onClick={() => setShowRolePicker(!showRolePicker)}
                className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium px-3 py-1.5 rounded-full transition-all"
              >
                <User className="w-3.5 h-3.5 text-[#8553FF]" />
                <span className="capitalize">
                  {userRole === 'client' ? 'Cliente' : userRole === 'provider' ? 'Prestador' : 'Admin'}
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {showRolePicker && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Alternar Modo
                  </div>
                  
                  <button
                    onClick={() => {
                      setUserRole('client');
                      setActiveTab('explore');
                      setShowRolePicker(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-[#F3EFFF] hover:text-[#6C3BFF] flex items-center justify-between"
                  >
                    <span>Sou Cliente</span>
                    {userRole === 'client' && <Check className="w-3.5 h-3.5 text-[#6C3BFF]" />}
                  </button>

                  <button
                    onClick={() => {
                      setUserRole('provider');
                      setActiveTab('provider_dashboard');
                      setShowRolePicker(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-[#F3EFFF] hover:text-[#6C3BFF] flex items-center justify-between"
                  >
                    <span>Sou Prestador / Pro</span>
                    {userRole === 'provider' && <Check className="w-3.5 h-3.5 text-[#6C3BFF]" />}
                  </button>

                  <button
                    onClick={() => {
                      setUserRole('admin');
                      setActiveTab('admin_dashboard');
                      setShowRolePicker(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-[#F3EFFF] hover:text-[#6C3BFF] flex items-center justify-between"
                  >
                    <span>Painel Admin</span>
                    {userRole === 'admin' && <Check className="w-3.5 h-3.5 text-[#6C3BFF]" />}
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenNewRequest}
              className="bg-[#6C3BFF] text-white p-2 rounded-full shadow-xs"
            >
              <Sparkles className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:bg-slate-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Qual serviço você procura?"
              value={filters.searchQuery}
              onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 text-xs rounded-lg border border-slate-200"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-medium">
            <button
              onClick={() => { setActiveTab('explore'); setMobileMenuOpen(false); }}
              className={`p-2 rounded-lg text-center ${activeTab === 'explore' ? 'bg-[#6C3BFF] text-white font-bold' : 'bg-slate-100 text-slate-700'}`}
            >
              Explorar
            </button>
            <button
              onClick={() => { setActiveTab('map'); setMobileMenuOpen(false); }}
              className={`p-2 rounded-lg text-center ${activeTab === 'map' ? 'bg-[#6C3BFF] text-white font-bold' : 'bg-slate-100 text-slate-700'}`}
            >
              Mapa
            </button>
            {userRole === 'client' && (
              <button
                onClick={() => { setActiveTab('my_requests'); setMobileMenuOpen(false); }}
                className={`p-2 rounded-lg text-center ${activeTab === 'my_requests' ? 'bg-[#6C3BFF] text-white font-bold' : 'bg-slate-100 text-slate-700'}`}
              >
                Meus Pedidos
              </button>
            )}
            {userRole === 'provider' && (
              <button
                onClick={() => { setActiveTab('provider_dashboard'); setMobileMenuOpen(false); }}
                className={`p-2 rounded-lg text-center ${activeTab === 'provider_dashboard' ? 'bg-[#6C3BFF] text-white font-bold' : 'bg-slate-100 text-slate-700'}`}
              >
                Painel Prestador
              </button>
            )}
            {userRole === 'admin' && (
              <button
                onClick={() => { setActiveTab('admin_dashboard'); setMobileMenuOpen(false); }}
                className={`p-2 rounded-lg text-center ${activeTab === 'admin_dashboard' ? 'bg-[#6C3BFF] text-white font-bold' : 'bg-slate-100 text-slate-700'}`}
              >
                Painel Admin
              </button>
            )}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Modo Atual:</span>
            <select
              value={userRole}
              onChange={(e) => setUserRole(e.target.value as UserRole)}
              className="bg-slate-100 text-slate-800 font-bold py-1 px-3 rounded-lg text-xs"
            >
              <option value="client">Cliente</option>
              <option value="provider">Prestador</option>
              <option value="admin">Administrador</option>
            </select>
          </div>
        </div>
      )}
    </header>
  );
};
