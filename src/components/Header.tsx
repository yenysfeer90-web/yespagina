import React, { useState } from 'react';
import { Search, Shield, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/storeData';

interface HeaderProps {
  cartCount: number;
  favoritesCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectCollectionFilter: (collection: string) => void;
  onOpenCart: () => void;
  onOpenFavorites: () => void;
  onOpenAccount: () => void;
  onOpenAdmin: () => void;
  isAdminAuthenticated: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  favoritesCount,
  searchQuery,
  onSearchChange,
  onSelectCollectionFilter,
  onOpenCart,
  onOpenFavorites,
  onOpenAccount,
  onOpenAdmin,
  isAdminAuthenticated
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNavClick = (filter: string) => {
    setMobileMenuOpen(false);
    onSelectCollectionFilter(filter);
    const shopEl = document.getElementById('tienda');
    if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-black/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logotipo oficial YES */}
        <a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')} className="inline-flex items-center gap-2.5 select-none shrink-0">
          <svg width="34" height="38" viewBox="0 0 44 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon points="22,3 40,13.5 40,34.5 22,45 4,34.5 4,13.5" stroke="#111111" strokeWidth="3.2" strokeLinejoin="miter" />
            <path d="M31 16.5L22 11.5L13 16.5L13 22L31 26.5L31 32L22 37L13 32" stroke="#111111" strokeWidth="3.2" strokeLinecap="square" strokeLinejoin="miter" />
            <line x1="22" y1="3" x2="22" y2="11.5" stroke="#111111" strokeWidth="2.6" />
            <line x1="22" y1="37" x2="22" y2="45" stroke="#111111" strokeWidth="2.6" />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-brand text-3xl sm:text-[32px] font-bold tracking-[-0.02em] leading-[0.85] text-[#111111]">YES</span>
            <span className="text-[8.5px] font-extrabold tracking-[0.16em] uppercase mt-1 text-[#111111]">WANT IT. OWN IT.</span>
          </div>
        </a>

        {/* Menú principal de navegación */}
        <nav className="hidden xl:flex items-center gap-6">
          {NAV_LINKS.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleNavClick(item.filter)}
              className="font-brand text-[14px] font-bold tracking-[0.07em] uppercase text-[#111111] hover:text-[#C85A32] transition-colors py-1 flex items-center gap-1.5"
            >
              <span>{item.label}</span>
              {item.badge && (
                <span className="px-1.5 py-0.5 text-[10px] font-sans font-bold bg-[#C85A32] text-white">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Acciones derechas */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden md:flex items-center border border-black/20 bg-[#FAF8F5] px-3 py-1.5 w-44 lg:w-56">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar diseño o colección..."
              aria-label="Buscar diseños y colecciones"
              className="w-full bg-transparent text-xs focus:outline-none"
            />
            {searchQuery && (
              <button onClick={() => onSearchChange('')} className="text-black/60 hover:text-black mr-1" aria-label="Limpiar búsqueda">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <Search className="w-3.5 h-3.5 text-black/60 shrink-0" />
          </div>

          <button
            onClick={onOpenAdmin}
            className={`p-2 transition-colors flex items-center gap-1.5 border ${
              isAdminAuthenticated ? 'bg-[#111111] text-[#F2B705] border-[#111111]' : 'hover:bg-[#EDE6DC] border-transparent'
            }`}
            aria-label="Usuario administrador"
            title="Acceso Administrador"
          >
            <Shield className="w-4 h-4" />
            {isAdminAuthenticated && <span className="hidden text-[10px] font-bold uppercase sm:inline">Admin</span>}
          </button>

          <button
            onClick={onOpenAccount}
            className="p-2 hover:bg-[#EDE6DC] transition-colors"
            aria-label="Cuenta de usuario"
          >
            <User className="w-5 h-5" />
          </button>

          <button
            onClick={onOpenFavorites}
            className="relative p-2 hover:bg-[#EDE6DC] transition-colors"
            aria-label="Favoritos"
          >
            <Heart className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#C85A32] text-white text-[10px] font-bold flex items-center justify-center rounded-full">
              {favoritesCount}
            </span>
          </button>

          <button
            onClick={onOpenCart}
            className="relative p-2 hover:bg-[#EDE6DC] transition-colors"
            aria-label="Carrito de compras"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#111111] text-white text-[10px] font-bold flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 border border-black/15"
            aria-label="Menú móvil"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú y buscador móvil */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#FAF8F5] border-t border-black/10 px-4 py-4 space-y-4 shadow-xl">
          <div className="flex items-center border border-black/20 bg-white px-3 py-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar diseño o colección..."
              className="w-full bg-transparent text-xs focus:outline-none"
            />
            <Search className="w-4 h-4 text-black/60" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleNavClick(item.filter)}
                className="text-left py-2 px-3 font-brand text-xs font-bold uppercase border border-black/10 bg-white hover:bg-[#EDE6DC]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
