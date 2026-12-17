import React, { useState } from 'react';
import { Edit3, Check, Heart, ShoppingBag, Eye, Sparkles, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Product, CampaignModel } from '../types';
import { COLLECTIONS, SILHOUETTE_FILTERS, SHIRT_COLORS, SIZES } from '../data/storeData';
import { ModelGarmentPreview } from './ModelGarmentPreview';

interface CatalogProps {
  products: Product[];
  modelsList: CampaignModel[];
  favorites: string[];
  searchQuery: string;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (product: Product, colorId: string, size: string) => void;
  onOpenProductDetail: (product: Product, viewSide?: 'front' | 'back') => void;
  onOpenInStudio: (product: Product) => void;
  onUpdateProductPrice: (productId: string, newPrice: number) => void;
  customImageUrl?: string | null;
}

export const Catalog: React.FC<CatalogProps> = ({
  products,
  modelsList,
  favorites,
  searchQuery,
  onToggleFavorite,
  onAddToCart,
  onOpenProductDetail,
  onOpenInStudio,
  onUpdateProductPrice,
  customImageUrl
}) => {
  const [selectedCollection, setSelectedCollection] = useState('Todos');
  const [selectedSilhouette, setSelectedSilhouette] = useState('all');
  const [selectedColorFilter, setSelectedColorFilter] = useState('all');
  const [selectedSizeFilter, setSelectedSizeFilter] = useState('all');

  // Per-card selections state: { [productId]: { colorId, size } }
  const [cardSelections, setCardSelections] = useState<Record<string, { colorId: string; size: string }>>(() => {
    const init: Record<string, { colorId: string; size: string }> = {};
    products.forEach((p) => {
      init[p.id] = { colorId: p.defaultColor, size: 'M' };
    });
    return init;
  });

  // Price editing state: { [productId]: boolean } & temp value
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [tempPriceValue, setTempPriceValue] = useState<string>('');

  const formatCOP = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleColorChange = (productId: string, colorId: string) => {
    setCardSelections((prev) => ({
      ...prev,
      [productId]: { ...(prev[productId] || { colorId: 'negro', size: 'M' }), colorId }
    }));
  };

  const handleSizeChange = (productId: string, size: string) => {
    setCardSelections((prev) => ({
      ...prev,
      [productId]: { ...(prev[productId] || { colorId: 'negro', size: 'M' }), size }
    }));
  };

  const startPriceEdit = (product: Product) => {
    setEditingPriceId(product.id);
    setTempPriceValue(String(product.price));
  };

  const savePriceEdit = (productId: string) => {
    const parsed = parseInt(tempPriceValue.replace(/\D/g, ''), 10);
    if (!isNaN(parsed) && parsed > 0) {
      onUpdateProductPrice(productId, parsed);
    }
    setEditingPriceId(null);
  };

  const resetFilters = () => {
    setSelectedCollection('Todos');
    setSelectedSilhouette('all');
    setSelectedColorFilter('all');
    setSelectedSizeFilter('all');
  };

  const filteredProducts = products.filter((product) => {
    const matchCol = selectedCollection === 'Todos' || product.collection === selectedCollection;
    const matchSil = selectedSilhouette === 'all' || (product.silhouettes || []).includes(selectedSilhouette);
    const sel = cardSelections[product.id] || { colorId: product.defaultColor, size: 'M' };
    const matchColor = selectedColorFilter === 'all' || sel.colorId === selectedColorFilter;
    const matchSize = selectedSizeFilter === 'all' || (product.availableSizes || SIZES).includes(selectedSizeFilter);
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.collection.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q);
    return matchCol && matchSil && matchColor && matchSize && matchSearch;
  });

  return (
    <section id="tienda" className="py-16 lg:py-24 bg-[#FAF8F5] border-b border-black/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#1B7A8C] mb-1">
              Catálogo Oficial · 100% Algodón Peruano 200g
            </p>
            <h2 className="font-brand text-4xl sm:text-5xl font-bold uppercase">
              TIENDA YES
            </h2>
          </div>
          <p className="text-xs text-black/70 flex items-center gap-1.5 bg-white px-3.5 py-2 border border-black/12">
            <Edit3 className="w-3.5 h-3.5 text-[#C85A32]" />
            <span>Precio editable directamente en cada tarjeta</span>
          </p>
        </div>

        {/* Filtros de Colección */}
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-black/10">
          {COLLECTIONS.map((col) => (
            <button
              key={col}
              onClick={() => setSelectedCollection(col)}
              className={`px-4 py-2 font-brand text-xs sm:text-sm font-bold tracking-[0.08em] uppercase border transition-all ${
                selectedCollection === col
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-white text-[#111111] border-black/20 hover:border-black'
              }`}
            >
              {col === 'Todos' ? 'TODAS LAS COLECCIONES' : col}
            </button>
          ))}
        </div>

        {/* Filtros de Silueta */}
        <div className="flex flex-wrap items-center gap-2 py-4 border-b border-black/10">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-black/60 mr-1">Categoría / Silueta:</span>
          {SILHOUETTE_FILTERS.map((sil) => (
            <button
              key={sil.id}
              onClick={() => setSelectedSilhouette(sil.id)}
              className={`px-3 py-1.5 text-xs font-bold border transition-colors ${
                selectedSilhouette === sil.id
                  ? 'bg-[#C85A32] text-white border-[#C85A32]'
                  : 'bg-white text-[#111111] border-black/15 hover:border-black'
              }`}
            >
              {sil.label}
            </button>
          ))}
        </div>

        {/* Filtros de Color y Talla */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 mb-8 bg-white px-4 border border-black/10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase text-black/60 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Color:
            </span>
            <button
              onClick={() => setSelectedColorFilter('all')}
              className={`px-2.5 py-1 text-[11px] font-bold uppercase border ${
                selectedColorFilter === 'all' ? 'bg-black text-white border-black' : 'bg-[#FAF8F5] border-black/20'
              }`}
            >
              Todos
            </button>
            {SHIRT_COLORS.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedColorFilter(c.id)}
                title={c.name}
                className={`w-6 h-6 rounded-full border ${
                  selectedColorFilter === c.id ? 'ring-2 ring-offset-2 ring-[#C85A32] border-black' : 'border-black/30'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold uppercase text-black/60 mr-1">Talla:</span>
            {['all', ...SIZES].map((sz) => (
              <button
                key={sz}
                onClick={() => setSelectedSizeFilter(sz)}
                className={`px-2.5 py-1 text-[11px] font-bold uppercase border ${
                  selectedSizeFilter === sz ? 'bg-black text-white border-black' : 'bg-[#FAF8F5] border-black/20'
                }`}
              >
                {sz === 'all' ? 'Todas' : sz}
              </button>
            ))}
          </div>
        </div>

        {/* Grid de Productos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full bg-white border border-black/15 p-12 text-center space-y-3">
              <p className="font-brand text-xl uppercase">No encontramos prendas con esos filtros</p>
              <button
                onClick={resetFilters}
                className="px-5 py-2.5 bg-[#111111] text-white font-brand text-xs font-bold uppercase tracking-[0.14em]"
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            filteredProducts.map((product) => {
              const sel = cardSelections[product.id] || { colorId: product.defaultColor, size: 'M' };
              const prodColors =
                product.availableColors && product.availableColors.length > 0
                  ? SHIRT_COLORS.filter((c) => product.availableColors.includes(c.id))
                  : SHIRT_COLORS;
              const prodSizes = product.availableSizes && product.availableSizes.length > 0 ? product.availableSizes : SIZES;
              const activeColor = prodColors.find((c) => c.id === sel.colorId) || prodColors[0] || SHIRT_COLORS[0];
              const assignedModel = modelsList.find((m) => m.id === product.modelId);
              const isFav = favorites.includes(product.id);
              const isEditingPrice = editingPriceId === product.id;

              return (
                <article
                  key={product.id}
                  className="group bg-white border border-black/12 hover:border-[#111111] transition-all flex flex-col"
                >
                  <div className="relative overflow-hidden bg-[#FAF8F5]">
                    <ModelGarmentPreview
                      modelType={assignedModel?.gender || product.defaultModel}
                      shirtColor={activeColor}
                      designId={product.designId}
                      customImageUrl={product.customArtworkUrl || customImageUrl}
                      customModelPhotoUrl={assignedModel?.photoUrl}
                      size={sel.size}
                    />
                    <span className="absolute top-3 left-3 z-30 bg-[#111111] text-white text-[9px] font-bold tracking-[0.14em] uppercase px-2 py-1">
                      {product.tag}
                    </span>
                    <button
                      onClick={() => onToggleFavorite(product.id)}
                      className="absolute top-3 right-3 z-30 w-8 h-8 rounded-full bg-white/95 border border-black/15 flex items-center justify-center hover:bg-white"
                      aria-label="Guardar en favoritos"
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'text-[#C85A32] fill-[#C85A32]' : 'text-[#111111]'}`} />
                    </button>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#1B7A8C]">
                          {product.collection}
                        </span>
                        {isEditingPrice ? (
                          <div className="flex items-center gap-1">
                            <input
                              type="number"
                              value={tempPriceValue}
                              onChange={(e) => setTempPriceValue(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && savePriceEdit(product.id)}
                              className="w-20 px-1.5 py-0.5 text-xs font-bold border border-black bg-white"
                              autoFocus
                            />
                            <button onClick={() => savePriceEdit(product.id)} className="p-1 bg-black text-white">
                              <Check className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => startPriceEdit(product)}
                            className="inline-flex items-center gap-1 font-brand text-lg font-bold hover:text-[#C85A32]"
                            title="Clic para editar precio"
                          >
                            <span>{formatCOP(product.price)}</span>
                            <Edit3 className="w-3 h-3 opacity-45" />
                          </button>
                        )}
                      </div>
                      <h3 className="font-brand text-lg font-bold uppercase mt-1 leading-tight">{product.name}</h3>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-black/10">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-black/60">{activeColor.name}</span>
                        <div className="flex items-center gap-1">
                          {prodColors.map((c) => (
                            <button
                              key={c.id}
                              onClick={() => handleColorChange(product.id, c.id)}
                              title={c.name}
                              className={`w-4 h-4 rounded-full border ${
                                c.id === sel.colorId ? 'ring-1 ring-offset-1 ring-black border-black' : 'border-black/25'
                              }`}
                              style={{ backgroundColor: c.hex }}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-black/60">Talla:</span>
                        <div className="flex gap-1">
                          {prodSizes.map((sz) => (
                            <button
                              key={sz}
                              onClick={() => handleSizeChange(product.id, sz)}
                              className={`w-7 h-6 text-[10px] font-bold border ${
                                sel.size === sz ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white border-black/20'
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-1.5 pt-1">
                        <button
                          onClick={() => onAddToCart(product, sel.colorId, sel.size)}
                          className="w-full py-2.5 bg-[#111111] hover:bg-[#C85A32] text-white font-brand text-xs font-bold tracking-[0.12em] uppercase transition-colors flex items-center justify-center gap-1.5"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>AÑADIR AL CARRITO</span>
                        </button>

                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            onClick={() => onOpenProductDetail(product)}
                            className="py-2 bg-[#FAF8F5] hover:bg-[#EDE6DC] text-[#111111] border border-black/15 font-brand text-[10px] font-bold tracking-[0.1em] uppercase transition-colors flex items-center justify-center gap-1"
                          >
                            <Eye className="w-3 h-3" />
                            <span>DETALLE</span>
                          </button>
                          <button
                            onClick={() => onOpenInStudio(product)}
                            className="py-2 bg-[#FAF8F5] hover:bg-[#1B7A8C] text-[#111111] hover:text-white border border-black/15 font-brand text-[10px] font-bold tracking-[0.1em] uppercase transition-colors flex items-center justify-center gap-1"
                          >
                            <Sparkles className="w-3 h-3" />
                            <span>PROBAR</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
