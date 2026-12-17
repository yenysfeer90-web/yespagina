import { ShirtColor, DesignMeta, CampaignModel, Product, CollectionCardData } from '../types';

export const ADMIN_PASSCODE = 'Acua1609';

export const SHIRT_COLORS: ShirtColor[] = [
  { id: 'negro', name: 'Negro Carbón', hex: '#141416', isDark: true },
  { id: 'blanco', name: 'Blanco Puro', hex: '#FFFFFF', isDark: false },
  { id: 'marfil', name: 'Marfil Editorial', hex: '#FAF8F5', isDark: false },
  { id: 'arena', name: 'Arena Cartagena', hex: '#EDE6DC', isDark: false },
  { id: 'gris', name: 'Gris Urbano', hex: '#8A8D91', isDark: true },
  { id: 'verde', name: 'Verde Caribe', hex: '#1D6B52', isDark: true },
  { id: 'azul', name: 'Azul Petróleo', hex: '#164E6B', isDark: true }
];

export const SIZES = ['S', 'M', 'L', 'XL'];

export const COLLECTIONS = [
  'Todos',
  'Colección Cartagena',
  'Colección Premium',
  'Colección Oversize',
  'Colección Nativa',
  'Colección Tropical'
];

export const SILHOUETTE_FILTERS = [
  { id: 'all', label: 'Todas las siluetas' },
  { id: 'masculinas', label: 'Camisetas Masculinas' },
  { id: 'femeninas', label: 'Camisetas Femeninas' },
  { id: 'unisex', label: 'Camisetas Unisex' },
  { id: 'exclusivos', label: 'Diseños Exclusivos' },
  { id: 'nuevos', label: 'Nuevos Lanzamientos' }
];

export const COLLECTION_CARDS: CollectionCardData[] = [
  {
    id: 'col-cartagena',
    filterValue: 'Colección Cartagena',
    name: 'Colección Cartagena',
    subtitle: 'Arquitectura colonial, cúpulas, balcones y contrastes urbanos.',
    description: 'Piezas editoriales que reinterpretan la geometría colonial y la luz del Caribe con impresión DTF de alta definición.',
    modelType: 'male',
    colorId: 'negro',
    designId: 'cartagena-mask'
  },
  {
    id: 'col-premium',
    filterValue: 'Colección Premium',
    name: 'Colección Premium',
    subtitle: 'Algodón peruano 200g de tacto sedoso y acabados de alta costura.',
    description: 'Ediciones de autor centradas en tipografía gráfica, contraste y durabilidad textil superior.',
    modelType: 'female',
    colorId: 'negro',
    designId: 'winged-heart'
  },
  {
    id: 'col-oversize',
    filterValue: 'Colección Oversize',
    name: 'Colección Oversize',
    subtitle: 'Caída amplia, hombros caídos y presencia streetwear contemporánea.',
    description: 'Cortes urbanos estructurados con estampados de gran impacto visual sobre tejido pesado de 200 gramos.',
    modelType: 'male',
    colorId: 'arena',
    designId: 'fearless'
  },
  {
    id: 'col-nativa',
    filterValue: 'Colección Nativa',
    name: 'Colección Nativa',
    subtitle: 'Identidad afrocaribeña contemporánea y retratos de autor.',
    description: 'Ilustraciones originales de profunda fuerza expresiva celebrando la memoria y presencia del Caribe.',
    modelType: 'female',
    colorId: 'marfil',
    designId: 'nativa'
  },
  {
    id: 'col-tropical',
    filterValue: 'Colección Tropical',
    name: 'Colección Tropical',
    subtitle: 'Sol, brisa marina y botánica caribeña con estética sofisticada.',
    description: 'Composiciones vibrantes equilibradas sobre bases limpias en negro, blanco, marfil y arena.',
    modelType: 'female',
    colorId: 'negro',
    designId: 'sol-mar-arena'
  }
];

export const NAV_LINKS = [
  { label: 'DESCUENTOS', filter: 'Todos', badge: '-15%' },
  { label: 'LO MÁS NUEVO', filter: 'Colección Cartagena' },
  { label: 'CAMISETAS', filter: 'Todos' },
  { label: 'TOPS', filter: 'Colección Tropical' },
  { label: 'PANTALONES', filter: 'Colección Oversize' },
  { label: 'HOGAR', filter: 'Colección Nativa' },
  { label: 'ACCESORIOS', filter: 'Colección Premium' }
];

export const DESIGN_META: DesignMeta[] = [
  { id: 'cartagena-mask', title: 'Cartagena Máscara Geométrica', collection: 'Colección Cartagena', price: 112000 },
  { id: 'nativa', title: 'Nativa', collection: 'Colección Nativa', price: 105000 },
  { id: 'cartagena-skyline', title: 'Cartagena Colonial Skyline', collection: 'Colección Cartagena', price: 95000 },
  { id: 'sol-mar-arena', title: 'Sol, Mar y Arena', collection: 'Colección Tropical', price: 108000 },
  { id: 'palenquera', title: 'Palenquera del Caribe', collection: 'Colección Nativa', price: 110000 },
  { id: 'the-moon', title: 'The Moon Is Magic Here', collection: 'Colección Cartagena', price: 98000 },
  { id: 'winged-heart', title: 'Fly Where You Feel Alive', collection: 'Colección Premium', price: 115000 },
  { id: 'fearless', title: 'Fearless', collection: 'Colección Oversize', price: 118000 }
];

export const INITIAL_MODELS: CampaignModel[] = [
  {
    id: 'model-cartagena-male',
    name: 'Mateo · Cartagena Editorial',
    gender: 'male',
    role: 'Campaña Urbana Cartagena · Calle Colonial',
    bio: 'Modelo masculino adulto fotografiado con luz natural en calles coloniales de Cartagena vistiendo algodón peruano 200g.',
    photoUrl: 'https://image.pollinations.ai/prompt/editorial%20streetwear%20photograph%20of%20real%20adult%20black%20man%20with%20short%20curly%20hair%20and%20light%20beard%20leaning%20against%20warm%20ochre%20colonial%20wall%20in%20Cartagena%20wearing%20charcoal%20black%20cotton%20tshirt%20natural%20sunlight%20realistic%20hands%20and%20fabric%20folds?width=900&height=1200&nologo=true',
    featuredDesignId: 'cartagena-mask',
    defaultColorId: 'negro'
  },
  {
    id: 'model-cartagena-female',
    name: 'Valentina · Brisa Colonial',
    gender: 'female',
    role: 'Campaña Exterior Cartagena · Balcones y Buganvillas',
    bio: 'Modelo femenina adulta en recorrido editorial por Cartagena luciendo prendas YES de silueta clásica y algodón 200g.',
    photoUrl: 'https://image.pollinations.ai/prompt/editorial%20fashion%20portrait%20of%20real%20adult%20woman%20in%20Cartagena%20colonial%20street%20with%20bougainvillea%20and%20wooden%20balcony%20wearing%20cream%20cotton%20tshirt%20and%20canvas%20tote%20bag%20natural%20lighting?width=900&height=1200&nologo=true',
    featuredDesignId: 'the-moon',
    defaultColorId: 'marfil'
  },
  {
    id: 'model-studio-female',
    name: 'Camila · Estudio YES',
    gender: 'female',
    role: 'Editorial de Estudio · Moda Urbana Contemporánea',
    bio: 'Retrato fotográfico de estudio con iluminación limpia y denim urbano resaltando los estampados originales YES.',
    photoUrl: 'https://image.pollinations.ai/prompt/editorial%20studio%20fashion%20photograph%20of%20real%20adult%20latina%20woman%20with%20dark%20tied%20hair%20and%20small%20gold%20hoop%20earrings%20wearing%20black%20crewneck%20tshirt%20and%20medium%20blue%20denim%20jeans%20against%20clean%20light%20gray%20studio%20backdrop%20natural%20skin%20texture%20no%20illustration?width=900&height=1200&nologo=true',
    featuredDesignId: 'winged-heart',
    defaultColorId: 'negro'
  },
  {
    id: 'model-warm-female',
    name: 'Sofía · Sol del Caribe',
    gender: 'female',
    role: 'Editorial Cálida · Colección Nativa & Tropical',
    bio: 'Retrato editorial de luz cálida en espacio arquitectónico caribeño con prendas de algodón peruano de 200 gramos.',
    photoUrl: 'https://image.pollinations.ai/prompt/warm%20editorial%20portrait%20of%20real%20adult%20latina%20woman%20with%20long%20brown%20hair%20and%20gold%20hoop%20earrings%20seated%20against%20textured%20cream%20wall%20with%20green%20monstera%20leaf%20wearing%20black%20cotton%20tshirt%20and%20blue%20jeans%20natural%20sunlight?width=900&height=1200&nologo=true',
    featuredDesignId: 'palenquera',
    defaultColorId: 'negro'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-mask',
    name: 'Cartagena Máscara Geométrica',
    designId: 'cartagena-mask',
    collection: 'Colección Cartagena',
    silhouettes: ['masculinas', 'unisex', 'exclusivos'],
    tag: 'CARTAGENA',
    price: 112000,
    defaultColor: 'negro',
    defaultModel: 'male',
    backDesignId: null,
    description: 'Camiseta de algodón peruano 100% de 200 gramos con estampado DTF de alta densidad inspirado en la arquitectura colonial de Cartagena y geometría contemporánea.',
    modelId: 'model-cartagena-male',
    availableColors: SHIRT_COLORS.map((c) => c.id),
    availableSizes: [...SIZES],
    customArtworkUrl: null
  },
  {
    id: 'prod-nativa',
    name: 'Nativa',
    designId: 'nativa',
    collection: 'Colección Nativa',
    silhouettes: ['femeninas', 'unisex', 'exclusivos'],
    tag: 'EXCLUSIVO',
    price: 105000,
    defaultColor: 'marfil',
    defaultModel: 'female',
    backDesignId: null,
    description: 'Ilustración original Nativa sobre tejido de algodón peruano 200g con acabado mate DTF que respeta la textura natural del hilo.',
    modelId: 'model-cartagena-female',
    availableColors: SHIRT_COLORS.map((c) => c.id),
    availableSizes: [...SIZES],
    customArtworkUrl: null
  },
  {
    id: 'prod-skyline',
    name: 'Cartagena Colonial Skyline',
    designId: 'cartagena-skyline',
    collection: 'Colección Cartagena',
    silhouettes: ['masculinas', 'unisex'],
    tag: 'CARTAGENA',
    price: 95000,
    defaultColor: 'arena',
    defaultModel: 'male',
    backDesignId: null,
    description: 'Composición urbana minimalista con silueta colonial, palmera y trazo caligráfico Cartagena en algodón peruano 200g.',
    modelId: 'model-cartagena-male',
    availableColors: SHIRT_COLORS.map((c) => c.id),
    availableSizes: [...SIZES],
    customArtworkUrl: null
  },
  {
    id: 'prod-sol-mar',
    name: 'Sol, Mar y Arena',
    designId: 'sol-mar-arena',
    collection: 'Colección Tropical',
    silhouettes: ['femeninas', 'nuevos'],
    tag: 'TROPICAL',
    price: 108000,
    defaultColor: 'negro',
    defaultModel: 'female',
    backDesignId: null,
    description: 'Estampado DTF de alta resolución con flor de cayena, follaje y tipografía SOL MAR ARENA sobre 100% algodón peruano de 200g.',
    modelId: 'model-cartagena-female',
    availableColors: SHIRT_COLORS.map((c) => c.id),
    availableSizes: [...SIZES],
    customArtworkUrl: null
  },
  {
    id: 'prod-palenquera',
    name: 'Palenquera del Caribe',
    designId: 'palenquera',
    collection: 'Colección Nativa',
    silhouettes: ['femeninas', 'exclusivos', 'nuevos'],
    tag: 'EDICIÓN DE AUTOR',
    price: 110000,
    defaultColor: 'negro',
    defaultModel: 'female',
    backDesignId: null,
    description: 'Ilustración editorial de autor sobre algodón peruano de 200 gramos con colores intensos, sol cálido y mar Caribe.',
    modelId: 'model-warm-female',
    availableColors: SHIRT_COLORS.map((c) => c.id),
    availableSizes: [...SIZES],
    customArtworkUrl: null
  },
  {
    id: 'prod-moon',
    name: 'The Moon Is Magic Here',
    designId: 'the-moon',
    collection: 'Colección Cartagena',
    silhouettes: ['femeninas', 'unisex'],
    tag: 'CLÁSICO YES',
    price: 98000,
    defaultColor: 'blanco',
    defaultModel: 'female',
    backDesignId: null,
    description: 'Diseño emblemático de YES con contraste lunar y flor roja sobre camiseta de algodón peruano 200g con costuras reforzadas.',
    modelId: 'model-studio-female',
    availableColors: SHIRT_COLORS.map((c) => c.id),
    availableSizes: [...SIZES],
    customArtworkUrl: null
  },
  {
    id: 'prod-heart',
    name: 'Fly Where You Feel Alive',
    designId: 'winged-heart',
    collection: 'Colección Premium',
    silhouettes: ['femeninas', 'unisex', 'exclusivos'],
    tag: 'PREMIUM 200G',
    price: 115000,
    defaultColor: 'negro',
    defaultModel: 'female',
    backDesignId: 'winged-heart',
    description: 'Corazón alado con textura editorial y mensaje FLY WHERE YOU FEEL ALIVE sobre algodón peruano peinado de 200g.',
    modelId: 'model-studio-female',
    availableColors: SHIRT_COLORS.map((c) => c.id),
    availableSizes: [...SIZES],
    customArtworkUrl: null
  },
  {
    id: 'prod-fearless',
    name: 'Fearless',
    designId: 'fearless',
    collection: 'Colección Oversize',
    silhouettes: ['masculinas', 'unisex', 'nuevos'],
    tag: 'OVERSIZE 200G',
    price: 118000,
    defaultColor: 'negro',
    defaultModel: 'male',
    backDesignId: 'cartagena-mask',
    description: 'Silueta urbana con estampado geométrico de alto contraste FEARLESS y confección en algodón peruano de 200 gramos.',
    modelId: 'model-cartagena-male',
    availableColors: SHIRT_COLORS.map((c) => c.id),
    availableSizes: [...SIZES],
    customArtworkUrl: null
  }
];
