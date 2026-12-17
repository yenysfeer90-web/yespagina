import React, { useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_MODELS, SHIRT_COLORS } from './data/storeData';
import { Product, CampaignModel, CartItem } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Collections } from './components/Collections';
import { Catalog } from './components/Catalog';
import { VirtualStudio } from './components/VirtualStudio';
import { ModelsGallery } from './components/ModelsGallery';
import { BrandStory } from './components/BrandStory';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

import { AdminLoginModal } from './components/modals/AdminLoginModal';
import { AdminPanelModal } from './components/modals/AdminPanelModal';
import { ProductDetailModal } from './components/modals/ProductDetailModal';
import { CartDrawer } from './components/modals/CartDrawer';
import { FavoritesDrawer } from './components/modals/FavoritesDrawer';
import { AccountModal } from './components/modals/AccountModal';
import { FullscreenPreviewModal } from './components/modals/FullscreenPreviewModal';

export default function App() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [modelsList, setModelsList] = useState<CampaignModel[]>(INITIAL_MODELS);
  const [searchQuery, setSearchQuery] = useState('');
  const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);

  const [favorites, setFavorites] = useState<string[]>(['prod-mask', 'prod-nativa', 'prod-palenquera']);
  const [cart, setCart] = useState<CartItem[]>([
    {
      key: 'cartagena-mask-negro-M',
      productId: 'prod-mask',
      name: 'Cartagena Máscara Geométrica',
      designId: 'cartagena-mask',
      colorId: 'negro',
      size: 'M',
      price: 112000,
      qty: 1
    }
  ]);

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals state
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  const [productDetailOpen, setProductDetailOpen] = useState(false);
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [fullscreenPreviewOpen, setFullscreenPreviewOpen] = useState(false);
  const [fullscreenPreviewConfig, setFullscreenPreviewConfig] = useState<any>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleToggleFavorite = (productId: string) => {
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter((id) => id !== productId));
      showToast('Eliminado de favoritos');
    } else {
      setFavorites([...favorites, productId]);
      showToast('Guardado en favoritos');
    }
  };

  const handleAddToCart = (product: Product, colorId: string, size: string) => {
    const key = `${product.designId}-${colorId}-${size}`;
    const existing = cart.find((i) => i.key === key);
    if (existing) {
      setCart(cart.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i)));
    } else {
      setCart([
        ...cart,
        {
          key,
          productId: product.id,
          name: product.name,
          designId: product.designId,
          colorId,
          size,
          price: product.price,
          qty: 1
        }
      ]);
    }
    const colorName = SHIRT_COLORS.find((c) => c.id === colorId)?.name || colorId;
    showToast(`Añadido al carrito: ${product.name} (${colorName} · Talla ${size})`);
  };

  const handleStudioAddToCart = (item: { productId: string; name: string; designId: string; colorId: string; size: string; price: number }) => {
    const key = `${item.designId}-${item.colorId}-${item.size}`;
    const existing = cart.find((i) => i.key === key);
    if (existing) {
      setCart(cart.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i)));
    } else {
      setCart([
        ...cart,
        {
          key,
          productId: item.productId,
          name: item.name,
          designId: item.designId,
          colorId: item.colorId,
          size: item.size,
          price: item.price,
          qty: 1
        }
      ]);
    }
    const colorName = SHIRT_COLORS.find((c) => c.id === item.colorId)?.name || item.colorId;
    showToast(`Añadido al carrito: ${item.name} (${colorName} · Talla ${item.size})`);
  };

  const handleUpdateCartQty = (key: string, delta: number) => {
    setCart(
      cart
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart(cart.filter((item) => item.key !== key));
  };

  const handleUpdateProductPrice = (productId: string, newPrice: number) => {
    setProducts(products.map((p) => (p.id === productId ? { ...p, price: newPrice } : p)));
    showToast('Precio actualizado correctamente');
  };

  // Admin Actions
  const handleSaveProduct = (productData: Partial<Product>, editingId: string | null) => {
    if (editingId) {
      setProducts(products.map((p) => (p.id === editingId ? { ...p, ...productData } as Product : p)));
      showToast('Producto actualizado en el catálogo');
    } else {
      const newId = `prod-${Date.now()}`;
      const newProd: Product = {
        id: newId,
        name: productData.name || 'Nuevo Diseño YES',
        designId: productData.designId || 'cartagena-mask',
        collection: productData.collection || 'Colección Cartagena',
        silhouettes: productData.silhouettes || ['unisex', 'nuevos'],
        tag: productData.tag || 'NUEVO',
        price: productData.price || 110000,
        defaultColor: 'negro',
        defaultModel: productData.defaultModel || 'male',
        description: productData.description || '',
        modelId: productData.modelId || modelsList[0]?.id || '',
        availableColors: SHIRT_COLORS.map((c) => c.id),
        availableSizes: ['S', 'M', 'L', 'XL'],
        customArtworkUrl: productData.customArtworkUrl || null
      };
      setProducts([newProd, ...products]);
      showToast('Nuevo producto agregado con éxito');
    }
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter((p) => p.id !== productId));
    showToast('Producto eliminado');
  };

  const handleSaveModel = (modelData: Partial<CampaignModel>, editingId: string | null) => {
    if (editingId) {
      setModelsList(modelsList.map((m) => (m.id === editingId ? { ...m, ...modelData } as CampaignModel : m)));
      showToast('Modelo de campaña actualizado');
    } else {
      const newMdl: CampaignModel = {
        id: `model-${Date.now()}`,
        name: modelData.name || 'Nuevo Modelo',
        gender: modelData.gender || 'female',
        role: modelData.role || 'Campaña YES',
        bio: modelData.bio || '',
        photoUrl: modelData.photoUrl || '',
        featuredDesignId: modelData.featuredDesignId || 'cartagena-mask',
        defaultColorId: modelData.defaultColorId || 'negro'
      };
      setModelsList([newMdl, ...modelsList]);
      showToast('Nuevo modelo de campaña añadido');
    }
  };

  const handleDeleteModel = (modelId: string) => {
    if (modelsList.length <= 1) {
      showToast('Debe permanecer al menos un modelo activo');
      return;
    }
    setModelsList(modelsList.filter((m) => m.id !== modelId));
    showToast('Modelo eliminado');
  };

  const totalCartItems = cart.reduce((acc, i) => acc + i.qty, 0);

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans selection:bg-[#111111] selection:text-[#FAF8F5]">
      {/* 1. Header */}
      <Header
        cartCount={totalCartItems}
        favoritesCount={favorites.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCollectionFilter={(col) => {
          scrollToSection('tienda');
        }}
        onOpenCart={() => setCartOpen(true)}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenAdmin={() => {
          if (isAdminAuthenticated) {
            setAdminPanelOpen(true);
          } else {
            setAdminLoginOpen(true);
          }
        }}
        isAdminAuthenticated={isAdminAuthenticated}
      />

      {/* 2. Hero */}
      <Hero
        onExploreClick={() => scrollToSection('tienda')}
        onStudioClick={() => scrollToSection('probador-virtual')}
      />

      {/* 3. Collections */}
      <Collections
        onSelectCollection={(col) => {
          scrollToSection('tienda');
        }}
      />

      {/* 4. Catalog */}
      <Catalog
        products={products}
        modelsList={modelsList}
        favorites={favorites}
        searchQuery={searchQuery}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
        onOpenProductDetail={(prod) => {
          setSelectedProductForDetail(prod);
          setProductDetailOpen(true);
        }}
        onOpenInStudio={(prod) => {
          scrollToSection('probador-virtual');
          showToast(`Cargado en Probador Virtual: ${prod.name}`);
        }}
        onUpdateProductPrice={handleUpdateProductPrice}
        customImageUrl={customImageUrl}
      />

      {/* 5. Virtual Studio */}
      <VirtualStudio
        onAddToCart={handleStudioAddToCart}
        onOpenFullscreen={(config) => {
          setFullscreenPreviewConfig(config);
          setFullscreenPreviewOpen(true);
        }}
      />

      {/* 6. Models Gallery */}
      <ModelsGallery
        modelsList={modelsList}
        onApplyModelToStudio={(modelId) => {
          scrollToSection('probador-virtual');
          showToast('Modelo aplicado al probador virtual');
        }}
      />

      {/* 7. Brand Story */}
      <BrandStory
        onSelectDesign={(designId) => {
          scrollToSection('probador-virtual');
        }}
      />

      {/* 8. Footer */}
      <Footer cart={cart} shirtColors={SHIRT_COLORS} />

      {/* MODALS & DRAWERS */}
      <AdminLoginModal
        isOpen={adminLoginOpen}
        onClose={() => setAdminLoginOpen(false)}
        onSuccess={() => {
          setIsAdminAuthenticated(true);
          setAdminLoginOpen(false);
          setAdminPanelOpen(true);
          showToast('Sesión de Administrador iniciada · YES');
        }}
      />

      <AdminPanelModal
        isOpen={adminPanelOpen}
        onClose={() => setAdminPanelOpen(false)}
        onLogout={() => {
          setIsAdminAuthenticated(false);
          setAdminPanelOpen(false);
          showToast('Sesión de Administrador cerrada');
        }}
        products={products}
        modelsList={modelsList}
        onSaveProduct={handleSaveProduct}
        onDeleteProduct={handleDeleteProduct}
        onSaveModel={handleSaveModel}
        onDeleteModel={handleDeleteModel}
      />

      <ProductDetailModal
        product={selectedProductForDetail}
        modelsList={modelsList}
        isOpen={productDetailOpen}
        onClose={() => setProductDetailOpen(false)}
        onAddToCart={handleAddToCart}
        customImageUrl={customImageUrl}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        shirtColors={SHIRT_COLORS}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
      />

      <FavoritesDrawer
        isOpen={favoritesOpen}
        onClose={() => setFavoritesOpen(false)}
        favorites={favorites}
        products={products}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
      />

      <AccountModal
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
        favoritesCount={favorites.length}
        cartCount={totalCartItems}
        onGoToStudio={() => scrollToSection('probador-virtual')}
      />

      <FullscreenPreviewModal
        isOpen={fullscreenPreviewOpen}
        onClose={() => setFullscreenPreviewOpen(false)}
        previewConfig={fullscreenPreviewConfig || {}}
        customImageUrl={customImageUrl}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
