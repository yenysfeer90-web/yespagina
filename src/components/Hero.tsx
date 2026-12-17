import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ModelGarmentPreview } from './ModelGarmentPreview';
import { SHIRT_COLORS } from '../data/storeData';

interface HeroProps {
  onExploreClick: () => void;
  onStudioClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onStudioClick }) => {
  return (
    <section id="inicio" className="bg-[#FAF8F5] border-b border-black/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-black/15">
            <span className="w-2 h-2 bg-[#1B7A8C]" />
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase">
              YES · WANT IT. OWN IT. · Algodón Peruano 200g
            </span>
          </div>

          <h1 className="font-brand text-5xl sm:text-6xl xl:text-7xl font-bold uppercase tracking-[-0.02em] leading-[0.94]">
            NOT MADE TO
            <span className="block text-[#C85A32]">BLEND IN.</span>
          </h1>

          <p className="text-base text-black/75 leading-relaxed max-w-md">
            Streetwear de autor con ilustraciones originales inspiradas en Cartagena y el Caribe. Confeccionadas en algodón peruano 100% de 200 gramos con estampado DTF de alta fidelidad.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={onExploreClick}
              className="inline-flex items-center justify-center gap-3 bg-[#111111] hover:bg-[#C85A32] text-white font-brand text-sm sm:text-base font-bold tracking-[0.14em] uppercase px-8 py-4 transition-colors"
            >
              <span>EXPLORAR COLECCIÓN</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onStudioClick}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#EDE6DC] text-[#111111] border border-[#111111] font-brand text-sm sm:text-base font-bold tracking-[0.14em] uppercase px-7 py-4 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#C85A32]" />
              <span>PROBADOR VIRTUAL</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="border border-black/15 bg-white shadow-sm">
            <ModelGarmentPreview
              modelType="male"
              shirtColor={SHIRT_COLORS[0]}
              designId="cartagena-mask"
              size="L"
            />
            <div className="px-4 py-2.5 bg-white border-t border-black/10 flex items-center justify-between text-xs">
              <span className="font-brand font-bold uppercase">Cartagena Máscara Geométrica</span>
              <span className="text-black/60 font-semibold">Algodón 200g</span>
            </div>
          </div>
          <div className="border border-black/15 bg-white shadow-sm sm:translate-y-6">
            <ModelGarmentPreview
              modelType="female"
              shirtColor={SHIRT_COLORS[2]}
              designId="the-moon"
              size="M"
            />
            <div className="px-4 py-2.5 bg-white border-t border-black/10 flex items-center justify-between text-xs">
              <span className="font-brand font-bold uppercase">The Moon Is Magic Here</span>
              <span className="text-black/60 font-semibold">DTF Original</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
