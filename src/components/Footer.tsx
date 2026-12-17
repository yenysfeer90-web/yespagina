import React, { useState } from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { CartItem, ShirtColor } from '../types';

interface FooterProps {
  cart: CartItem[];
  shirtColors: ShirtColor[];
}

export const Footer: React.FC<FooterProps> = ({ cart, shirtColors }) => {
  const [emailInput, setEmailInput] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  const subtotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);

  const buildWhatsAppOrderUrl = () => {
    const lines = [
      'Hola YES (WANT IT. OWN IT.), quiero solicitar mi pedido:',
      '',
      ...cart.map((item, idx) => {
        const cName = shirtColors.find((c) => c.id === item.colorId)?.name || item.colorId;
        return `${idx + 1}. ${item.name} | ${cName} | Talla ${item.size} | Cant: ${item.qty} | $${(item.price * item.qty).toLocaleString('es-CO')}`;
      }),
      '',
      `Total: $${subtotal.toLocaleString('es-CO')}`
    ];
    return `https://wa.me/573001234567?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setNewsletterSent(true);
    setEmailInput('');
  };

  return (
    <footer className="bg-[#111111] text-[#FAF8F5]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-white/10">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <svg width="32" height="36" viewBox="0 0 44 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <polygon points="22,3 40,13.5 40,34.5 22,45 4,34.5 4,13.5" stroke="#FAF8F5" strokeWidth="3.2" />
              <path d="M31 16.5L22 11.5L13 16.5L13 22L31 26.5L31 32L22 37L13 32" stroke="#FAF8F5" strokeWidth="3.2" strokeLinecap="square" />
            </svg>
            <div>
              <span className="font-brand text-2xl font-bold block leading-none">YES</span>
              <span className="text-[8px] font-bold tracking-[0.16em] uppercase text-white/70">WANT IT. OWN IT.</span>
            </div>
          </div>
          <p className="text-xs text-white/70 max-w-sm leading-relaxed">
            Moda urbana e ilustraciones originales de autor desde Cartagena, Colombia. Algodón peruano 100% de 200 gramos y estampado DTF.
          </p>
          <div className="flex items-center gap-4 text-xs text-white/80">
            <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#F2B705]" /> Cartagena, Colombia</span>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#F2B705]">Instagram</a>
            <a href={buildWhatsAppOrderUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2B705] flex items-center gap-1">
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center">
          <h3 className="font-brand text-2xl font-bold uppercase mb-2">SUSCRÍBETE A NOVEDADES</h3>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-lg">
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="tu@correo.com"
              className="flex-1 px-4 py-3 bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#F2B705]"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#F2B705] hover:bg-[#C85A32] text-[#111111] hover:text-white font-brand text-xs font-bold tracking-[0.14em] uppercase transition-colors"
            >
              UNIRME
            </button>
          </form>
          {newsletterSent && (
            <p className="text-xs text-[#F2B705] mt-2 font-semibold">
              ¡Listo! Quedaste registrado para los lanzamientos de YES.
            </p>
          )}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/60">
        <span>© {new Date().getFullYear()} YES — WANT IT. OWN IT. Todos los derechos reservados.</span>
        <span>Políticas de compra · Envíos y devoluciones · Atención al cliente</span>
      </div>
    </footer>
  );
};
