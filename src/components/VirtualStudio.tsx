import React, { useState } from 'react';
import { Maximize2, RefreshCw, Upload, ShoppingBag, Sparkles } from 'lucide-react';
import { DESIGN_META, SHIRT_COLORS, SIZES } from '../data/storeData';
import { ModelGarmentPreview } from './ModelGarmentPreview';

interface VirtualStudioProps {
  onAddToCart: (item: { productId: string; name: string; designId: string; colorId: string; size: string; price: number }) => void;
  onOpenFullscreen: (previewProps: any) => void;
}

export const VirtualStudio: React.FC<VirtualStudioProps> = ({ onAddToCart, onOpenFullscreen }) => {
  const [studioDesignId, setStudioDesignId] = useState('cartagena-mask');
  const [studioColorId, setStudioColorId] = useState('negro');
  const [studioSize, setStudioSize] = useState('M');
  const [studioModel, setStudioModel] = useState<'male' | 'female'>('male');
  const [studioViewSide, setStudioViewSide] = useState<'front' | 'back'>('front');
  const [printScale, setPrintScale] = useState(1.0);
  const [printOffsetY, setPrintOffsetY] = useState(0);
  const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);

  const formatCOP = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(val);
  };

  const activeDesign =
    studioDesignId === 'custom'
      ? { id: 'custom', title: 'Diseño Original Cargado', price: 120000, collection: 'Cargado por Usuario' }
      : DESIGN_META.find((d) => d.id === studioDesignId) || DESIGN_META[0];

  const activeColor = SHIRT_COLORS.find((c) => c.id === studioColorId) || SHIRT_COLORS[0];

  const handleCycleDesign = () => {
    const idx = DESIGN_META.findIndex((d) => d.id === studioDesignId);
    const next = DESIGN_META[(idx + 1) % DESIGN_META.length];
    setStudioDesignId(next.id);
  };

  const handleCustomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setCustomImageUrl(ev.target?.result as string);
      setStudioDesignId('custom');
    };
    reader.readAsDataURL(file);
  };

  const previewConfig = {
    modelType: studioModel,
    viewSide: studioViewSide,
    shirtColor: activeColor,
    designId: studioDesignId,
    customImageUrl,
    size: studioSize,
    printScale,
    printOffsetY
  };

  return (
    <section id="probador-virtual" className="py-16 lg:py-24 bg-white border-b border-black/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#C85A32] mb-1">
              Estudio Interactivo YES · Simulación Realista 200g
            </p>
            <h2 className="font-brand text-4xl sm:text-5xl font-bold uppercase">
              PROBADOR VIRTUAL – VÍSTETE CON ARTE
            </h2>
          </div>
          <button
            onClick={() => onOpenFullscreen(previewConfig)}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF8F5] hover:bg-[#EDE6DC] border border-black/20 font-brand text-xs font-bold uppercase tracking-[0.12em]"
          >
            <Maximize2 className="w-4 h-4" />
            <span>VISUALIZAR RESULTADO</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ÁREA IZQUIERDA: SELECCIÓN DE DISEÑOS */}
          <div className="lg:col-span-5 bg-[#FAF8F5] border border-black/15 p-5 space-y-5">
            <div className="flex items-center justify-between border-b border-black/10 pb-3">
              <h3 className="font-brand text-xl font-bold uppercase">1. SELECCIÓN DE DISEÑOS</h3>
              <button
                onClick={handleCycleDesign}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-[#EDE6DC] border border-black/20 text-[11px] font-bold uppercase"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#C85A32]" />
                <span>Cambiar diseño</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
              {DESIGN_META.map((art) => (
                <button
                  key={art.id}
                  onClick={() => setStudioDesignId(art.id)}
                  className={`p-2.5 border text-left transition-all flex items-center gap-2.5 ${
                    studioDesignId === art.id
                      ? 'bg-white border-[#111111] ring-2 ring-[#C85A32]'
                      : 'bg-white/80 border-black/15 hover:border-black'
                  }`}
                >
                  <div className="w-12 h-14 shrink-0 flex items-center justify-center bg-[#FAF8F5] p-1">
                    <ModelGarmentPreview designId={art.id} aspectClass="aspect-[1/1]" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-brand text-xs font-bold uppercase leading-tight truncate">{art.title}</p>
                    <p className="text-[10px] text-black/60 truncate">{art.collection}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Carga de diseño propio */}
            <div className="pt-3 border-t border-black/10">
              <input id="custom-design-file" type="file" accept="image/*" onChange={handleCustomUpload} className="hidden" />
              <button
                type="button"
                onClick={() => document.getElementById('custom-design-file')?.click()}
                className="w-full py-2.5 px-4 bg-white hover:bg-[#EDE6DC] border border-dashed border-black/35 text-xs font-bold flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4 text-[#1B7A8C]" />
                <span>Subir diseño propio para probar</span>
              </button>
            </div>
          </div>

          {/* ÁREA DERECHA: PROBADOR Y CONTROLES */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#FAF8F5] border border-black/15 p-5">
            <div className="md:col-span-7">
              <div className="border border-black/15 bg-white shadow-sm overflow-hidden">
                <ModelGarmentPreview {...previewConfig} />
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#1B7A8C]">Diseño Seleccionado</p>
                  <h4 className="font-brand text-xl font-bold uppercase mt-0.5">{activeDesign.title}</h4>
                  <p className="text-sm font-bold text-[#C85A32]">{formatCOP(activeDesign.price)}</p>
                </div>

                {/* Modelo Femenino / Masculino */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.12em] text-black/65 mb-1.5">Modelo</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setStudioModel('male')}
                      className={`py-2 text-xs font-bold uppercase border ${
                        studioModel === 'male' ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white border-black/20'
                      }`}
                    >
                      Masculino
                    </button>
                    <button
                      onClick={() => setStudioModel('female')}
                      className={`py-2 text-xs font-bold uppercase border ${
                        studioModel === 'female' ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white border-black/20'
                      }`}
                    >
                      Femenino
                    </button>
                  </div>
                </div>

                {/* Vista Frontal / Posterior */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.12em] text-black/65 mb-1.5">Vista de prenda</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setStudioViewSide('front')}
                      className={`py-2 text-xs font-bold uppercase border ${
                        studioViewSide === 'front' ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white border-black/20'
                      }`}
                    >
                      Frontal
                    </button>
                    <button
                      onClick={() => setStudioViewSide('back')}
                      className={`py-2 text-xs font-bold uppercase border ${
                        studioViewSide === 'back' ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white border-black/20'
                      }`}
                    >
                      Posterior
                    </button>
                  </div>
                </div>

                {/* Selector de color */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.12em] text-black/65 mb-1.5">
                    Color: <span className="text-[#111111]">{activeColor.name}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SHIRT_COLORS.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setStudioColorId(c.id)}
                        title={c.name}
                        className={`w-7 h-7 rounded-full border ${
                          c.id === studioColorId ? 'ring-2 ring-offset-2 ring-[#C85A32] border-black' : 'border-black/30'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>

                {/* Selector de talla */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.12em] text-black/65 mb-1.5">Talla</label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {SIZES.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setStudioSize(sz)}
                        className={`py-1.5 text-xs font-bold uppercase border ${
                          studioSize === sz ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white border-black/20'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tamaño y posición del estampado */}
                <div className="space-y-2.5 pt-2 border-t border-black/10">
                  <div>
                    <div className="flex justify-between text-[10px] font-bold uppercase text-black/65">
                      <span>Tamaño estampado</span>
                      <span>{Math.round(printScale * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0.7"
                      max="1.35"
                      step="0.05"
                      value={printScale}
                      onChange={(e) => setPrintScale(parseFloat(e.target.value))}
                      className="w-full accent-[#111111]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] font-bold uppercase text-black/65">
                      <span>Posición vertical</span>
                      <span>{printOffsetY}px</span>
                    </div>
                    <input
                      type="range"
                      min="-35"
                      max="35"
                      step="2"
                      value={printOffsetY}
                      onChange={(e) => setPrintOffsetY(parseInt(e.target.value, 10))}
                      className="w-full accent-[#111111]"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() =>
                  onAddToCart({
                    productId: activeDesign.id,
                    name: activeDesign.title,
                    designId: studioDesignId,
                    colorId: studioColorId,
                    size: studioSize,
                    price: activeDesign.price
                  })
                }
                className="w-full py-3.5 bg-[#111111] hover:bg-[#C85A32] text-white font-brand text-xs font-bold tracking-[0.14em] uppercase transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>AÑADIR AL CARRITO</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
