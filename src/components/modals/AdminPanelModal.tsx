import React, { useState } from 'react';
import { Shield, PackagePlus, Users, LogOut, X, Upload, Camera, Trash2, Check } from 'lucide-react';
import { Product, CampaignModel } from '../../types';
import { COLLECTIONS, DESIGN_META, SHIRT_COLORS, SIZES } from '../../data/storeData';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  products: Product[];
  modelsList: CampaignModel[];
  onSaveProduct: (productData: Partial<Product>, editingId: string | null) => void;
  onDeleteProduct: (productId: string) => void;
  onSaveModel: (modelData: Partial<CampaignModel>, editingId: string | null) => void;
  onDeleteModel: (modelId: string) => void;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  onLogout,
  products,
  modelsList,
  onSaveProduct,
  onDeleteProduct,
  onSaveModel,
  onDeleteModel
}) => {
  const [adminTab, setAdminTab] = useState<'products' | 'models'>('products');

  // Product form state
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('110000');
  const [prodCollection, setProdCollection] = useState('Colección Cartagena');
  const [prodTag, setProdTag] = useState('NUEVO LANZAMIENTO');
  const [prodDesignId, setProdDesignId] = useState('cartagena-mask');
  const [prodModelId, setProdModelId] = useState(modelsList[0]?.id || 'model-cartagena-male');
  const [prodDescription, setProdDescription] = useState('Camiseta YES de algodón peruano 100% de 200 gramos con estampado DTF original de alta definición.');
  const [prodCustomArt, setProdCustomArt] = useState<string | null>(null);

  // Model form state
  const [editingModelId, setEditingModelId] = useState<string | null>(null);
  const [modelName, setModelName] = useState('');
  const [modelGender, setModelGender] = useState<'male' | 'female'>('female');
  const [modelRole, setModelRole] = useState('Campaña Editorial YES · Cartagena');
  const [modelBio, setModelBio] = useState('Modelo humano adulto fotografiado en campaña real de moda urbana YES.');
  const [modelPhotoUrl, setModelPhotoUrl] = useState('https://image.pollinations.ai/prompt/editorial%20fashion%20portrait%20of%20real%20adult%20woman%20in%20Cartagena%20colonial%20street%20with%20bougainvillea%20and%20wooden%20balcony%20wearing%20cream%20cotton%20tshirt%20and%20canvas%20tote%20bag%20natural%20lighting?width=900&height=1200&nologo=true');
  const [modelFeaturedDesign, setModelFeaturedDesign] = useState('nativa');
  const [modelDefaultColor, setModelDefaultColor] = useState('negro');

  if (!isOpen) return null;

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim()) return;
    const assignedModel = modelsList.find((m) => m.id === prodModelId) || modelsList[0];
    onSaveProduct(
      {
        name: prodName.trim(),
        price: parseInt(prodPrice, 10) || 98000,
        collection: prodCollection,
        tag: prodTag,
        designId: prodDesignId,
        modelId: prodModelId,
        defaultModel: assignedModel?.gender || 'male',
        description: prodDescription,
        customArtworkUrl: prodCustomArt,
        silhouettes: ['unisex', 'nuevos'],
        availableColors: SHIRT_COLORS.map((c) => c.id),
        availableSizes: [...SIZES]
      },
      editingProductId
    );
    resetProductForm();
  };

  const resetProductForm = () => {
    setEditingProductId(null);
    setProdName('');
    setProdPrice('110000');
    setProdCustomArt(null);
  };

  const handleSelectEditProduct = (prod: Product) => {
    setEditingProductId(prod.id);
    setProdName(prod.name);
    setProdPrice(String(prod.price));
    setProdCollection(prod.collection);
    setProdTag(prod.tag);
    setProdDesignId(prod.designId);
    setProdModelId(prod.modelId);
    setProdDescription(prod.description);
    setProdCustomArt(prod.customArtworkUrl || null);
  };

  const handleModelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modelName.trim() || !modelPhotoUrl.trim()) return;
    onSaveModel(
      {
        name: modelName.trim(),
        gender: modelGender,
        role: modelRole,
        bio: modelBio,
        photoUrl: modelPhotoUrl,
        featuredDesignId: modelFeaturedDesign,
        defaultColorId: modelDefaultColor
      },
      editingModelId
    );
    resetModelForm();
  };

  const resetModelForm = () => {
    setEditingModelId(null);
    setModelName('');
  };

  const handleSelectEditModel = (mdl: CampaignModel) => {
    setEditingModelId(mdl.id);
    setModelName(mdl.name);
    setModelGender(mdl.gender);
    setModelRole(mdl.role);
    setModelBio(mdl.bio);
    setModelPhotoUrl(mdl.photoUrl);
    setModelFeaturedDesign(mdl.featuredDesignId);
    setModelDefaultColor(mdl.defaultColorId);
  };

  const handleProdArtUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setProdCustomArt(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleModelPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setModelPhotoUrl(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-white max-w-6xl w-full border border-black/25 shadow-2xl max-h-[92vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#111111] text-[#FAF8F5] flex flex-wrap items-center justify-between gap-3 border-b border-white/15">
          <div className="flex items-center gap-3">
            <span className="p-2 bg-[#C85A32] text-white">
              <Shield className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-brand text-xl font-bold uppercase tracking-[0.06em]">
                PANEL ADMINISTRADOR · YES STREETWEAR
              </h3>
              <p className="text-[11px] text-white/70">
                Gestión de productos ({products.length}) y modelos ({modelsList.length})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAdminTab('products')}
              className={`px-3.5 py-2 font-brand text-xs font-bold uppercase tracking-[0.1em] flex items-center gap-1.5 border ${
                adminTab === 'products'
                  ? 'bg-[#F2B705] text-[#111111] border-[#F2B705]'
                  : 'bg-transparent text-white border-white/25 hover:border-white'
              }`}
            >
              <PackagePlus className="w-3.5 h-3.5" />
              <span>Productos</span>
            </button>
            <button
              type="button"
              onClick={() => setAdminTab('models')}
              className={`px-3.5 py-2 font-brand text-xs font-bold uppercase tracking-[0.1em] flex items-center gap-1.5 border ${
                adminTab === 'models'
                  ? 'bg-[#F2B705] text-[#111111] border-[#F2B705]'
                  : 'bg-transparent text-white border-white/25 hover:border-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Modelos</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="px-3 py-2 bg-white/10 hover:bg-[#C85A32] text-white font-brand text-xs font-bold uppercase flex items-center gap-1"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Salir</span>
            </button>
            <button type="button" onClick={onClose} aria-label="Cerrar panel" className="p-2 hover:bg-white/10">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-[#FAF8F5]">
          {adminTab === 'products' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form onSubmit={handleProductSubmit} className="lg:col-span-7 bg-white border border-black/15 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-black/10 pb-3">
                  <h4 className="font-brand text-lg font-bold uppercase">
                    {editingProductId ? 'EDITAR PRODUCTO' : 'AGREGAR NUEVO PRODUCTO'}
                  </h4>
                  {editingProductId && (
                    <button
                      type="button"
                      onClick={resetProductForm}
                      className="text-xs font-bold uppercase text-[#C85A32] underline"
                    >
                      Cancelar edición
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Nombre del producto</label>
                    <input
                      type="text"
                      required
                      value={prodName}
                      onChange={(e) => setProdName(e.target.value)}
                      placeholder="Ej. Cartagena Muralla Dorada"
                      className="w-full px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Precio (COP)</label>
                    <input
                      type="number"
                      required
                      min="1000"
                      step="1000"
                      value={prodPrice}
                      onChange={(e) => setProdPrice(e.target.value)}
                      className="w-full px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Colección</label>
                    <select
                      value={prodCollection}
                      onChange={(e) => setProdCollection(e.target.value)}
                      className="w-full px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs"
                    >
                      {COLLECTIONS.filter((c) => c !== 'Todos').map((col) => (
                        <option key={col} value={col}>
                          {col}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Etiqueta</label>
                    <input
                      type="text"
                      value={prodTag}
                      onChange={(e) => setProdTag(e.target.value)}
                      className="w-full px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Ilustración Original YES</label>
                    <select
                      value={prodDesignId}
                      onChange={(e) => setProdDesignId(e.target.value)}
                      className="w-full px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs"
                    >
                      {DESIGN_META.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Modelo Asignado</label>
                    <select
                      value={prodModelId}
                      onChange={(e) => setProdModelId(e.target.value)}
                      className="w-full px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs"
                    >
                      {modelsList.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} ({m.gender === 'female' ? 'Femenino' : 'Masculino'})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase mb-1">Ilustración personalizada (opcional)</label>
                  <div className="flex items-center gap-2">
                    <input id="admin-prod-art-file" type="file" accept="image/*" onChange={handleProdArtUpload} className="hidden" />
                    <button
                      type="button"
                      onClick={() => document.getElementById('admin-prod-art-file')?.click()}
                      className="px-3 py-2 bg-[#FAF8F5] hover:bg-[#EDE6DC] border border-black/25 text-xs font-bold flex items-center gap-1.5"
                    >
                      <Upload className="w-3.5 h-3.5 text-[#1B7A8C]" />
                      <span>Subir Ilustración</span>
                    </button>
                    {prodCustomArt && (
                      <button
                        type="button"
                        onClick={() => setProdCustomArt(null)}
                        className="text-xs text-[#C85A32] font-bold underline"
                      >
                        Quitar imagen subida
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase mb-1">Descripción</label>
                  <textarea
                    rows={2}
                    value={prodDescription}
                    onChange={(e) => setProdDescription(e.target.value)}
                    className="w-full px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#111111] hover:bg-[#C85A32] text-white font-brand text-xs font-bold tracking-[0.14em] uppercase transition-colors"
                >
                  {editingProductId ? 'GUARDAR CAMBIOS DEL PRODUCTO' : 'AGREGAR PRODUCTO AL CATÁLOGO'}
                </button>
              </form>

              <div className="lg:col-span-5 bg-white border border-black/15 p-5 space-y-3">
                <h4 className="font-brand text-lg font-bold uppercase border-b border-black/10 pb-3">
                  CATÁLOGO ACTIVO ({products.length})
                </h4>
                <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
                  {products.map((prod) => (
                    <div
                      key={prod.id}
                      className="p-3 bg-[#FAF8F5] border border-black/12 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase text-[#1B7A8C]">{prod.collection}</p>
                        <h5 className="font-brand text-sm font-bold uppercase truncate">{prod.name}</h5>
                        <p className="text-xs font-bold text-[#C85A32]">
                          ${prod.price.toLocaleString('es-CO')}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => handleSelectEditProduct(prod)}
                          className="px-2.5 py-1.5 bg-[#111111] text-white text-[10px] font-bold uppercase"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => onDeleteProduct(prod.id)}
                          aria-label={`Eliminar ${prod.name}`}
                          className="p-1.5 border border-black/20 hover:bg-[#C85A32] hover:text-white"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form onSubmit={handleModelSubmit} className="lg:col-span-7 bg-white border border-black/15 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-black/10 pb-3">
                  <h4 className="font-brand text-lg font-bold uppercase">
                    {editingModelId ? 'EDITAR MODELO DE CAMPAÑA' : 'AGREGAR NUEVO MODELO'}
                  </h4>
                  {editingModelId && (
                    <button
                      type="button"
                      onClick={resetModelForm}
                      className="text-xs font-bold uppercase text-[#C85A32] underline"
                    >
                      Cancelar edición
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Nombre del Modelo</label>
                    <input
                      type="text"
                      required
                      value={modelName}
                      onChange={(e) => setModelName(e.target.value)}
                      placeholder="Ej. Sebastián · Getsemaní"
                      className="w-full px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Género / Silueta</label>
                    <select
                      value={modelGender}
                      onChange={(e) => setModelGender(e.target.value as 'male' | 'female')}
                      className="w-full px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs"
                    >
                      <option value="female">Femenino</option>
                      <option value="male">Masculino</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Diseño Destacado</label>
                    <select
                      value={modelFeaturedDesign}
                      onChange={(e) => setModelFeaturedDesign(e.target.value)}
                      className="w-full px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs"
                    >
                      {DESIGN_META.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Color Base de Camiseta</label>
                    <select
                      value={modelDefaultColor}
                      onChange={(e) => setModelDefaultColor(e.target.value)}
                      className="w-full px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs"
                    >
                      {SHIRT_COLORS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase mb-1">Rol o Campaña</label>
                  <input
                    type="text"
                    value={modelRole}
                    onChange={(e) => setModelRole(e.target.value)}
                    className="w-full px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase mb-1">URL Fotografía o Subir Archivo</label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      required
                      value={modelPhotoUrl}
                      onChange={(e) => setModelPhotoUrl(e.target.value)}
                      placeholder="https://..."
                      className="flex-1 px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs"
                    />
                    <input id="admin-model-photo-file" type="file" accept="image/*" onChange={handleModelPhotoUpload} className="hidden" />
                    <button
                      type="button"
                      onClick={() => document.getElementById('admin-model-photo-file')?.click()}
                      className="px-3 py-2 bg-[#111111] text-white text-xs font-bold uppercase flex items-center justify-center gap-1.5 shrink-0"
                    >
                      <Camera className="w-3.5 h-3.5 text-[#F2B705]" />
                      <span>Subir Foto</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase mb-1">Nota Editorial</label>
                  <textarea
                    rows={2}
                    value={modelBio}
                    onChange={(e) => setModelBio(e.target.value)}
                    className="w-full px-3 py-2 border border-black/20 bg-[#FAF8F5] text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#111111] hover:bg-[#C85A32] text-white font-brand text-xs font-bold tracking-[0.14em] uppercase transition-colors"
                >
                  {editingModelId ? 'GUARDAR CAMBIOS DEL MODELO' : 'AGREGAR MODELO A CAMPAÑA'}
                </button>
              </form>

              <div className="lg:col-span-5 bg-white border border-black/15 p-5 space-y-3">
                <h4 className="font-brand text-lg font-bold uppercase border-b border-black/10 pb-3">
                  MODELOS ACTIVOS ({modelsList.length})
                </h4>
                <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
                  {modelsList.map((mdl) => (
                    <div
                      key={mdl.id}
                      className="p-3 bg-[#FAF8F5] border border-black/12 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={mdl.photoUrl}
                          alt={mdl.name}
                          className="w-12 h-14 object-cover object-top border border-black/15 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase text-[#1B7A8C]">
                            {mdl.gender === 'female' ? 'Femenino' : 'Masculino'}
                          </p>
                          <h5 className="font-brand text-sm font-bold uppercase truncate">{mdl.name}</h5>
                          <p className="text-[11px] text-black/65 truncate">{mdl.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => handleSelectEditModel(mdl)}
                          className="px-2.5 py-1.5 bg-[#111111] text-white text-[10px] font-bold uppercase"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => onDeleteModel(mdl.id)}
                          aria-label={`Eliminar ${mdl.name}`}
                          className="p-1.5 border border-black/20 hover:bg-[#C85A32] hover:text-white"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
