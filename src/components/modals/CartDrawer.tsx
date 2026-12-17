import React from 'react';
import { X, Minus, Plus, Trash2, MessageCircle } from 'lucide-react';
import { CartItem, ShirtColor } from '../../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  shirtColors: ShirtColor[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  shirtColors,
  onUpdateQty,
  onRemoveItem
}) => {
  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);

  const formatCOP = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(val);
  };

  const buildWhatsAppOrderUrl = () => {
    const lines = [
      'Hola YES (WANT IT. OWN IT.), quiero solicitar mi pedido:',
      '',
      ...cart.map((item, idx) => {
        const cName = shirtColors.find((c) => c.id === item.colorId)?.name || item.colorId;
        return `${idx + 1}. ${item.name} | ${cName} | Talla ${item.size} | Cant: ${item.qty} | ${formatCOP(item.price * item.qty)}`;
      }),
      '',
      `Total: ${formatCOP(subtotal)}`
    ];
    return `https://wa.me/573001234567?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 flex justify-end" onClick={onClose}>
      <div
        className="bg-white w-full max-w-md h-full p-6 flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 overflow-y-auto space-y-4">
          <div className="flex items-center justify-between border-b border-black/10 pb-3">
            <h3 className="font-brand text-2xl font-bold uppercase">TU CARRITO</h3>
            <button onClick={onClose} aria-label="Cerrar carrito">
              <X className="w-5 h-5" />
            </button>
          </div>
          {cart.length === 0 ? (
            <p className="text-xs text-black/60 py-10 text-center">Tu carrito está vacío.</p>
          ) : (
            cart.map((item) => {
              const cObj = shirtColors.find((c) => c.id === item.colorId);
              return (
                <div key={item.key} className="p-3 bg-[#FAF8F5] border border-black/12 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="font-brand text-sm font-bold uppercase">{item.name}</h4>
                    <p className="text-[11px] text-black/65">
                      {cObj?.name || item.colorId} · Talla {item.size}
                    </p>
                    <p className="text-xs font-bold text-[#C85A32] mt-1">{formatCOP(item.price * item.qty)}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onUpdateQty(item.key, -1)}
                      className="w-6 h-6 border border-black/20 flex items-center justify-center bg-white hover:bg-[#EDE6DC]"
                      aria-label="Disminuir cantidad"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                    <button
                      onClick={() => onUpdateQty(item.key, 1)}
                      className="w-6 h-6 border border-black/20 flex items-center justify-center bg-white hover:bg-[#EDE6DC]"
                      aria-label="Aumentar cantidad"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => onRemoveItem(item.key)}
                      className="p-1 text-black/60 hover:text-[#C85A32]"
                      aria-label="Eliminar artículo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <div className="pt-4 border-t border-black/10 space-y-3">
          <div className="flex items-center justify-between font-brand text-lg font-bold">
            <span>TOTAL</span>
            <span>{formatCOP(subtotal)}</span>
          </div>
          <a
            href={buildWhatsAppOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 bg-[#1D6B52] hover:bg-[#111111] text-white font-brand text-xs font-bold tracking-[0.14em] uppercase flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>PEDIR POR WHATSAPP BUSINESS</span>
          </a>
        </div>
      </div>
    </div>
  );
};
