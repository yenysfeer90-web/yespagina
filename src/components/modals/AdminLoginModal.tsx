import React, { useState } from 'react';
import { Lock, Shield, X } from 'lucide-react';
import { ADMIN_PASSCODE } from '../../data/storeData';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === ADMIN_PASSCODE) {
      setError(false);
      setPasscode('');
      onSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white max-w-md w-full p-6 border border-black/20 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-black/10 pb-3">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#C85A32]" />
            <h3 className="font-brand text-xl font-bold uppercase">ACCESO ADMINISTRADOR YES</h3>
          </div>
          <button onClick={onClose} aria-label="Cerrar login administrador">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-black/70 leading-relaxed">
          Ingresa la contraseña de administrador (Acua1609) para agregar o editar productos, ilustraciones y modelos de campaña en tiempo real.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-1.5">
              Contraseña de Administrador
            </label>
            <input
              type="password"
              required
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                setError(false);
              }}
              placeholder="Ingresa la contraseña..."
              className="w-full px-3.5 py-2.5 border border-black/25 bg-[#FAF8F5] text-sm focus:outline-none focus:border-[#111111]"
              autoFocus
            />
            {error && (
              <p className="text-xs font-semibold text-[#C85A32] mt-1.5">
                Contraseña incorrecta. (Pista: Acua1609)
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#111111] hover:bg-[#C85A32] text-white font-brand text-xs font-bold tracking-[0.14em] uppercase transition-colors flex items-center justify-center gap-2"
          >
            <Shield className="w-4 h-4" />
            <span>INICIAR SESIÓN ADMINISTRADOR</span>
          </button>
        </form>
      </div>
    </div>
  );
};
