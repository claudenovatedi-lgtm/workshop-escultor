// Carballo B — All mock data for the prototype
// Realistic Unsplash photos used as placeholder images

export interface Category {
  id: string;
  slug: string;
  name: string;
  namePlural: string;
  description: string;
  longDescription: string;
  workCount: number;
  coverImage: string;
  accentColor?: string;
  howWeWork: string[];
  facts: string[];
  faq: { q: string; a: string }[];
}

export interface Work {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  material: string;
  dimensions: string;
  year: number;
  location: string;
  status: 'disponible' | 'reproducible' | 'encargo';
  description: string;
  story?: string;
  images: string[];
  featured?: boolean;
  featuredHome?: boolean;
}

export interface Commission {
  id: string;
  reference: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  type: string;
  audience: string;
  material: string;
  dimensions: string;
  budget: string;
  notes: string;
  status: 'nuevo' | 'en-proceso' | 'presupuestado' | 'aceptado' | 'en-produccion' | 'entregado' | 'cancelado';
  createdAt: string;
  updatedAt: string;
  messages: { from: 'client' | 'admin'; text: string; date: string }[];
  internalNotes?: string;
}

export interface PressItem {
  id: string;
  outlet: string;
  year: number;
  headline: string;
  summary: string;
  url?: string;
  image?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  date: string;
  author: string;
  readTime: string;
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'administrador' | 'gerente' | 'marketing' | 'empleado' | 'cliente';
  avatar?: string;
  createdAt: string;
}

// ─── CATEGORIES ───────────────────────────────────────────────────────────────

export const categories: Category[] = [
  {
    id: 'cruceiros',
    slug: 'cruceiros',
    name: 'Cruceiro',
    namePlural: 'Cruceiros',
    description: 'Símbolo de Galicia tallado en granito gallego, desde el fuste hasta la capilla.',
    longDescription: 'Los cruceiros son el alma de Galicia. Tallados en granito autóctono, cada pieza que sale de nuestro taller es única: desde el fuste moldurado hasta la capilla con sus imágenes sagradas. Trabajamos cruceiros de nueva planta y restauraciones de piezas históricas con metodología de patrimonio.',
    workCount: 10,
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    howWeWork: ['Diseño personalizado y aprobación de boceto', 'Selección del bloque de granito gallego', 'Talla manual del fuste y capilla', 'Montaje e instalación en el lugar definitivo', 'Certificado de obra y documentación fotográfica'],
    facts: ['Más de 30 cruceiros realizados en 50 años', 'Utilizamos granito gris y rosado de Ourense', 'Pueden incluir imágenes del Calvario, la Virgen o el santo patrón'],
    faq: [
      { q: '¿Cuánto tiempo lleva hacer un cruceiro?', a: 'Dependiendo del tamaño y detalle, entre 3 y 6 meses desde la confirmación del encargo.' },
      { q: '¿Puedo encargar un cruceiro para un ayuntamiento?', a: 'Sí, trabajamos habitualmente con ayuntamientos y parroquias. Emitimos facturas y documentación oficial.' },
      { q: '¿Hacéis restauraciones de cruceiros antiguos?', a: 'Sí, restauramos con metodología de patrimonio: documentación previa, consolidación y reintegración fiel al original.' },
      { q: '¿El precio incluye la instalación?', a: 'Sí, el presupuesto siempre incluye montaje e instalación en el lugar indicado.' },
    ],
  },
  {
    id: 'horreos',
    slug: 'horreos',
    name: 'Hórreo',
    namePlural: 'Hórreos',
    description: 'Hórreos de granito gallego con pináculos, pilastras y acabados tradicionales.',
    longDescription: 'El hórreo es el patrimonio vivo de Galicia. Nuestros hórreos combinan la técnica milenaria con maquinaria de precisión: bloques de granito cortados al milímetro y ensamblados a mano. Desde piezas de 2 metros hasta hórreos monumentales de más de 20 metros.',
    workCount: 16,
    coverImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    howWeWork: ['Medición y diseño según la normativa gallega', 'Elaboración de los bloques de granito', 'Talla de pináculos, escaleras y pilastras', 'Ensamblaje en seco tradicional', 'Tratamiento protector del granito'],
    facts: ['Los hórreos pueden durar más de 500 años', 'Cada pieza lleva marcas de cantero únicas', 'Trabajamos con granito rosado y gris según la tradición de cada comarca'],
    faq: [
      { q: '¿Necesito licencia para instalar un hórreo?', a: 'En suelo rústico y jardines privados suele ser necesaria licencia municipal. Os asesoramos en el proceso.' },
      { q: '¿Puedo reproducir el estilo de un hórreo histórico?', a: 'Sí, documentamos piezas históricas y las reproducimos con exactitud, respetando proporciones y motivos originales.' },
      { q: '¿Hacéis hórreos de varios tamaños?', a: 'Sí, desde hórreos de 2 m hasta piezas de más de 20 m de longitud.' },
    ],
  },
  {
    id: 'fuentes',
    slug: 'fuentes',
    name: 'Fuente',
    namePlural: 'Fuentes',
    description: 'Fuentes para jardín e interior en granito, mármol o combinación de materiales.',
    longDescription: 'Una fuente de piedra transforma cualquier espacio. Diseñamos y tallamos fuentes a medida para jardines privados, patios, plazas y proyectos de arquitectura de paisaje. Disponemos de modelos en exposición listos para llevar o podemos crear una pieza exclusiva desde cero.',
    workCount: 15,
    coverImage: 'https://images.unsplash.com/photo-1545167622-3a6ac756afa4?w=800&q=80',
    howWeWork: ['Diseño y boceto 3D de la fuente', 'Selección de material (granito, mármol, pizarra)', 'Talla manual de tazas, columna y base', 'Perforado para instalación de bomba y circuito de agua', 'Prueba en taller antes de la entrega'],
    facts: ['Disponemos de más de 15 modelos en exposición', 'Pueden ser de una, dos o tres tazas', 'Trabajamos con sistemas de recirculación de agua eficientes'],
    faq: [
      { q: '¿Las fuentes vienen preparadas para conectar el agua?', a: 'Sí, todas nuestras fuentes se entregan con los tubos de paso ya taladrados y listos para la instalación.' },
      { q: '¿Qué mantenimiento necesita una fuente de granito?', a: 'Mínimo. Un sellante anual y limpieza periódica de la bomba es suficiente.' },
    ],
  },
  {
    id: 'esculturas',
    slug: 'esculturas',
    name: 'Escultura',
    namePlural: 'Esculturas',
    description: 'Escultura figurativa y abstracta en granito, mármol, bronce y madera.',
    longDescription: 'La escultura es el núcleo de nuestro trabajo. Desde figuras religiosas hasta obra pública contemporánea, cada pieza nace de un proyecto con el cliente y se ejecuta con talla directa a mano. Trabajamos en colaboración con artistas, arquitectos y coleccionistas particulares.',
    workCount: 39,
    coverImage: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800&q=80',
    howWeWork: ['Reunión inicial y definición del proyecto', 'Modelo en barro o maqueta previa', 'Selección del bloque de material', 'Talla directa: desbaste, modelado, acabado', 'Pátina o pulido según el diseño'],
    facts: ['Colaboración de +25 años con Eduardo Chillida', 'Obras en Galicia, Cataluña, Valencia, Venezuela y Francia', 'Premio Francisco de Moure 2009'],
    faq: [
      { q: '¿Trabajáis con artistas externos?', a: 'Sí, realizamos la ejecución técnica de proyectos de escultores y artistas que nos proporcionan el diseño.' },
      { q: '¿Cuánto puede costar una escultura a medida?', a: 'El precio varía enormemente según material, tamaño y detalle. Contáctanos para un presupuesto personalizado sin compromiso.' },
    ],
  },
  {
    id: 'construccion-en-piedra',
    slug: 'construccion-en-piedra',
    name: 'Construcción en piedra',
    namePlural: 'Construcción en piedra',
    description: 'Muros, escaleras, arcos, fachadas y elementos de construcción en granito para proyectos de arquitectura.',
    longDescription: 'La piedra como material constructivo: muros de mampostería, escaleras monolíticas, arcos de medio punto, fachadas de granito y elementos singulares para arquitectura residencial y pública. Trabajamos junto a arquitectos y constructoras desde la fase de proyecto.',
    workCount: 28,
    coverImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    howWeWork: ['Reunión técnica con arquitecto o promotor', 'Elaboración de planos de detalle y despiece', 'Suministro y corte en taller', 'Colocación y sellado in situ', 'Revisión y entrega firmada'],
    facts: ['Homologados para obra pública en Galicia', 'Trabajamos con granito, pizarra y cuarcita', 'Proyectos residenciales y monumentales'],
    faq: [
      { q: '¿Hacéis presupuesto por m² o por proyecto?', a: 'Habitualmente por proyecto, con desglose por partidas. También podemos presupuestar por m² para obras lineales.' },
    ],
  },
  {
    id: 'arte-funerario',
    slug: 'arte-funerario',
    name: 'Arte fúnebre',
    namePlural: 'Arte fúnebre',
    description: 'Panteones, lápidas, estelas y esculturas funerarias en granito y mármol para cementerios de toda España.',
    longDescription: 'Con profundo respeto y cuidado, creamos monumentos funerarios que honran la memoria de quien se va. Desde lápidas personalizadas hasta grandes panteones familiares, cada pieza lleva el nombre y la historia del difunto grabados para siempre en la piedra.',
    workCount: 20,
    coverImage: 'https://images.unsplash.com/photo-1562184552-997c461e79b6?w=800&q=80',
    howWeWork: ['Consulta discreta y sensible con la familia', 'Diseño del monumento y prueba de letras', 'Talla o grabado con láser de precisión', 'Instalación en el cementerio', 'Garantía y mantenimiento'],
    facts: ['Trabajamos con todas las normativas de cementerios españoles', 'Letras grabadas garantizadas de por vida', 'Disponemos de modelos desde 48h en emergencia'],
    faq: [
      { q: '¿Cuánto tiempo tarda una lápida personalizada?', a: 'Entre 2 y 4 semanas para lápidas estándar con grabado personalizado.' },
      { q: '¿Podéis instalar en cualquier cementerio de España?', a: 'Sí, coordinamos la instalación en cementerios de toda España.' },
    ],
  },
  {
    id: 'decoracion-de-jardines',
    slug: 'decoracion-de-jardines',
    name: 'Decoración de jardines',
    namePlural: 'Decoración de jardines',
    description: 'Esculturas, bancos, maceteros, columnas y elementos decorativos para jardines privados y públicos.',
    longDescription: 'El jardín como extensión del alma de la casa: columnas miliarias, maceteros monumentales, bancos de granito, esculturas decorativas y elementos de piedra que convierten cualquier espacio exterior en un lugar con carácter.',
    workCount: 14,
    coverImage: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
    howWeWork: ['Visita al jardín o espacios a decorar', 'Propuesta de elementos y disposición', 'Elaboración en taller', 'Entrega e instalación', 'Asesoramiento en el cuidado'],
    facts: ['La piedra gallega no necesita mantenimiento especial', 'Piezas resistentes a temperaturas extremas', 'Disponemos de stock de piezas clásicas en exposición'],
    faq: [
      { q: '¿Puedo comprar una pieza para llevar?', a: 'Sí, en nuestra exposición disponemos de decenas de piezas listas para llevar el mismo día.' },
    ],
  },
  {
    id: 'barbacoas',
    slug: 'barbacoas',
    name: 'Barbacoa',
    namePlural: 'Barbacoas',
    description: 'Barbacoas y asadores de granito gallego para jardines y espacios exteriores.',
    longDescription: 'Una barbacoa de granito gallego es para toda la vida. Construimos barbacoas a medida integrando parrilla, horno de leña, fregadero y encimera, todo en piedra maciza. Pieza única que se convierte en el corazón del jardín.',
    workCount: 12,
    coverImage: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
    howWeWork: ['Medición del espacio disponible', 'Diseño a medida con todos los elementos deseados', 'Fabricación en taller', 'Instalación y nivelación in situ', 'Prueba de fuego incluida'],
    facts: ['El granito soporta temperaturas de más de 1000 °C', 'Pueden incluir horno, asador, fregadero y mesa', 'Sin mantenimiento: la piedra dura décadas'],
    faq: [
      { q: '¿Puedo elegir el tamaño exacto?', a: 'Sí, todo se fabrica a medida según el espacio disponible y las funciones que queráis incluir.' },
    ],
  },
  {
    id: 'heraldica',
    slug: 'heraldica',
    name: 'Heráldica',
    namePlural: 'Heráldica',
    description: 'Escudos heráldicos familiares, municipales e institucionales tallados a mano en granito.',
    longDescription: 'Los escudos heráldicos en piedra son el símbolo de la identidad familiar e institucional. Tallamos escudos para fachadas de pazos, casas blasonadas, ayuntamientos y entidades. Investigamos la heráldica original y ejecutamos la pieza con la máxima fidelidad histórica.',
    workCount: 10,
    coverImage: 'https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=800&q=80',
    howWeWork: ['Investigación heráldica del linaje o institución', 'Boceto y aprobación del diseño', 'Talla en granito o piedra caliza', 'Instalación en la fachada o lugar indicado', 'Documentación histórica adjunta'],
    facts: ['Hemos tallado escudos para más de 20 municipios gallegos', 'Trabajamos con archivos históricos y heráldicos', 'Piezas que duran siglos sin restauración'],
    faq: [
      { q: '¿Podéis investigar el escudo de mi familia?', a: 'Sí, colaboramos con historiadores heráldicos para documentar linajes y diseñar escudos auténticos.' },
    ],
  },
  {
    id: 'chimeneas',
    slug: 'chimeneas',
    name: 'Chimenea',
    namePlural: 'Chimeneas',
    description: 'Chimeneas de granito y mármol para interiores y exteriores, funcionales y decorativas.',
    longDescription: 'Una chimenea de piedra es calor, historia y belleza. Tallamos chimeneas para salones, cocinas y espacios exteriores en granito gallego, mármol de Carrara o combinaciones mixtas. Piezas funcionales con carácter escultural.',
    workCount: 7,
    coverImage: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80',
    howWeWork: ['Medición del hueco de chimenea existente o planificado', 'Diseño de la campana, pilares y repisa', 'Talla en taller con máquina y acabado a mano', 'Montaje in situ coordinado con el instalador', 'Sellado y retoque final'],
    facts: ['El granito es ignífugo y no acumula humedad', 'Disponemos de modelos clásicos y contemporáneos', 'Instalamos coordinados con vuestra empresa de instalación'],
    faq: [
      { q: '¿Puedo adaptar una chimenea existente?', a: 'Sí, podemos fabricar solo la repisa o la campana para renovar una chimenea existente.' },
    ],
  },
];

// ─── WORKS ────────────────────────────────────────────────────────────────────

export const works: Work[] = [
  // CRUCEIROS
  {
    id: 'cruceiro-hermandad-valenciana',
    slug: 'cruceiro-hermandad-gallega-valencia',
    title: 'Cruceiro de la Hermandad Gallega de Valencia',
    categoryId: 'cruceiros',
    material: 'Granito gris de Ourense',
    dimensions: '4,5 m de altura',
    year: 1996,
    location: 'Valencia',
    status: 'reproducible',
    featured: true,
    featuredHome: true,
    description: 'Cruceiro realizado en granito gallego con motivo del 50 aniversario de la Hermandad.',
    story: 'Un cruceiro que simboliza la unión entre Galicia y Valencia y rinde homenaje a nuestras raíces y tradición. Tallado a mano por nuestro equipo de artesanos en nuestro taller de Ourense.\n\nFue encargado por la Hermandad Gallega de Valencia para celebrar el 50 aniversario de la institución, como símbolo permanente de la comunidad gallega en tierras valencianas. La capilla superior incluye imágenes del Calvario talladas con detalle excepcional.',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    ],
  },
  {
    id: 'cruceiro-terrassa',
    slug: 'cruceiros-terrassa-apostoles',
    title: 'Cruceiro para la comunidad gallega de Terrassa',
    categoryId: 'cruceiros',
    material: 'Granito gris de Galicia',
    dimensions: '3,8 m de altura',
    year: 1996,
    location: 'Terrassa, Cataluña',
    status: 'reproducible',
    featured: true,
    description: 'Cruceiro con imágenes del Calvario talladas a mano, símbolo de la presencia gallega en Cataluña.',
    story: 'Encargado por la comunidad gallega de Terrassa, este cruceiro representa la memoria viva de Galicia en tierras catalanas.',
    images: ['https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=1200&q=80'],
  },
  {
    id: 'cruceiro-camino-mozarabe',
    slug: 'cruceiro-camino-mozarabe',
    title: 'Cruceiro del Camino Mozárabe',
    categoryId: 'cruceiros',
    material: 'Granito rosado de Ourense',
    dimensions: '5,2 m de altura',
    year: 2009,
    location: 'Ourense',
    status: 'encargo',
    featured: true,
    description: 'Cruceiro galardonado con el Premio Francisco de Moure 2009, instalado en el Camino Mozárabe.',
    story: 'Esta pieza fue galardonada con el Premio Francisco de Moure 2009, el más importante reconocimiento a la cantería tradicional gallega. El cruceiro señala el tramo ourensano del Camino Mozárabe de Santiago.',
    images: ['https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=1200&q=80'],
  },
  {
    id: 'cruceiro-parroquia-maceda',
    slug: 'cruceiro-parroquia-maceda',
    title: 'Cruceiro parroquial de Maceda',
    categoryId: 'cruceiros',
    material: 'Granito gris',
    dimensions: '3,2 m de altura',
    year: 2015,
    location: 'Maceda, Ourense',
    status: 'encargo',
    description: 'Cruceiro para la parroquia de San Lourenzo de Maceda, tierra natal de Nicanor Carballo.',
    images: ['https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80'],
  },
  {
    id: 'cruceiro-oracion-traballador',
    slug: 'cruceiro-oracion-traballador',
    title: 'Oración do Traballador',
    categoryId: 'cruceiros',
    material: 'Granito azul de Ourense',
    dimensions: '4 m de altura',
    year: 2000,
    location: 'Ourense',
    status: 'encargo',
    featured: true,
    description: 'Cruceiro monumental dedicado al trabajador gallego, con iconografía del trabajo y la tierra.',
    story: 'La «Oración do Traballador» es una de las obras más emotivas del taller. Tallada en granito azul de Ourense, fue concebida como homenaje al pueblo trabajador de Galicia.',
    images: ['https://images.unsplash.com/photo-1513836279014-a89f7d76ae86?w=1200&q=80'],
  },

  // HÓRREOS
  {
    id: 'horreo-san-cibrao',
    slug: 'horreo-san-cibrao-das-vinas',
    title: 'Hórreo familiar de San Cibrao das Viñas',
    categoryId: 'horreos',
    material: 'Granito gris y rosado de Ourense',
    dimensions: '8 m de longitud · 4 pilares',
    year: 2018,
    location: 'San Cibrao das Viñas, Ourense',
    status: 'reproducible',
    featured: true,
    description: 'Hórreo de gran tamaño con escalera lateral y pináculos rematados en bola. Incluye sistema de cierre tradicional.',
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80'],
  },
  {
    id: 'horreo-camino-frances',
    slug: 'horreo-camino-frances',
    title: 'Hórreo del Camino Francés',
    categoryId: 'horreos',
    material: 'Granito de Porriño',
    dimensions: '12 m de longitud · 6 pilares',
    year: 2020,
    location: 'Palas de Rei, Lugo',
    status: 'encargo',
    description: 'Gran hórreo ceremonial para un pazo restaurado en el Camino de Santiago.',
    images: ['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80'],
  },
  {
    id: 'horreo-pazo-ribeiro',
    slug: 'horreo-pazo-ribeiro',
    title: 'Hórreo del Pazo do Ribeiro',
    categoryId: 'horreos',
    material: 'Granito gris con piñeiros en mármol',
    dimensions: '6 m de longitud',
    year: 2016,
    location: 'O Ribeiro, Ourense',
    status: 'disponible',
    description: 'Hórreo de tipo orensano con escalera de acceso frontal y remates en mármol de Carrara.',
    images: ['https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80'],
  },

  // FUENTES
  {
    id: 'fuente-jardin-tias',
    slug: 'fuente-jardin-particular-tias',
    title: 'Fuente de jardín con taza triple',
    categoryId: 'fuentes',
    material: 'Granito azul de Ourense',
    dimensions: '1,4 m de altura · Ø 80 cm',
    year: 2022,
    location: 'Lanzarote',
    status: 'reproducible',
    featured: true,
    description: 'Fuente de tres tazas con sistema de recirculación de agua. Acabado apomazado en granito azul.',
    images: ['https://images.unsplash.com/photo-1545167622-3a6ac756afa4?w=1200&q=80'],
  },
  {
    id: 'fuente-plaza-celanova',
    slug: 'fuente-plaza-celanova',
    title: 'Fuente monumental de la Plaza Mayor de Celanova',
    categoryId: 'fuentes',
    material: 'Granito gris y negro de Galicia',
    dimensions: '2,2 m de altura · Ø 1,8 m',
    year: 2005,
    location: 'Celanova, Ourense',
    status: 'encargo',
    featured: true,
    description: 'Fuente pública de cuatro surtidores con base octogonal y columna central historiada.',
    images: ['https://images.unsplash.com/photo-1487088678257-3a541e6e3922?w=800&q=80'],
  },
  {
    id: 'fuente-patio-interior',
    slug: 'fuente-patio-interior-ourense',
    title: 'Fuente para patio interior',
    categoryId: 'fuentes',
    material: 'Mármol de Carrara',
    dimensions: '0,9 m de altura · Ø 60 cm',
    year: 2023,
    location: 'Ourense',
    status: 'disponible',
    description: 'Pequeña fuente de mármol blanco de Carrara para patio interior. Incluye sistema de recirculación silencioso.',
    images: ['https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80'],
  },

  // ESCULTURAS
  {
    id: 'kennedy-houston',
    slug: 'escultura-kennedy-houston',
    title: 'Escultura de Kennedy (Houston, Texas)',
    categoryId: 'esculturas',
    material: 'Granito negro de Galicia',
    dimensions: '2,8 m de altura',
    year: 1998,
    location: 'Houston, Texas (EE.UU.)',
    status: 'encargo',
    featured: true,
    featuredHome: false,
    description: 'Escultura monumental de John F. Kennedy tallada para Houston en colaboración con Eduardo Chillida.',
    story: 'Una de las obras más emblemáticas del taller: la escultura de Kennedy para Houston fue realizada en estrecha colaboración con el maestro Eduardo Chillida, quien confió en el taller de Nicanor Carballo para ejecutar la pieza en granito negro gallego. Esta colaboración marcó el inicio de una relación de más de 25 años.',
    images: ['https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=1200&q=80'],
  },
  {
    id: 'escultura-menhir',
    slug: 'escultura-menhir-contemporaneo',
    title: 'Menhir contemporáneo',
    categoryId: 'esculturas',
    material: 'Granito rosado de Ourense',
    dimensions: '3,5 m de altura',
    year: 2014,
    location: 'Colección privada, Galicia',
    status: 'disponible',
    description: 'Escultura abstracta de inspiración prehistórica. Granito rosado con acabado mixto: apomazado en la base y toscamente desbastado en la parte superior.',
    images: ['https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80'],
  },
  {
    id: 'escultura-maternidad',
    slug: 'escultura-maternidad',
    title: 'Maternidad',
    categoryId: 'esculturas',
    material: 'Mármol de Carrara',
    dimensions: '1,2 m de altura',
    year: 2019,
    location: 'Colección privada, Barcelona',
    status: 'disponible',
    featured: true,
    description: 'Figura materna en mármol blanco de Carrara, de formas suaves y expresivas. Acabado pulido y mate combinados.',
    images: ['https://images.unsplash.com/photo-1549490349-8643362247b5?w=800&q=80'],
  },
  {
    id: 'escultura-chillida-serie',
    slug: 'escultura-serie-chillida',
    title: 'Serie Chillida — "Peine del viento" (réplica autorizada)',
    categoryId: 'esculturas',
    material: 'Granito gris y acero cortén',
    dimensions: 'Variable',
    year: 2001,
    location: 'Colecciones privadas',
    status: 'encargo',
    description: 'Réplicas autorizadas de elementos de la obra de Eduardo Chillida, ejecutadas por el taller tras años de colaboración con el maestro.',
    images: ['https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80'],
  },
  {
    id: 'escultura-arbol-vida',
    slug: 'escultura-arbol-vida',
    title: 'Árbol de la Vida',
    categoryId: 'esculturas',
    material: 'Granito azul de Ourense',
    dimensions: '1,8 m de altura',
    year: 2021,
    location: 'Jardín privado, A Coruña',
    status: 'reproducible',
    description: 'Escultura de jardín con forma orgánica que evoca el crecimiento y la vida. Acabado natural.',
    images: ['https://images.unsplash.com/photo-1513836279014-a89f7d76ae86?w=800&q=80'],
  },

  // CONSTRUCCIÓN EN PIEDRA
  {
    id: 'muro-mamposteria',
    slug: 'muro-mamposteria-jardin',
    title: 'Muro de mampostería para jardín privado',
    categoryId: 'construccion-en-piedra',
    material: 'Granito de Ourense',
    dimensions: '60 m de longitud · 1,2 m de altura',
    year: 2020,
    location: 'Xinzo de Limia, Ourense',
    status: 'encargo',
    description: 'Muro de mampostería en seco con coronamiento de losas inclinadas. Técnica tradicional.',
    images: ['https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80'],
  },
  {
    id: 'escalera-granito',
    slug: 'escalera-granito-exterior',
    title: 'Escalera exterior de granito monolítico',
    categoryId: 'construccion-en-piedra',
    material: 'Granito gris de Galicia',
    dimensions: '12 peldaños · 1,8 m de anchura',
    year: 2022,
    location: 'Pazo restaurado, Ourense',
    status: 'encargo',
    description: 'Escalera exterior de acceso a un pazo restaurado, con peldaños monolíticos y barandilla de piedra.',
    images: ['https://images.unsplash.com/photo-1560440021-33f9b867899d?w=800&q=80'],
  },
  {
    id: 'arco-fachada',
    slug: 'arco-fachada-casa-rural',
    title: 'Arco de entrada para casa rural',
    categoryId: 'construccion-en-piedra',
    material: 'Granito rosado',
    dimensions: '3,5 m de altura · 2,8 m de luz',
    year: 2018,
    location: 'Maceda, Ourense',
    status: 'encargo',
    description: 'Arco de medio punto en granito rosado para la entrada de una casa rural rehabilitada.',
    images: ['https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a?w=800&q=80'],
  },

  // ARTE FÚNEBRE
  {
    id: 'panteon-familia-rodriguez',
    slug: 'panteon-familia-rodriguez',
    title: 'Panteón familiar Rodríguez',
    categoryId: 'arte-funerario',
    material: 'Granito negro de Galicia con detalles en bronce',
    dimensions: '2,4 m de altura · 3 × 2,5 m base',
    year: 2017,
    location: 'Cementerio de Ourense',
    status: 'encargo',
    description: 'Panteón familiar de estilo clásico con columnas, frontón y ángel custodio en granito negro.',
    images: ['https://images.unsplash.com/photo-1562184552-997c461e79b6?w=1200&q=80'],
  },
  {
    id: 'lapida-personalizada',
    slug: 'lapida-grabado-laser',
    title: 'Lápida con retrato grabado',
    categoryId: 'arte-funerario',
    material: 'Granito negro absoluto',
    dimensions: '90 × 60 cm',
    year: 2023,
    location: 'A Coruña',
    status: 'reproducible',
    description: 'Lápida en granito negro con retrato fotográfico grabado por láser y epitafio personalizado.',
    images: ['https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80'],
  },

  // DECORACIÓN JARDINES
  {
    id: 'columna-miliar',
    slug: 'columna-miliar-jardin',
    title: 'Columna miliaria para jardín',
    categoryId: 'decoracion-de-jardines',
    material: 'Granito gris',
    dimensions: '1,2 m de altura',
    year: 2021,
    location: 'Jardín privado, Vigo',
    status: 'disponible',
    description: 'Réplica de columna miliaria romana en granito gallego, con inscripción a medida.',
    images: ['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80'],
  },
  {
    id: 'banco-granito',
    slug: 'banco-granito-parque',
    title: 'Banco de granito para parque',
    categoryId: 'decoracion-de-jardines',
    material: 'Granito rosado de Ourense',
    dimensions: '1,8 m de longitud',
    year: 2020,
    location: 'Maceda, Ourense',
    status: 'disponible',
    description: 'Banco monolítico para espacios públicos o jardines privados, con canto redondeado y acabado apomazado.',
    images: ['https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80'],
  },
  {
    id: 'macetero-monumental',
    slug: 'macetero-monumental',
    title: 'Macetero monumental',
    categoryId: 'decoracion-de-jardines',
    material: 'Granito gris de Galicia',
    dimensions: 'Ø 80 cm · 70 cm de altura',
    year: 2022,
    location: 'Exposición — disponible',
    status: 'disponible',
    description: 'Macetero circular tallado a mano en granito gris, con acabado natural y drenaje inferior.',
    images: ['https://images.unsplash.com/photo-1445543949571-ffc3e0e2f55e?w=800&q=80'],
  },

  // BARBACOAS
  {
    id: 'barbacoa-con-horno',
    slug: 'barbacoa-horno-fregadero',
    title: 'Barbacoa con horno y fregadero',
    categoryId: 'barbacoas',
    material: 'Granito gris de Ourense',
    dimensions: '2,4 × 0,9 m · 1,1 m de altura',
    year: 2021,
    location: 'Jardín privado, Ourense',
    status: 'reproducible',
    featured: true,
    description: 'Barbacoa completa con parrilla, horno de leña, fregadero y encimera integrados en granito gris.',
    images: ['https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80'],
  },
  {
    id: 'barbacoa-clasica',
    slug: 'barbacoa-clasica',
    title: 'Barbacoa clásica con arco',
    categoryId: 'barbacoas',
    material: 'Granito rosado de Ourense',
    dimensions: '1,6 × 0,8 m',
    year: 2019,
    location: 'Expuesta en taller — disponible',
    status: 'disponible',
    description: 'Barbacoa de estilo clásico con arco frontal y repisa superior. Lista para llevar.',
    images: ['https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80'],
  },

  // HERÁLDICA
  {
    id: 'escudo-familia-carballo',
    slug: 'escudo-heraldico-familia-carballo',
    title: 'Escudo heráldico familia Carballo',
    categoryId: 'heraldica',
    material: 'Granito gris con policromía',
    dimensions: '90 × 75 cm',
    year: 2010,
    location: 'Maceda, Ourense',
    status: 'encargo',
    description: 'Escudo heráldico familiar con cartela y timbre. Policromía aplicada con técnicas tradicionales.',
    images: ['https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=1200&q=80'],
  },
  {
    id: 'escudo-ayuntamiento',
    slug: 'escudo-ayuntamiento-maceda',
    title: 'Escudo del Ayuntamiento de Maceda',
    categoryId: 'heraldica',
    material: 'Granito gris de Ourense',
    dimensions: '1,2 × 1 m',
    year: 2005,
    location: 'Maceda, Ourense',
    status: 'encargo',
    description: 'Escudo institucional del Ayuntamiento de Maceda instalado en la fachada del consistorio.',
    images: ['https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80'],
  },

  // CHIMENEAS
  {
    id: 'chimenea-salon-clasica',
    slug: 'chimenea-salon-clasica',
    title: 'Chimenea de salón clásica',
    categoryId: 'chimeneas',
    material: 'Mármol de Carrara',
    dimensions: '1,8 m de anchura · 1,3 m de altura',
    year: 2020,
    location: 'Colección privada, Madrid',
    status: 'reproducible',
    featured: true,
    description: 'Chimenea de mármol blanco de Carrara con moldurado clásico, consola y repisa superior.',
    images: ['https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&q=80'],
  },
  {
    id: 'chimenea-rustica-granito',
    slug: 'chimenea-rustica-granito',
    title: 'Chimenea rústica de granito',
    categoryId: 'chimeneas',
    material: 'Granito gris de Galicia',
    dimensions: '2,2 m de anchura · 1,6 m de altura',
    year: 2018,
    location: 'Casa rural, Lugo',
    status: 'encargo',
    description: 'Chimenea de gran formato en granito gris con acabado abujardado, integrada en una casa rural de piedra.',
    images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80'],
  },
];

// ─── COMMISSIONS (ENCARGOS) ────────────────────────────────────────────────────

export const commissions: Commission[] = [
  {
    id: 'enc-001',
    reference: 'ENC-2024-001',
    clientName: 'María González Pérez',
    clientEmail: 'maria.gonzalez@gmail.com',
    clientPhone: '612 345 678',
    type: 'cruceiro',
    audience: 'particular',
    material: 'Granito gris',
    dimensions: '3 m de altura',
    budget: '5.000–10.000 €',
    notes: 'Para el jardín de nuestra casa en Ourense. Queremos un cruceiro tradicional con la imagen de Santiago.',
    status: 'presupuestado',
    createdAt: '2024-11-15T10:23:00Z',
    updatedAt: '2024-11-22T14:00:00Z',
    messages: [
      { from: 'admin', text: 'Hola María, hemos recibido su encargo. Le preparamos presupuesto esta semana.', date: '2024-11-16T09:00:00Z' },
      { from: 'client', text: 'Muchas gracias, espero noticias.', date: '2024-11-16T11:30:00Z' },
      { from: 'admin', text: 'Le adjuntamos presupuesto detallado. Importe total: 7.400 € IVA incluido. Plazo: 4 meses.', date: '2024-11-22T14:00:00Z' },
    ],
    internalNotes: 'Cliente con buenos modales. Interesada en la pieza para primavera. Revisar con Nicanor el diseño.',
  },
  {
    id: 'enc-002',
    reference: 'ENC-2024-002',
    clientName: 'Ayuntamiento de Verín',
    clientEmail: 'obras@verin.gal',
    clientPhone: '988 410 010',
    type: 'hórreo',
    audience: 'ayuntamiento',
    material: 'Granito de la zona',
    dimensions: 'Según proyecto técnico',
    budget: 'Más de 20.000 €',
    notes: 'Encargo para el parque etnográfico municipal. Necesitamos documentación técnica para el concurso.',
    status: 'en-proceso',
    createdAt: '2024-10-01T09:00:00Z',
    updatedAt: '2024-11-30T16:00:00Z',
    messages: [
      { from: 'admin', text: 'Recibimos su solicitud. Le llamaremos para concertar visita técnica.', date: '2024-10-02T10:00:00Z' },
      { from: 'client', text: 'Perfecto, estamos disponibles cualquier día de la semana.', date: '2024-10-02T12:00:00Z' },
    ],
    internalNotes: 'Gran proyecto. Hablar con el arquitecto municipal para las especificaciones.',
  },
  {
    id: 'enc-003',
    reference: 'ENC-2024-003',
    clientName: 'Carlos Fernández López',
    clientEmail: 'carlos.f@hotmail.com',
    clientPhone: '699 887 766',
    type: 'barbacoa',
    audience: 'particular',
    material: 'Granito rosado',
    dimensions: '2 × 1 m aprox.',
    budget: '2.000–5.000 €',
    notes: 'Barbacoa con horno para jardín de 120 m². Quiero algo elegante que combine con la piedra de la casa.',
    status: 'aceptado',
    createdAt: '2024-11-28T15:00:00Z',
    updatedAt: '2024-12-05T11:00:00Z',
    messages: [
      { from: 'admin', text: 'Carlos, gracias por contactarnos. Tenemos exactamente lo que busca. ¿Le parece bien una visita el viernes?', date: '2024-11-29T09:00:00Z' },
      { from: 'client', text: 'Perfecto, el viernes a las 11 me va bien.', date: '2024-11-29T10:00:00Z' },
      { from: 'admin', text: 'Confirmado. Presupuesto aceptado. Comenzamos en enero.', date: '2024-12-05T11:00:00Z' },
    ],
    internalNotes: 'Cliente decidido. Visita hecha, diseño aprobado. Iniciar en semana 1 de enero.',
  },
  {
    id: 'enc-004',
    reference: 'ENC-2024-004',
    clientName: 'Estudio de Arquitectura Vázquez & Ramos',
    clientEmail: 'proyectos@vr-arquitectura.com',
    clientPhone: '986 234 567',
    type: 'construcción en piedra',
    audience: 'arquitecto',
    material: 'Granito gris de Galicia',
    dimensions: 'Según planos adjuntos',
    budget: 'Más de 20.000 €',
    notes: 'Proyecto de vivienda unifamiliar en Baiona. Escalera exterior, muros de cerramiento y arco de entrada.',
    status: 'en-produccion',
    createdAt: '2024-09-15T08:30:00Z',
    updatedAt: '2024-12-01T10:00:00Z',
    messages: [
      { from: 'admin', text: 'Recibimos los planos. Los revisamos con el equipo técnico.', date: '2024-09-16T09:00:00Z' },
      { from: 'client', text: 'Gracias. El plazo de obra es junio de 2025.', date: '2024-09-16T11:00:00Z' },
    ],
    internalNotes: 'Obra grande. Asignado a José y equipo. Arrancar producción en enero 2025.',
  },
  {
    id: 'enc-005',
    reference: 'ENC-2024-005',
    clientName: 'Ana Martínez Gómez',
    clientEmail: 'ana.martinez@icloud.com',
    clientPhone: '634 567 890',
    type: 'arte fúnebre',
    audience: 'particular',
    material: 'Granito negro absoluto',
    dimensions: 'Estándar cementerio',
    budget: 'Menos de 2.000 €',
    notes: 'Lápida para mi padre con foto grabada y epitafio. Urgente, el cementerio da plazo hasta el 20 de enero.',
    status: 'nuevo',
    createdAt: '2024-12-10T18:00:00Z',
    updatedAt: '2024-12-10T18:00:00Z',
    messages: [],
    internalNotes: '',
  },
];

// ─── PRESS ────────────────────────────────────────────────────────────────────

export const pressItems: PressItem[] = [
  {
    id: 'press-chillida-kennedy',
    outlet: 'La Región — Ourense',
    year: 1998,
    headline: 'El taller de Carballo talla en Ourense la escultura de Kennedy para Houston',
    summary: 'El maestro cantero Nicanor Carballo ejecuta en granito negro gallego la escultura de John F. Kennedy encargada por Houston, en colaboración con el escultor vasco Eduardo Chillida. La pieza, de 2,8 metros de altura, es el símbolo del largo vínculo entre ambos artistas.',
    image: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800&q=80',
  },
  {
    id: 'press-terrassa',
    outlet: 'El Periódico de Catalunya',
    year: 1996,
    headline: 'Los 12 apóstoles de la comunidad gallega de Terrassa, obra de artesanos ourensanos',
    summary: 'El taller de Nicanor Carballo ha concluido los 12 apóstoles en granito gallego encargados por la comunidad gallega de Terrassa para su centro cultural. Las figuras, de tamaño natural, recogen la tradición escultórica religiosa de Galicia.',
    image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80',
  },
  {
    id: 'press-moure',
    outlet: 'Faro de Vigo',
    year: 2009,
    headline: 'Carballo recibe el Premio Francisco de Moure por el cruceiro del Camino Mozárabe',
    summary: 'El taller de Escultor Carballo ha sido galardonado con el Premio Francisco de Moure 2009, el más importante reconocimiento a la cantería gallega, por el cruceiro diseñado e instalado en el tramo ourensano del Camino Mozárabe de Santiago.',
    image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=80',
  },
  {
    id: 'press-valencia',
    outlet: 'Las Provincias — Valencia',
    year: 1996,
    headline: 'La Hermandad Gallega de Valencia inaugura su cruceiro para el 50 aniversario',
    summary: 'La Hermandad Gallega de Valencia inauguró un cruceiro en granito gallego, obra del taller de Nicanor Carballo, con motivo de su 50 aniversario. La pieza, de 4,5 metros de altura, es símbolo de la comunidad gallega en tierras valencianas.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },
  {
    id: 'press-oracion',
    outlet: 'Galicia Hoxe',
    year: 2000,
    headline: '«Oración do Traballador»: Carballo dedica una escultura al pueblo trabajador de Galicia',
    summary: 'El cruceiro «Oración do Traballador», recién instalado en Ourense, es la obra más personal de Nicanor Carballo: un homenaje al trabajador gallego tallado en granito azul de Ourense, con iconografía del trabajo y la tierra que dialoga con la mejor tradición escultórica gallega.',
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7d76ae86?w=800&q=80',
  },
];

// ─── BLOG POSTS ───────────────────────────────────────────────────────────────

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-cruceiros-galicia',
    slug: 'cruceiros-galicia-historia-y-significado',
    title: 'Cruceiros de Galicia: historia, simbolismo y tradición canteira',
    excerpt: 'Los cruceiros son el alma pétrea de Galicia. Descubre su origen, su significado religioso y cómo se tallan hoy con las mismas técnicas de hace siglos.',
    content: `Los cruceiros son monumentos únicos en el mundo: cruces de piedra que jalonan caminos, plazas y cementerios de Galicia desde la Edad Media...`,
    category: 'Patrimonio',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
    date: '2024-10-15',
    author: 'Nicanor Carballo',
    readTime: '6 min',
  },
  {
    id: 'blog-horreos',
    slug: 'horreos-gallegos-arquitectura-en-granito',
    title: 'Hórreos gallegos: arquitectura efímera en granito eterno',
    excerpt: 'El hórreo es el granero que ha alimentado a Galicia durante siglos. Su construcción en granito es una obra de ingeniería y artesanía que el taller Carballo mantiene viva.',
    content: `El hórreo gallego es uno de los tesoros arquitectónicos más singulares de la Península Ibérica...`,
    category: 'Cantería',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
    date: '2024-09-08',
    author: 'Taller Carballo',
    readTime: '5 min',
  },
  {
    id: 'blog-granito-gallego',
    slug: 'granito-gallego-el-material-que-dura-siglos',
    title: 'Granito gallego: el material que dura siglos',
    excerpt: 'Galicia es tierra de granito. Conoce las variedades autóctonas (gris, rosado, azul) que usamos en nuestro taller y por qué ningún otro material las supera en durabilidad y carácter.',
    content: `Galicia es, literalmente, un país de granito. La roca ígnea aflora en toda la geografía gallega...`,
    category: 'Materiales',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
    date: '2024-08-20',
    author: 'Taller Carballo',
    readTime: '4 min',
  },
  {
    id: 'blog-chillida',
    slug: 'eduardo-chillida-y-el-taller-carballo',
    title: '25 años junto a Eduardo Chillida: cantería al servicio del arte',
    excerpt: 'Durante más de 25 años, el taller de Nicanor Carballo fue el ejecutor de piedra de Eduardo Chillida. Una colaboración única entre el maestro vasco y los canteros gallegos.',
    content: `La primera vez que Eduardo Chillida llegó al taller de San Cibrao das Viñas fue en 1975...`,
    category: 'Historia',
    image: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=1200&q=80',
    date: '2024-07-10',
    author: 'Nicanor Carballo',
    readTime: '8 min',
  },
];

// ─── USERS ────────────────────────────────────────────────────────────────────

export const appUsers: AppUser[] = [
  {
    id: 'user-admin',
    name: 'Nicanor Carballo',
    email: 'admin@escultorcarballo.com',
    password: 'admin1234',
    role: 'administrador',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-gerente',
    name: 'Pedro Carballo',
    email: 'gerente@escultorcarballo.com',
    password: 'gerente1234',
    role: 'gerente',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-marketing',
    name: 'Lucía Fernández',
    email: 'marketing@escultorcarballo.com',
    password: 'marketing1234',
    role: 'marketing',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-empleado',
    name: 'José Rodríguez',
    email: 'jose@escultorcarballo.com',
    password: 'empleado1234',
    role: 'empleado',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-cliente',
    name: 'María González Pérez',
    email: 'maria.gonzalez@gmail.com',
    password: 'cliente1234',
    role: 'cliente',
    createdAt: '2024-11-01T00:00:00Z',
  },
];

// ─── HERO VARIANTS CONFIG ─────────────────────────────────────────────────────

export type HeroVariant = 'editorial' | 'slideshow' | 'video';

export const heroVariants: { id: HeroVariant; label: string; description: string }[] = [
  {
    id: 'editorial',
    label: 'Editorial (foto fija)',
    description: 'Foto grande de una obra destacada con overlay lateral. Recomendado.',
  },
  {
    id: 'slideshow',
    label: 'Carrusel de obras',
    description: 'Presentación automática de 3-4 obras a pantalla completa.',
  },
  {
    id: 'video',
    label: 'Vídeo de fondo',
    description: 'Vídeo en bucle del taller con overlay de legibilidad.',
  },
];
