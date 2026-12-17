import React from 'react';
import { Layers, Sparkles, ShieldCheck } from 'lucide-react';
import { DESIGN_META } from '../data/storeData';
import { ArtworkRenderer } from './ArtworkRenderer';

interface BrandStoryProps {
  onSelectDesign: (designId: string) => void;
}

export const BrandStory: React.FC<BrandStoryProps> = ({ onSelectDesign }) => {
  return (
    <section id="identidad-artistica" className="py-16 lg:py-24 bg-white border-b border-black/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#C85A32]">
            Identidad Artística & Cultura Cartagenera
          </span>
          <h2 className="font-brand text-4xl sm:text-5xl font-bold uppercase leading-[0.98]">
            DONDE EL STREETWEAR ENCUENTRA LA ILUSTRACIÓN DE AUTOR
          </h2>
          <p className="text-base text-black/75 leading-relaxed">
            Nacida con el pulso vibrante de <strong>Cartagena</strong> y el Caribe, <strong>YES</strong> transforma ilustraciones originales de autor en prendas de moda urbana sobre <strong>100% algodón peruano de 200 gramos</strong> con estampado <strong>DTF</strong> de alta resistencia.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-4 bg-[#FAF8F5] border border-black/12">
              <Layers className="w-4 h-4 text-[#C85A32] mb-2" />
              <h3 className="font-brand text-sm font-bold uppercase">Algodón Peruano 200g</h3>
              <p className="text-xs text-black/65 mt-1">Densidad firme, suavidad y caída estructurada.</p>
            </div>
            <div className="p-4 bg-[#FAF8F5] border border-black/12">
              <Sparkles className="w-4 h-4 text-[#1B7A8C] mb-2" />
              <h3 className="font-brand text-sm font-bold uppercase">Estampado DTF</h3>
              <p className="text-xs text-black/65 mt-1">Colores vivos y detalle fiel al arte original.</p>
            </div>
            <div className="p-4 bg-[#FAF8F5] border border-black/12">
              <ShieldCheck className="w-4 h-4 text-[#111111] mb-2" />
              <h3 className="font-brand text-sm font-bold uppercase">Edición YES</h3>
              <p className="text-xs text-black/65 mt-1">Diseños exclusivos con identidad propia.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {DESIGN_META.map((art) => (
            <button
              key={art.id}
              onClick={() => onSelectDesign(art.id)}
              className="bg-[#FAF8F5] hover:bg-[#EDE6DC] border border-black/12 p-3 flex flex-col items-center justify-between transition-colors text-center"
            >
              <div className="w-20 h-24">
                <ArtworkRenderer designId={art.id} />
              </div>
              <span className="font-brand text-[11px] font-bold uppercase mt-2 leading-tight">{art.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
