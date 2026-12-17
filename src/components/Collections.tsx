import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTION_CARDS, SHIRT_COLORS } from '../data/storeData';
import { ModelGarmentPreview } from './ModelGarmentPreview';

interface CollectionsProps {
  onSelectCollection: (collectionFilter: string) => void;
}

export const Collections: React.FC<CollectionsProps> = ({ onSelectCollection }) => {
  return (
    <section id="colecciones" className="py-16 lg:py-24 bg-white border-b border-black/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#C85A32] mb-1">
              Cápsulas & Líneas Editorial YES
            </p>
            <h2 className="font-brand text-4xl sm:text-5xl font-bold uppercase">
              COLECCIONES
            </h2>
          </div>
          <p className="font-editorial italic text-xl text-black/70">
            “WANT IT. OWN IT.” — Curaduría visual nacida en Cartagena.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {COLLECTION_CARDS.map((col) => {
            const colColor = SHIRT_COLORS.find((c) => c.id === col.colorId) || SHIRT_COLORS[0];
            return (
              <article
                key={col.id}
                className="group border border-black/12 hover:border-[#111111] bg-[#FAF8F5] flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="border-b border-black/10 bg-white overflow-hidden">
                    <ModelGarmentPreview
                      modelType={col.modelType}
                      shirtColor={colColor}
                      designId={col.designId}
                    />
                  </div>
                  <div className="p-4 space-y-2">
                    <h3 className="font-brand text-xl font-bold uppercase">{col.name}</h3>
                    <p className="text-xs font-semibold text-[#1B7A8C]">{col.subtitle}</p>
                    <p className="text-xs text-black/70 leading-relaxed">{col.description}</p>
                  </div>
                </div>
                <div className="p-4 pt-0">
                  <button
                    onClick={() => onSelectCollection(col.filterValue)}
                    className="w-full py-2.5 bg-[#111111] group-hover:bg-[#C85A32] text-white font-brand text-xs font-bold tracking-[0.14em] uppercase transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>EXPLORAR COLECCIÓN</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
