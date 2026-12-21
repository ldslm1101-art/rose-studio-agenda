export type CategoriaServicio = 'cejas' | 'pestanas' | 'extensiones' | 'faciales';

export interface Servicio {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: CategoriaServicio;
  imagen: string;
  duracion: string; // texto del catálogo, ej. "30-60 minutos"
  precio?: number;
  evaluacionPrevia?: boolean;
  infoAdicional?: string;
}

export const SERVICIOS: Servicio[] = [
  // ============ CEJAS ============
  {
    id: 'cejas-perfilado',
    nombre: 'Perfilado de cejas',
    descripcion: 'Diseño individualizado de la forma de las cejas según las facciones del rostro.',
    categoria: 'cejas',
    imagen: `${import.meta.env.BASE_URL}assets/cejas/perfilado-de-cejas.png`,
    duracion: '30-60 minutos',
  },
  {
    id: 'cejas-laminado',
    nombre: 'Laminado de cejas',
    descripcion: 'Alineación y fijación del vello de las cejas. Incluye perfilado sin cargo.',
    categoria: 'cejas',
    imagen: `${import.meta.env.BASE_URL}assets/cejas/laminado-de-cejas.png`,
    duracion: '60 minutos',
  },
  {
    id: 'cejas-henna',
    nombre: 'Henna de cejas',
    descripcion: 'Pigmentación temporal del vello y la piel. Incluye perfilado sin cargo.',
    categoria: 'cejas',
    imagen: `${import.meta.env.BASE_URL}assets/cejas/henna.png`,
    duracion: '30-60 minutos',
  },
  {
    id: 'cejas-tinte',
    nombre: 'Tinte de cejas',
    descripcion: 'Coloración semipermanente del vello de las cejas. Incluye perfilado sin cargo.',
    categoria: 'cejas',
    imagen: `${import.meta.env.BASE_URL}assets/cejas/tinte-de-cejas.png`,
    duracion: '30-60 minutos',
  },
  {
    id: 'cejas-nutricion',
    nombre: 'Nutrición de cejas',
    descripcion: 'Tratamiento de hidratación y cuidado del vello. Incluye perfilado sin cargo.',
    categoria: 'cejas',
    imagen: `${import.meta.env.BASE_URL}assets/cejas/nutricion-de-cejas.png`,
    duracion: '30 minutos',
  },
  {
    id: 'cejas-botox',
    nombre: 'Botox de cejas',
    descripcion: 'Tratamiento nutritivo intensivo para el vello de las cejas. Incluye perfilado sin cargo.',
    categoria: 'cejas',
    imagen: `${import.meta.env.BASE_URL}assets/cejas/botox-de-cejas.png`,
    duracion: '30 minutos',
  },

  // ============ PESTAÑAS ============
  {
    id: 'pestanas-lifting',
    nombre: 'Lifting de pestañas',
    descripcion: 'Curvatura y elevación de las pestañas naturales.',
    categoria: 'pestanas',
    imagen: `${import.meta.env.BASE_URL}assets/pestanas/lifting.png`,
    duracion: '60-90 minutos',
  },
  {
    id: 'pestanas-tinte',
    nombre: 'Tinte de pestañas',
    descripcion: 'Coloración semipermanente que oscurece las pestañas.',
    categoria: 'pestanas',
    imagen: `${import.meta.env.BASE_URL}assets/pestanas/tinte-de-pestanas.png`,
    duracion: '15 minutos',
  },
  {
    id: 'pestanas-nutricion',
    nombre: 'Nutrición de pestañas',
    descripcion: 'Tratamiento de hidratación y cuidado de las pestañas naturales.',
    categoria: 'pestanas',
    imagen: `${import.meta.env.BASE_URL}assets/pestanas/nutricion-de-pestanas.png`,
    duracion: '15 minutos',
  },
  {
    id: 'pestanas-botox',
    nombre: 'Botox de pestañas',
    descripcion: 'Tratamiento nutritivo intensivo para las pestañas.',
    categoria: 'pestanas',
    imagen: `${import.meta.env.BASE_URL}assets/pestanas/botox-de-pestanas.png`,
    duracion: '30 minutos',
  },

  // ============ EXTENSIONES DE PESTAÑAS ============
  {
    id: 'extensiones-clasicas',
    nombre: 'Extensiones clásicas',
    descripcion: 'Extensiones individuales de fibras sintéticas con un acabado discreto.',
    categoria: 'extensiones',
    imagen: `${import.meta.env.BASE_URL}assets/extensiones/extensiones-clasicas.png`,
    duracion: '90-120 minutos',
  },
  {
    id: 'extensiones-efecto-rimmel',
    nombre: 'Efecto Rímel',
    descripcion: 'Acabado que imita el aspecto de las pestañas maquilladas con máscara.',
    categoria: 'extensiones',
    imagen: `${import.meta.env.BASE_URL}assets/extensiones/efecto-rimmel.png`,
    duracion: '90-120 minutos',
  },
  {
    id: 'extensiones-hibridas',
    nombre: 'Extensiones híbridas',
    descripcion: 'Combinación de extensiones clásicas y técnicas de volumen.',
    categoria: 'extensiones',
    imagen: `${import.meta.env.BASE_URL}assets/extensiones/extensiones-hibridas.png`,
    duracion: '90-120 minutos',
  },
  {
    id: 'extensiones-volumen-hawaiano',
    nombre: 'Volumen hawaiano',
    descripcion: 'Diseño liviano, texturizado y con pequeñas puntas de distintas longitudes.',
    categoria: 'extensiones',
    imagen: `${import.meta.env.BASE_URL}assets/extensiones/volumen-hawaiano.png`,
    duracion: '90-120 minutos',
  },
  {
    id: 'extensiones-volumen-brasilero',
    nombre: 'Volumen brasilero',
    descripcion: 'Extensiones con un acabado de mayor densidad y definición.',
    categoria: 'extensiones',
    imagen: `${import.meta.env.BASE_URL}assets/extensiones/volumen-brasilero.png`,
    duracion: '90-120 minutos',
  },
  {
    id: 'extensiones-volumen-egipcio',
    nombre: 'Volumen egipcio',
    descripcion: 'Diseño de extensiones con un efecto alargado.',
    categoria: 'extensiones',
    imagen: `${import.meta.env.BASE_URL}assets/extensiones/volumen-egipcio.png`,
    duracion: '90-120 minutos',
  },
  {
    id: 'extensiones-volumen-tecnologico-mediano',
    nombre: 'Volumen tecnológico medio',
    descripcion: 'Extensiones realizadas con abanicos prefabricados de volumen intermedio.',
    categoria: 'extensiones',
    imagen: `${import.meta.env.BASE_URL}assets/extensiones/volumen-tecnologico-mediano.png`,
    duracion: '90-120 minutos',
  },
  {
    id: 'extensiones-mega-volumen-tecnologico',
    nombre: 'Mega volumen tecnológico',
    descripcion: 'Extensiones con abanicos ligeros de alta densidad.',
    categoria: 'extensiones',
    imagen: `${import.meta.env.BASE_URL}assets/extensiones/mega-volumen-tecnologico.png`,
    duracion: '90-120 minutos',
  },

  // ============ TRATAMIENTOS FACIALES ============
  {
    id: 'faciales-limpieza-simple',
    nombre: 'Limpieza facial simple',
    descripcion: 'Higiene superficial del rostro, exfoliación suave, mascarilla, hidratación y protección solar.',
    categoria: 'faciales',
    imagen: `${import.meta.env.BASE_URL}assets/faciales/limpieza-facial-simple.png`,
    duracion: '60 minutos',
  },
  {
    id: 'faciales-limpieza-profunda',
    nombre: 'Limpieza facial profunda',
    descripcion: 'Higiene facial más completa, que contempla el tratamiento de impurezas acumuladas.',
    categoria: 'faciales',
    imagen: `${import.meta.env.BASE_URL}assets/faciales/limpieza-facial-profunda.png`,
    duracion: '90 minutos',
  },
  {
    id: 'faciales-hydraglow',
    nombre: 'HydraGlow',
    descripcion: 'Tratamiento facial centrado en la hidratación y luminosidad.',
    categoria: 'faciales',
    imagen: `${import.meta.env.BASE_URL}assets/faciales/hydraglow.png`,
    duracion: '90-120 minutos',
  },
  {
    id: 'faciales-pure-skin',
    nombre: 'Pure Skin',
    descripcion: 'Limpieza facial personalizada que incorpora aparatología para el cuidado de la piel.',
    categoria: 'faciales',
    imagen: `${import.meta.env.BASE_URL}assets/faciales/pure-skin.png`,
    duracion: '90-120 minutos',
  },
  {
    id: 'faciales-glass-skin',
    nombre: 'Glass Skin',
    descripcion: 'Tratamiento facial enfocado en la hidratación y renovación superficial. Incluye dermaplaning.',
    categoria: 'faciales',
    imagen: `${import.meta.env.BASE_URL}assets/faciales/glass-skin.png`,
    duracion: '90-120 minutos',
  },
  {
    id: 'faciales-skin-renew',
    nombre: 'Skin Renew',
    descripcion: 'Peeling químico personalizado sujeto a una evaluación previa de la piel.',
    categoria: 'faciales',
    imagen: `${import.meta.env.BASE_URL}assets/faciales/skin-renew.png`,
    duracion: '90-120 minutos',
  },
  {
    id: 'faciales-lift-and-firm',
    nombre: 'Lift & Firm',
    descripcion: 'Tratamiento profesional de radiofrecuencia facial.',
    categoria: 'faciales',
    imagen: `${import.meta.env.BASE_URL}assets/faciales/lift-and-firm.png`,
    duracion: '90-120 minutos',
  },
  {
    id: 'faciales-skin-needling',
    nombre: 'Skin Needling',
    descripcion: 'Tratamiento profesional con Dermapen orientado al abordaje de irregularidades de textura y cicatrices.',
    categoria: 'faciales',
    imagen: `${import.meta.env.BASE_URL}assets/faciales/skin-needling.png`,
    duracion: '90-120 minutos',
    evaluacionPrevia: true,
    infoAdicional: 'Requiere evaluación de la piel previa al tratamiento para determinar la profundidad de las microagujas.',
  },
];

export const CATEGORIAS: { id: CategoriaServicio; nombre: string }[] = [
  { id: 'cejas', nombre: 'Cejas' },
  { id: 'pestanas', nombre: 'Pestañas' },
  { id: 'extensiones', nombre: 'Extensiones de pestañas' },
  { id: 'faciales', nombre: 'Tratamientos faciales' },
];

export const YATURNO_URL = 'https://www.yaturno.com/c/rose-studio';
