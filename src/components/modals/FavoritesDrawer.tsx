import React from 'react';
import { X, Trash2 } from 'lucide-react';
import { Product } from '../../types';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: string[];
  products: Product[];
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (product: Product, colorId: string, size: string) => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  favorites,
  products,
  onToggleFavorite,
  onAddToCart
}) => {
  if (!isOpen) return null;

  const favProducts = products.filter((p) => favorites.includes(p.id));

  const formatCOP = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 flex justify-end" onClick={onClose}>
      <div
        className="bg-white w-full max-w-md h-full p-6 flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 overflow-y-auto space-y-4">
          <div className="flex items-center justify-between border-b border-black/10 pb-3">
            <h3 className="font-brand text-2xl font-bold uppercase">FAVORITOS ({favProducts.length})</h3>
            <button onClick={onClose} aria-label="Cerrar favoritos">
              <X className="w-5 h-5" />
            </button>
          </div>
          {favProducts.length === 0 ? (
            <p className="text-xs text-black/60 py-10 text-center">No has guardado prendas en favoritos.</p>
          ) : (
            favProducts.map((p) => (
              <div key={p.id} className="p-3 bg-[#FAF8F5] border border-black/12 flex items-center justify-between gap-3">
                <div>
                  <h4 className="font-brand text-sm font-bold uppercase">{p.name}</h4>
                  <p className="text-xs font-bold text-[#C85A32]">{formatCOP(p.price)}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      onAddToCart(p, p.defaultColor, 'M');
                      onClose();
                    }}
                    className="px-2.5 py-1.5 bg-[#111111] text-white text-[10px] font-bold uppercase hover:bg-[#C85A32]"
                  >
                    Añadir
                  </button>
                  <button
                    onClick={() => onToggleFavorite(p.id)}
                    className="p-1.5 border border-black/20 hover:bg-black hover:text-white"
                    aria-label="Quitar de favoritos"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
