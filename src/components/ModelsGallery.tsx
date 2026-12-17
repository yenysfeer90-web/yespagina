import React from 'react';
import { CampaignModel } from '../types';
import { SHIRT_COLORS } from '../data/storeData';
import { ModelGarmentPreview } from './ModelGarmentPreview';

interface ModelsGalleryProps {
  modelsList: CampaignModel[];
  onApplyModelToStudio: (modelId: string) => void;
}

export const ModelsGallery: React.FC<ModelsGalleryProps> = ({ modelsList, onApplyModelToStudio }) => {
  return (
    <section id="modelos-yes" className="py-16 lg:py-20 bg-[#FAF8F5] border-b border-black/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#C85A32] mb-1">
              Campaña & Talento · YES Streetwear
            </p>
            <h2 className="font-brand text-3xl sm:text-4xl font-bold uppercase">
              MODELOS DE CAMPAÑA ({modelsList.length})
            </h2>
          </div>
          <p className="text-xs text-black/70 max-w-md">
            Fotografías reales de modelos masculinos y femeninos vistiendo camisetas YES de algodón peruano 200g.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {modelsList.map((mdl) => {
            const mdlColor = SHIRT_COLORS.find((c) => c.id === mdl.defaultColorId) || SHIRT_COLORS[0];
            return (
              <article
                key={mdl.id}
                className="border border-black/12 hover:border-[#111111] bg-white flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="border-b border-black/10 bg-[#FAF8F5]">
                    <ModelGarmentPreview
                      modelType={mdl.gender}
                      shirtColor={mdlColor}
                      designId={mdl.featuredDesignId || 'cartagena-mask'}
                      customModelPhotoUrl={mdl.photoUrl}
                    />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B7A8C]">
                        {mdl.gender === 'female' ? 'Modelo Femenino' : 'Modelo Masculino'}
                      </span>
                      <span className="text-[10px] font-semibold text-black/55">{mdlColor.name}</span>
                    </div>
                    <h3 className="font-brand text-lg font-bold uppercase">{mdl.name}</h3>
                    <p className="text-[11px] font-semibold text-black/80">{mdl.role}</p>
                    <p className="text-xs text-black/65 leading-relaxed">{mdl.bio}</p>
                  </div>
                </div>
                <div className="p-4 pt-0">
                  <button
                    onClick={() => onApplyModelToStudio(mdl.id)}
                    className="w-full py-2.5 bg-[#111111] hover:bg-[#C85A32] text-white font-brand text-xs font-bold tracking-[0.12em] uppercase transition-colors"
                  >
                    PROBAR CON ESTE MODELO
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
