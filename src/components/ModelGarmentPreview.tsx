import React from 'react';
import { ShirtColor } from '../types';
import { ArtworkRenderer } from './ArtworkRenderer';

interface ModelGarmentPreviewProps {
  modelType?: 'male' | 'female';
  viewSide?: 'front' | 'back';
  shirtColor?: ShirtColor;
  designId?: string | null;
  customImageUrl?: string | null;
  customModelPhotoUrl?: string | null;
  size?: string;
  printScale?: number;
  printOffsetY?: number;
  aspectClass?: string;
}

const MEDIA_MAP: Record<string, Record<'male' | 'female', string>> = {
  'cartagena-mask': {
    male: 'https://image.pollinations.ai/prompt/editorial%20streetwear%20photograph%20of%20real%20adult%20black%20man%20with%20short%20curly%20hair%20and%20light%20beard%20leaning%20against%20warm%20ochre%20colonial%20wall%20in%20Cartagena%20wearing%20charcoal%20black%20cotton%20tshirt%20natural%20sunlight%20realistic%20hands%20and%20fabric%20folds?width=900&height=1200&nologo=true',
    female: 'https://image.pollinations.ai/prompt/editorial%20studio%20fashion%20photograph%20of%20real%20adult%20latina%20woman%20with%20dark%20tied%20hair%20and%20small%20gold%20hoop%20earrings%20wearing%20black%20crewneck%20tshirt%20and%20medium%20blue%20denim%20jeans%20against%20clean%20light%20gray%20studio%20backdrop%20natural%20skin%20texture%20no%20illustration?width=900&height=1200&nologo=true'
  },
  'nativa': {
    male: 'https://image.pollinations.ai/prompt/editorial%20fashion%20campaign%20photo%20of%20real%20adult%20black%20man%20leaning%20against%20warm%20ochre%20wall%20in%20Cartagena%20wearing%20charcoal%20black%20crewneck%20tshirt%20with%20nativa%20multicolor%20afrocentric%20portrait%20print%20natural%20cotton%20texture?width=900&height=1200&nologo=true',
    female: 'https://image.pollinations.ai/prompt/editorial%20fashion%20portrait%20of%20real%20adult%20woman%20in%20Cartagena%20colonial%20street%20with%20bougainvillea%20and%20wooden%20balcony%20wearing%20cream%20cotton%20tshirt%20and%20canvas%20tote%20bag%20natural%20lighting?width=900&height=1200&nologo=true'
  },
  'cartagena-skyline': {
    male: 'https://image.pollinations.ai/prompt/editorial%20fashion%20campaign%20photo%20of%20real%20adult%20black%20man%20leaning%20against%20warm%20ochre%20wall%20in%20Cartagena%20wearing%20light%20oatmeal%20gray%20cotton%20tshirt%20with%20black%20Cartagena%20colonial%20dome%20and%20palm%20print%20natural%20fabric%20folds?width=900&height=1200&nologo=true',
    female: 'https://image.pollinations.ai/prompt/editorial%20fashion%20portrait%20of%20real%20adult%20woman%20in%20Cartagena%20colonial%20street%20with%20wooden%20balcony%20wearing%20light%20cotton%20tshirt%20natural%20daylight%20realistic%20skin?width=900&height=1200&nologo=true'
  },
  'sol-mar-arena': {
    female: 'https://image.pollinations.ai/prompt/editorial%20streetwear%20photo%20of%20real%20adult%20woman%20in%20Cartagena%20colonial%20street%20with%20bougainvillea%20and%20canvas%20tote%20bag%20wearing%20charcoal%20black%20cotton%20tshirt%20with%20sol%20mar%20arena%20hibiscus%20print%20natural%20light?width=900&height=1200&nologo=true',
    male: 'https://image.pollinations.ai/prompt/editorial%20streetwear%20photo%20of%20real%20adult%20black%20man%20in%20Cartagena%20colonial%20street%20wearing%20charcoal%20black%20cotton%20tshirt%20natural%20sunlight%20realistic%20cotton%20folds?width=900&height=1200&nologo=true'
  },
  'palenquera': {
    female: 'https://image.pollinations.ai/prompt/warm%20editorial%20portrait%20of%20real%20adult%20latina%20woman%20with%20long%20brown%20hair%20and%20gold%20hoop%20earrings%20seated%20against%20textured%20cream%20wall%20with%20green%20monstera%20leaf%20wearing%20black%20cotton%20tshirt%20and%20blue%20jeans%20natural%20sunlight?width=900&height=1200&nologo=true',
    male: 'https://image.pollinations.ai/prompt/editorial%20streetwear%20photo%20of%20real%20adult%20black%20man%20in%20Cartagena%20colonial%20street%20wearing%20charcoal%20black%20cotton%20tshirt%20natural%20daylight%20real%20texture?width=900&height=1200&nologo=true'
  },
  'the-moon': {
    female: 'https://image.pollinations.ai/prompt/editorial%20studio%20fashion%20photograph%20of%20real%20adult%20latina%20woman%20with%20tied%20dark%20hair%20and%20gold%20hoop%20earrings%20wearing%20white%20cotton%20tshirt%20and%20blue%20denim%20jeans%20against%20light%20gray%20backdrop%20natural%20lighting?width=900&height=1200&nologo=true',
    male: 'https://image.pollinations.ai/prompt/editorial%20streetwear%20photo%20of%20real%20adult%20black%20man%20in%20Cartagena%20colonial%20street%20wearing%20white%20cotton%20tshirt%20natural%20daylight%20realistic%20fabric%20texture?width=900&height=1200&nologo=true'
  },
  'winged-heart': {
    female: 'https://image.pollinations.ai/prompt/editorial%20studio%20fashion%20portrait%20of%20real%20adult%20woman%20with%20voluminous%20dark%20curly%20hair%20and%20gold%20hoop%20earrings%20smiling%20wearing%20black%20cotton%20tshirt%20and%20blue%20jeans%20against%20light%20gray%20studio%20backdrop?width=900&height=1200&nologo=true',
    male: 'https://image.pollinations.ai/prompt/editorial%20streetwear%20photo%20of%20real%20adult%20black%20man%20in%20Cartagena%20colonial%20street%20wearing%20charcoal%20black%20cotton%20tshirt%20natural%20lighting?width=900&height=1200&nologo=true'
  },
  'fearless': {
    male: 'https://image.pollinations.ai/prompt/editorial%20streetwear%20photo%20of%20real%20adult%20black%20man%20in%20Cartagena%20colonial%20street%20wearing%20charcoal%20black%20cotton%20tshirt%20natural%20lighting%20realistic%20hands%20and%20skin?width=900&height=1200&nologo=true',
    female: 'https://image.pollinations.ai/prompt/warm%20editorial%20portrait%20of%20real%20adult%20latina%20woman%20with%20long%20brown%20hair%20in%20warm%20light%20wearing%20black%20cotton%20tshirt%20and%20denim%20jeans%20natural%20photography?width=900&height=1200&nologo=true'
  }
};

const TONE_FILTERS: Record<string, string> = {
  negro: 'brightness(0.92) contrast(1.06)',
  blanco: 'brightness(1.06) contrast(0.98)',
  marfil: 'brightness(1.03) sepia(0.1)',
  arena: 'brightness(0.97) sepia(0.2)',
  gris: 'brightness(0.84) saturate(0.35)',
  verde: 'brightness(0.75) hue-rotate(115deg) saturate(1.15)',
  azul: 'brightness(0.72) hue-rotate(175deg) saturate(1.15)'
};

export const ModelGarmentPreview: React.FC<ModelGarmentPreviewProps> = ({
  modelType = 'female',
  viewSide = 'front',
  shirtColor = { id: 'negro', name: 'Negro Carbón', hex: '#141416', isDark: true },
  designId = 'cartagena-mask',
  customImageUrl = null,
  customModelPhotoUrl = null,
  size = 'M',
  printScale = 1,
  printOffsetY = 0,
  aspectClass = 'aspect-[3/4]'
}) => {
  const isFemale = modelType === 'female';
  const isBack = viewSide === 'back';
  const sizeScale = { S: 0.96, M: 1.0, L: 1.04, XL: 1.08 }[size] || 1.0;

  const photoUrl =
    customModelPhotoUrl ||
    MEDIA_MAP[designId || 'cartagena-mask']?.[modelType] ||
    (isFemale ? MEDIA_MAP['the-moon'].female : MEDIA_MAP['cartagena-mask'].male);

  const toneFilter = TONE_FILTERS[shirtColor.id] || 'none';

  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden select-none bg-[#FAF8F5]`}>
      <img
        src={photoUrl}
        alt={`Modelo ${isFemale ? 'femenino' : 'masculino'} YES`}
        loading="lazy"
        style={{
          filter: toneFilter,
          transform: `${isBack ? 'scaleX(-1) ' : ''}scale(${sizeScale})`
        }}
        className="w-full h-full object-cover object-top transition-all duration-300"
      />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(17,17,17,0.03) 0%, rgba(17,17,17,0.18) 100%)' }} />
      {designId && (
        <div
          className="absolute z-20 left-1/2 pointer-events-none transition-all duration-200"
          style={{
            top: `calc(${isFemale ? '47%' : '45%'} + ${printOffsetY}px)`,
            width: isFemale ? '31%' : '34%',
            height: isFemale ? '32%' : '35%',
            transform: `translate(-50%, 0%) scale(${printScale})`
          }}
        >
          <div
            className="w-full h-full flex items-center justify-center relative"
            style={{
              mixBlendMode: shirtColor.isDark ? 'screen' : 'multiply',
              opacity: shirtColor.isDark ? 0.94 : 0.9,
              transform: 'perspective(550px) rotateX(2.5deg)'
            }}
          >
            <ArtworkRenderer designId={designId} isDarkShirt={shirtColor.isDark} customImageUrl={customImageUrl} />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'repeating-linear-gradient(175deg, rgba(0,0,0,0.05) 0px, rgba(255,255,255,0.04) 4px, rgba(0,0,0,0.06) 8px)' }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
