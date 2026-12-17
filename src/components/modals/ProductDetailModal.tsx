import React, { useState } from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { Product, CampaignModel } from '../../types';
import { SHIRT_COLORS } from '../../data/storeData';
import { ModelGarmentPreview } from '../ModelGarmentPreview';

interface ProductDetailModalProps {
  product: Product | null;
  modelsList: CampaignModel[];
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, colorId: string, size: string) => void;
  customImageUrl?: string | null;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  modelsList,
  isOpen,
  onClose,
  onAddToCart,
  customImageUrl
}) => {
  const [viewSide, setViewSide] = useState<'front' | 'back'>('front');

  if (!isOpen || !product) return null;

  const assignedModel = modelsList.find((m) => m.id === product.modelId);
  const activeColor = SHIRT_COLORS.find((c) => c.id === product.defaultColor) || SHIRT_COLORS[0];

  const formatCOP = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        id="product-detail-content"
        className="bg-white max-w-4xl w-full border border-black/20 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 bg-[#FAF8F5] border-b md:border-b-0 md:border-r border-black/10">
            <ModelGarmentPreview
              modelType={assignedModel?.gender || product.defaultModel}
              viewSide={viewSide}
              shirtColor={activeColor}
              designId={product.designId}
              customImageUrl={product.customArtworkUrl || customImageUrl}
              customModelPhotoUrl={assignedModel?.photoUrl}
              size="M"
            />
          </div>
          <div className="md:col-span-6 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1B7A8C]">
                  {product.collection}
                </span>
                <button onClick={onClose} aria-label="Cerrar detalle">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <h3 className="font-brand text-3xl font-bold uppercase">{product.name}</h3>
              <p className="font-brand text-2xl font-bold text-[#C85A32]">{formatCOP(product.price)}</p>
              <p className="text-xs text-black/75 leading-relaxed">{product.description}</p>

              <div className="p-3 bg-[#FAF8F5] border border-black/10 text-xs space-y-1">
                <p><strong>Material:</strong> 100% Algodón Peruano · 200 gramos</p>
                <p><strong>Estampado:</strong> Original DTF de alta definición</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setViewSide('front')}
                  className={`flex-1 py-2 text-xs font-bold uppercase border ${
                    viewSide === 'front' ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white border-black/20'
                  }`}
                >
                  Vista Frontal
                </button>
                <button
                  onClick={() => setViewSide('back')}
                  className={`flex-1 py-2 text-xs font-bold uppercase border ${
                    viewSide === 'back' ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white border-black/20'
                  }`}
                >
                  Vista Posterior
                </button>
              </div>
            </div>

            <button
              onClick={() => {
                onAddToCart(product, product.defaultColor, 'M');
                onClose();
              }}
              className="w-full py-3.5 bg-[#111111] hover:bg-[#C85A32] text-white font-brand text-xs font-bold tracking-[0.14em] uppercase transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>AÑADIR AL CARRITO</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
