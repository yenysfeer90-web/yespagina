import React from 'react';
import { X } from 'lucide-react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  favoritesCount: number;
  cartCount: number;
  onGoToStudio: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  favoritesCount,
  cartCount,
  onGoToStudio
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white max-w-sm w-full p-6 border border-black/25 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <span className="font-brand text-2xl font-bold uppercase">YES · WANT IT. OWN IT.</span>
          <button onClick={onClose} aria-label="Cerrar cuenta">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-black/75 leading-relaxed">
          Acceso de cliente YES. Tienes {favoritesCount} favoritos y {cartCount} prendas en tu carrito.
        </p>
        <button
          onClick={() => {
            onClose();
            onGoToStudio();
          }}
          className="w-full py-2.5 bg-[#111111] hover:bg-[#C85A32] text-white font-brand text-xs font-bold tracking-[0.14em] uppercase transition-colors"
        >
          IR AL PROBADOR VIRTUAL
        </button>
      </div>
    </div>
  );
};
