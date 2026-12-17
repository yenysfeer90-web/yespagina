import React from 'react';
import { X } from 'lucide-react';
import { ModelGarmentPreview } from '../ModelGarmentPreview';

interface FullscreenPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  previewConfig: any;
  customImageUrl?: string | null;
}

export const FullscreenPreviewModal: React.FC<FullscreenPreviewModalProps> = ({
  isOpen,
  onClose,
  previewConfig,
  customImageUrl
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-lg w-full bg-white p-3 border border-black/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Cerrar vista ampliada"
          className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white border border-black/20 flex items-center justify-center shadow-md z-30 hover:bg-[#FAF8F5]"
        >
          <X className="w-5 h-5" />
        </button>
        <ModelGarmentPreview {...previewConfig} customImageUrl={customImageUrl} aspectClass="aspect-[3/4]" />
      </div>
    </div>
  );
};
