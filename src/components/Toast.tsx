import React from 'react';
import { Sparkles } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 bg-[#111111] text-white px-5 py-3 shadow-xl border-l-4 border-[#F2B705] text-xs font-semibold flex items-center gap-2 animate-bounce">
      <Sparkles className="w-4 h-4 text-[#F2B705]" />
      <span>{message}</span>
    </div>
  );
};
