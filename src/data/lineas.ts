// Contenido fijo de las 6 líneas.
// Fuente: _recursos/contenido/textos-cartilla.md (y los renders de
// _recursos/cartilla/paginas-referencia para ubicar notas por producto).
// No inventar precios ni porcentajes: todo valor sale de la cartilla.

export interface Referencia {
  nombre: string;
  /** "Inspirado en …" — solo Humidificador lo trae en la cartilla. */
  inspiradoEn?: string;
  /** Frase corta bajo el nombre (Textil). */
  bajada?: string;
  descripcion: string;
  notas: string[];
}

export interface Paso {
  texto: string;
}

export interface Componente {
  /** Porcentaje tal como aparece en la cartilla, p. ej. "8.2" o "99,4". */
  porcentaje: string;
  insumo: string;
  /** Cantidad por unidad, si la cartilla la da. */
  cantidad?: string;
}

export interface Formula {
  titulo?: string;
  presentacion?: string;
  descripcion?: string;
  componentes: Componente[];
}

export interface CostoItem {
  insumo: string;
  valor: string;
  detalle?: string;
}

/** Ficha de costos simple: insumos → total por unidad. */
export interface CostosSimple {
  tipo: 'simple';
  presentacion: string;
  items: CostoItem[];
  total: string;
}

/** Ficha de costos con varias columnas (gamas o envases). */
export interface CostosTabla {
  tipo: 'tabla';
  presentacion: string;
  /** Encabezados de las columnas de valor. */
  columnas: string[];
  grupos: {
    titulo?: string;
    filas: { insumo: string; detalle?: string; valores: string[] }[];
  }[];
  totales: { titulo: string; filas: { insumo: string; valores: string[] }[] };
  nota?: string;
}

export interface Envase {
  nombre: string;
  capacidad?: string;
  detalle: string[];
}

export interface Gama {
  nombre: string;
  porcentaje: string;
  descripcion: string;
  atributos: string[];
}

/** Cifra destacada en dorado. Siempre tomada de la cartilla. */
export interface Cifra {
  valor: string;
  /** Prefijo o sufijo pequeño junto al número ("$", "%", "+"). */
  prefijo?: string;
  sufijo?: string;
  pie: string;
}

export interface Linea {
  id: string;
  numero: string; // "01"…"06"
  nombre: string;
  /** Nombre comercial de la cartilla. */
  nombreCartilla: string;
  categoria: string; // Hogar / Mascotas / Corporal (cartilla: "LÍNEA HOGAR"…)
  paginas: [number, number];
  portada: {
    titulo: string;
    descripcion: string[];
  };
  /** 2–3 cifras grandes del bloque "La colección". */
  cifras: Cifra[];
  coleccion: {
    texto: string[];
    lista?: { titulo: string; items: string[] };
  };
  referencias?: Referencia[];
  gamas?: Gama[];
  formulas?: Formula[];
  pasos?: { titulo: string; items: Paso[] };
  duracion?: string;
  recomendacion?: string;
  envases?: { intro?: string; items: Envase[] };
  costos?: CostosSimple | CostosTabla;
  whatsapp: string;
}

export const lineas: Linea[] = [
  // ───────────────────────── 01 · DIFUSORES (págs. 2–5)
  {
    id: 'difusores',
    numero: '01',
    nombre: 'Difusores',
    nombreCartilla: 'Esencias Diffuser',
    categoria: 'Hogar',
    paginas: [2, 5],
    portada: {
      titulo: 'Diffuser',
      descripcion: [
        'Nuestra colección combina fragancias inspiradas en tendencias olfativas atractivas para el consumidor, ideales para quienes buscan ampliar su portafolio con productos de ambientación elegantes, versátiles y de alta rotación.',
        'Aromas pensados para perfumar el hogar, la oficina o el negocio.',
      ],
    },
    cifras: [
      { valor: '5', pie: 'fragancias' },
      { valor: '25', prefijo: '+', pie: 'días de aroma' },
      { valor: '5.650', prefijo: '$', pie: 'costo por unidad' },
    ],
    coleccion: {
      texto: [
        'La línea Diffuser está diseñada para quienes buscan perfumar espacios con estilo, calidez y personalidad.',
        'Cada referencia transmite una experiencia distinta: desde aromas verdes y frescos, hasta composiciones dulces, cálidas, frutales o sensuales, permitiendo ofrecer al cliente final una selección variada para diferentes ambientes y momentos.',
      ],
      lista: {
        titulo: 'Ideal para',
        items: [
          'Hogar',
          'Oficinas',
          'Habitaciones',
          'Salas y recibidores',
          'Spa y centros de bienestar',
          'Regalos y detalles decorativos',
        ],
      },
    },
    referencias: [
      {
        nombre: 'Bambú',
        descripcion:
          'Fragancia inspirada en la frescura de la naturaleza y la sensación de armonía en espacios limpios, luminosos y relajantes.',
        notas: ['Verde', 'Fresco', 'Aromático', 'Floral', 'Almizclado'],
      },
      {
        nombre: 'Manzanela',
        descripcion:
          'Combina el encanto frutal de la manzana con el carácter envolvente de la canela, dando como resultado un aroma acogedor, cálido y reconfortante.',
        notas: ['Dulce', 'Frutal', 'Aromático', 'Fresco especiado', 'Amaderado'],
      },
      {
        nombre: 'Sexy Christmas',
        descripcion:
          'Fragancia intensa y envolvente, pensada para crear una atmósfera cálida, sofisticada y seductora.',
        notas: ['Dulce', 'Frutal', 'Avainillado', 'Cálido especiado', 'Atalcado'],
      },
      {
        nombre: 'Spelove',
        descripcion:
          'Fragancia con personalidad suave pero cautivadora. Combina notas florales y frutales con un fondo dulce y almizclado, creando una atmósfera delicada, femenina, moderna y envolvente.',
        notas: ['Floral', 'Frutal', 'Floral blanco', 'Almizclada', 'Dulce'],
      },
      {
        nombre: 'Ultraman',
        descripcion:
          'Una fragancia de gran presencia, con una personalidad moderna, vibrante y sofisticada.',
        notas: ['Aromática', 'Frutal', 'Dulce', 'Cítrico', 'Atalcado'],
      },
    ],
    pasos: {
      titulo: 'Modo de uso',
      items: [
        { texto: 'Llene el envase hasta la mitad con aceite puro.' },
        { texto: 'Inserte las varillas difusoras.' },
        {
          texto:
            'Gire las varillas cada 15 días para reactivar la difusión y mantener la intensidad del aroma.',
        },
        {
          texto:
            'Ubique el difusor en un lugar ventilado, evitando la exposición directa al sol o fuentes de calor extremo.',
        },
      ],
    },
    duracion:
      'Más de 25 días, dependiendo del ambiente, ventilación y frecuencia de rotación de las varillas.',
    envases: {
      items: [{ nombre: 'Envase Sticks', capacidad: '100 ml', detalle: ['Para difusores'] }],
    },
    costos: {
      tipo: 'simple',
      presentacion: 'Difusor · envase Sticks de 100 ml',
      items: [
        { insumo: 'Esencia Timaran para difusores', detalle: 'A partir de 10 kg', valor: '$2.400' },
        { insumo: 'Envase Sticks 100 ml para difusores', valor: '$3.250' },
      ],
      total: '$5.650',
    },
    whatsapp: 'Hola, quiero cotizar la línea Difusores (Diffuser) de Ecosistema Esencial.',
  },

  // ───────────────────────── 02 · HUMIDIFICADOR (págs. 6–12)
  {
    id: 'humidificador',
    numero: '02',
    nombre: 'Humidificador',
    nombreCartilla: 'Esencias Humidificador',
    categoria: 'Hogar',
    paginas: [6, 12],
    portada: {
      titulo: 'Humidificador',
      descripcion: [
        'Transforma cualquier espacio en una experiencia sensorial.',
        'Nuestras esencias para humidificador están inspiradas en algunas de las fragancias más reconocidas del mundo.',
        'Un humidificador ayuda a mantener un nivel adecuado de humedad, favoreciendo una sensación de mayor confort en espacios con aire acondicionado o baja humedad, creando entornos más agradables para el descanso, el trabajo y la atención al público.',
      ],
    },
    cifras: [
      { valor: '8', pie: 'fragancias' },
      { valor: '5', sufijo: '%', pie: 'de esencia en agua' },
    ],
    coleccion: {
      texto: [
        'Nuestras esencias están formuladas para mezclarse con agua dentro del humidificador, permitiendo que la fragancia se disperse de forma uniforme mediante una fina niebla aromática.',
        'Cada referencia perfuma el espacio con un aroma propio.',
      ],
      lista: {
        titulo: 'Beneficios',
        items: [
          'Aromatizan grandes espacios',
          'Ambiente agradable y relajante',
          'Fragancias duraderas',
          'Ideales para hogar y oficina',
          'Perfectas para negocios, spas, hoteles y consultorios',
        ],
      },
    },
    referencias: [
      {
        nombre: 'King Aura HD',
        inspiradoEn: 'Scandal for Him',
        descripcion:
          'Una fragancia intensa y seductora con un fondo gourmand. Llena el ambiente de calidez y sofisticación.',
        notas: ['Caramelo', 'Dulce', 'Aromático', 'Cítrico', 'Avainillado'],
      },
      {
        nombre: 'Urban Ranger HD',
        inspiradoEn: 'Santal 33',
        descripcion:
          'Una fragancia sofisticada, moderna y con mucha personalidad. Perfecta para ambientes exclusivos.',
        notas: ['Amaderado', 'Atalcado', 'Cuero', 'Especiado', 'Violeta'],
      },
      {
        nombre: 'Karalhy HD',
        inspiradoEn: 'Karpos',
        descripcion:
          'Una explosión de frutas exóticas y notas luminosas. Transmite energía, alegría y frescura.',
        notas: ['Afrutado', 'Tropical', 'Cítrico', 'Dulce', 'Fresco'],
      },
      {
        nombre: 'Sapporo HD',
        inspiradoEn: "L'Eau d'Issey",
        descripcion:
          'Una composición limpia y natural inspirada en la frescura del agua y la naturaleza. Genera una sensación de limpieza y bienestar.',
        notas: ['Cítrico', 'Aromático', 'Fresco', 'Amaderado', 'Verde'],
      },
      {
        nombre: 'New Extravagance HD',
        inspiradoEn: 'Il Kakuno',
        descripcion:
          'Una fragancia intensa, cálida y de gran presencia. Ideal para quienes buscan aromas profundos y sofisticados.',
        notas: ['Ámbar', 'Amaderado', 'Dulce', 'Afrutado', 'Oud'],
      },
      {
        nombre: 'Rome Legend HD',
        inspiradoEn: 'Uomo Born in Roma',
        descripcion:
          'Una fragancia elegante y contemporánea inspirada en la frescura urbana. Genera una sensación de amplitud y aire limpio.',
        notas: ['Amaderado', 'Mineral', 'Ozónico', 'Herbal', 'Acuático'],
      },
      {
        nombre: 'Vibrant Evening HD',
        inspiradoEn: '9PM Rebel',
        descripcion:
          'Una mezcla vibrante con carácter juvenil y moderno. Perfecta para espacios dinámicos y llenos de energía.',
        notas: ['Afrutado', 'Dulce', 'Amaderado', 'Tropical', 'Fresco'],
      },
      {
        nombre: 'Pink Dune HD',
        inspiradoEn: 'Yara',
        descripcion:
          'Una fragancia cálida, femenina y envolvente. Ideal para crear espacios acogedores, elegantes y relajantes.',
        notas: ['Dulce', 'Avainillado', 'Floral', 'Atalcado', 'Almizclado'],
      },
    ],
    formulas: [
      {
        titulo: 'Modo de uso',
        componentes: [
          { porcentaje: '5', insumo: 'Esencia' },
          { porcentaje: '95', insumo: 'Agua a temperatura ambiente' },
        ],
      },
    ],
    pasos: {
      titulo: 'Modo de uso',
      items: [
        { texto: 'Mezclar directamente dentro del depósito del humidificador.' },
        { texto: 'Posteriormente encender el equipo y disfrutar la experiencia aromática.' },
      ],
    },
    recomendacion:
      'No exceder la concentración recomendada para obtener un aroma equilibrado y prolongar la vida útil del humidificador.',
    whatsapp: 'Hola, quiero cotizar la línea Humidificador de Ecosistema Esencial.',
  },

  // ───────────────────────── 03 · TEXTIL (págs. 13–17)
  {
    id: 'textil',
    numero: '03',
    nombre: 'Textil',
    nombreCartilla: 'Esencias Textiles',
    categoria: 'Hogar',
    paginas: [13, 17],
    portada: {
      titulo: 'Textiles',
      descripcion: [
        'Un perfume textil es una solución aromática diseñada para perfumar prendas y superficies de tela sin dejar residuos, proporcionando una agradable sensación de frescura y limpieza.',
        'Es ideal para mantener un aroma agradable en prendas y espacios durante el día.',
        'Nuestra colección de esencias para textiles ha sido desarrollada para brindar una aromatización elegante, duradera y uniforme sobre todo tipo de telas. Su formulación permite una excelente fijación y una producción sencilla, convirtiéndola en una opción ideal tanto para emprendimientos como para marcas establecidas.',
      ],
    },
    cifras: [
      { valor: '4', pie: 'fragancias' },
      { valor: '5', sufijo: '%', pie: 'de fragancia' },
      { valor: '6.232', prefijo: '$', pie: 'costo por unidad de 250 ml' },
    ],
    coleccion: {
      texto: [
        'Una colección de fragancias cuidadosamente seleccionadas para aromatizar textiles con excelente fijación, ofreciendo aromas que transforman cada prenda y espacio en una experiencia de frescura, limpieza y sofisticación.',
      ],
    },
    // REVISAR con el cliente: en la cartilla (págs. 15–16) las notas de estas
    // cuatro referencias repiten las de New Extravagance y Rome Legend (pág. 10),
    // y Perdura Manzana repite la bajada de Grennish Soft. Se copian tal cual.
    referencias: [
      {
        nombre: 'Agua de Linos',
        bajada: 'Frescura clásica y sensación de ropa recién lavada.',
        descripcion:
          'Inspirada en la limpieza y suavidad de los textiles recién cuidados, es una fragancia ligera y elegante que transmite confort y bienestar.',
        notas: ['Ámbar', 'Amaderado', 'Dulce', 'Afrutado', 'Oud'],
      },
      {
        nombre: 'Grennish Soft',
        bajada: 'Natural, verde y revitalizante.',
        descripcion:
          'Una composición fresca con notas herbales y cítricas que aporta una sensación de naturaleza, pureza y equilibrio.',
        notas: ['Amaderado', 'Mineral', 'Ozónico', 'Herbal', 'Acuático'],
      },
      {
        nombre: 'Té Verde',
        bajada: 'Elegancia fresca con un toque herbal.',
        descripcion:
          'Una fragancia limpia y sofisticada que combina notas verdes y cítricas para crear ambientes relajantes y llenos de frescura.',
        notas: ['Ámbar', 'Amaderado', 'Dulce', 'Afrutado', 'Oud'],
      },
      {
        nombre: 'Perdura Manzana',
        bajada: 'Natural, verde y revitalizante.',
        descripcion:
          'Una esencia vibrante que mezcla la dulzura natural de la manzana con una agradable sensación de limpieza, perfecta para quienes buscan un aroma fresco y acogedor.',
        notas: ['Amaderado', 'Mineral', 'Ozónico', 'Herbal', 'Acuático'],
      },
    ],
    formulas: [
      {
        titulo: 'Preparación',
        presentacion: '250 ml',
        descripcion:
          'La preparación del perfume textil es sencilla, clara y apta para emprendedores; no requiere procesos complejos ni maquinaria especializada. Esta formulación garantiza una correcta disolución de la fragancia, una excelente fijación sobre los textiles y una aplicación segura y uniforme.',
        componentes: [
          { porcentaje: '50', insumo: 'Alcohol' },
          { porcentaje: '43', insumo: 'Agua destilada' },
          { porcentaje: '5', insumo: 'Fragancia' },
          { porcentaje: '2', insumo: 'PEG 40' },
        ],
      },
    ],
    envases: {
      items: [{ nombre: 'Envase + válvula', capacidad: '250 ml', detalle: ['Perfume textil'] }],
    },
    costos: {
      tipo: 'simple',
      presentacion: 'Perfume textil · presentación de 250 ml',
      items: [
        { insumo: 'Fragancia', valor: '$2.300' },
        { insumo: 'Alcohol', valor: '$812' },
        { insumo: 'PEG 40', valor: '$1.120' },
        { insumo: 'Envase + válvula', valor: '$2.000' },
      ],
      total: '$6.232',
    },
    whatsapp: 'Hola, quiero cotizar la línea Textil de Ecosistema Esencial.',
  },

  // ───────────────────────── 04 · MASCOTAS (págs. 18–21)
  {
    id: 'mascotas',
    numero: '04',
    nombre: 'Mascotas',
    nombreCartilla: 'Esencias Pets',
    categoria: 'Mascotas',
    paginas: [18, 21],
    portada: {
      titulo: 'Pets',
      descripcion: [
        'Nuestra línea de esencias para mascotas ha sido creada para elaborar perfumes con aromas agradables, modernos y de excelente aceptación comercial.',
        'Las fragancias están diseñadas para aportar una agradable sensación de limpieza y frescura, respetando el bienestar del animal y permitiendo desarrollar productos diferenciados para el mercado pet.',
      ],
    },
    cifras: [
      { valor: '5', pie: 'fragancias' },
      { valor: '2.8', sufijo: '%', pie: 'de fragancia' },
      { valor: '8.181', prefijo: '$', pie: 'costo por unidad de 250 ml' },
    ],
    coleccion: {
      texto: [
        'Los perfumes para mascotas se han convertido en un complemento ideal dentro de las rutinas de higiene, ofreciendo aroma fresco y duradero, sensación de limpieza, mayor valor agregado para peluquerías y pet shops, y alta recompra por parte del consumidor.',
        'Nuestra colección reúne cinco fragancias exclusivas inspiradas en diferentes familias olfativas, permitiendo ofrecer opciones para distintos gustos y tipos de mascotas.',
        'Cada esencia combina excelente difusión, buena permanencia y perfiles aromáticos modernos que aportan frescura, limpieza y personalidad, facilitando la creación de una línea completa de perfumes para el mercado pet.',
      ],
      lista: {
        titulo: 'Beneficios',
        items: [
          'Excelente fijación',
          'Alta difusión aromática',
          'Aromas agradables para mascotas y propietarios',
          'Fácil incorporación en formulaciones',
          'Ideal para emprendimientos y producción comercial',
          'Compatible con diferentes presentaciones de perfumes',
        ],
      },
    },
    referencias: [
      {
        nombre: 'Pantuve',
        descripcion:
          'Fragancia elegante con un equilibrio entre notas frescas, frutales y almizcladas.',
        notas: ['Frutal', 'Fresco', 'Floral', 'Almizcle'],
      },
      {
        nombre: 'Casper',
        descripcion:
          'Fragancia cálida con acordes gourmand que brindan personalidad y diferenciación.',
        notas: ['Frutal', 'Fresco', 'Gourmand', 'Dulce'],
      },
      {
        nombre: 'Dreamy Pik',
        descripcion: 'Una propuesta dulce y divertida con un fondo floral de excelente aceptación.',
        notas: ['Frutal', 'Dulce', 'Floral', 'Almizcle'],
      },
      {
        nombre: 'Flor de Algodón',
        descripcion:
          'Una fragancia limpia, delicada y reconfortante que transmite la sensación de recién bañado.',
        notas: ['Floral', 'Almizclado', 'Dulce', 'Fresco'],
      },
      {
        nombre: 'Brookie',
        descripcion: 'Una esencia vibrante y refrescante con notas tropicales y frutales.',
        notas: ['Fresca', 'Frutal', 'Tropical', 'Almizcle'],
      },
    ],
    formulas: [
      {
        titulo: 'Preparación',
        presentacion: '250 ml',
        descripcion:
          'Fórmula desarrollada para el cuidado de perros y gatos. Su composición de rápida evaporación ayuda a minimizar el riesgo de irritación cutánea, no altera el pH natural de la piel y proporciona una fragancia suave y agradable que no resulta invasiva para el animal.',
        componentes: [
          { porcentaje: '74.9', insumo: 'Agua destilada' },
          { porcentaje: '8.4', insumo: 'PEG 40' },
          { porcentaje: '8.2', insumo: 'Alcohol' },
          { porcentaje: '5', insumo: 'Fijador (DPG)' },
          { porcentaje: '2.8', insumo: 'Fragancia' },
        ],
      },
    ],
    recomendacion:
      'Esta formulación está diseñada para aplicaciones sobre el pelaje. Evitar el contacto con ojos, nariz, boca y zonas irritadas. No sustituye productos de higiene veterinaria.',
    envases: {
      items: [{ nombre: 'Envase + válvula', capacidad: '250 ml', detalle: ['Perfume pet'] }],
    },
    costos: {
      tipo: 'simple',
      presentacion: 'Perfume pet · presentación de 250 ml',
      items: [
        { insumo: 'Fragancia', valor: '$1.354' },
        { insumo: 'Alcohol', valor: '$131' },
        { insumo: 'PEG 40', valor: '$4.120' },
        { insumo: 'Fijador', valor: '$576' },
        { insumo: 'Envase + válvula', valor: '$2.000' },
      ],
      total: '$8.181',
    },
    whatsapp: 'Hola, quiero cotizar la línea Mascotas (Pets) de Ecosistema Esencial.',
  },

  // ───────────────────────── 05 · SPLASH (págs. 22–27)
  {
    id: 'splash',
    numero: '05',
    nombre: 'Splash corporal',
    nombreCartilla: 'Esencias Splash',
    categoria: 'Corporal',
    paginas: [22, 27],
    portada: {
      titulo: 'Splash',
      descripcion: [
        'El splash corporal es una bruma aromática ligera que perfuma la piel con frescura y suavidad. Su formulación sencilla y sus tres gamas lo convierten en un producto de alta rotación, ideal para emprendimientos y marcas en crecimiento.',
      ],
    },
    cifras: [
      { valor: '3', pie: 'gamas de concentración' },
      { valor: '12', sufijo: '%', pie: 'de esencia en gama alta' },
      { valor: '3.776', prefijo: '$', pie: 'costo mínimo por unidad' },
    ],
    coleccion: {
      texto: [
        'La línea Splash está pensada para quienes buscan ofrecer fragancias corporales frescas, ligeras y de uso diario, con una excelente relación entre aroma, costo y precio de venta.',
        'Su fórmula se adapta a tres gamas de concentración (alta, media y baja), lo que permite ajustar la intensidad del aroma y el valor del producto según el público objetivo.',
      ],
      lista: {
        titulo: 'Beneficios',
        items: [
          'Aroma fresco y ligero',
          'Sensación refrescante en la piel',
          'Fácil de reaplicar durante el día',
          'Tres gamas, tres precios de venta',
          'Producción sencilla y rentable',
          'Alta rotación y recompra',
        ],
      },
    },
    gamas: [
      {
        nombre: 'Gama alta',
        porcentaje: '12',
        descripcion:
          'Mayor intensidad y permanencia. Ideal para presentaciones premium como el envase Ibiza.',
        atributos: ['Intensa', 'Duradera', 'Premium'],
      },
      {
        nombre: 'Gama media',
        porcentaje: '7',
        descripcion:
          'Equilibrio entre aroma y costo. La opción más versátil para venta al detal y por catálogo.',
        atributos: ['Equilibrada', 'Versátil', 'Rotación'],
      },
      {
        nombre: 'Gama baja',
        porcentaje: '3',
        descripcion:
          'Aroma suave y refrescante a un precio muy competitivo, pensada para alto volumen.',
        atributos: ['Suave', 'Refrescante', 'Económica'],
      },
    ],
    formulas: [
      {
        titulo: 'Gama alta',
        presentacion: '250 ml',
        componentes: [
          { porcentaje: '12', insumo: 'Esencia', cantidad: '25,5 g' },
          { porcentaje: '71', insumo: 'Alcohol', cantidad: '151 g' },
          { porcentaje: '16', insumo: 'Agua destilada', cantidad: '34 g' },
          { porcentaje: '1', insumo: 'Fijador', cantidad: '2,5 g' },
        ],
      },
      {
        titulo: 'Gama media',
        presentacion: '250 ml',
        componentes: [
          { porcentaje: '7', insumo: 'Esencia', cantidad: '15,3 g' },
          { porcentaje: '71', insumo: 'Alcohol', cantidad: '151 g' },
          { porcentaje: '21', insumo: 'Agua destilada', cantidad: '45 g' },
          { porcentaje: '1', insumo: 'Fijador', cantidad: '2,5 g' },
        ],
      },
      {
        titulo: 'Gama baja',
        presentacion: '250 ml',
        componentes: [
          { porcentaje: '3', insumo: 'Esencia', cantidad: '6,8 g' },
          { porcentaje: '71', insumo: 'Alcohol', cantidad: '151 g' },
          { porcentaje: '25', insumo: 'Agua destilada', cantidad: '53,5 g' },
          { porcentaje: '1', insumo: 'Fijador', cantidad: '2,5 g' },
        ],
      },
    ],
    pasos: {
      titulo: 'Paso a paso',
      items: [
        { texto: 'Mezcle la esencia con el alcohol y agite hasta integrar.' },
        { texto: 'Agregue el fijador y vuelva a agitar.' },
        { texto: 'Incorpore el agua destilada poco a poco.' },
        { texto: 'Deje reposar 24 a 48 horas y envase.' },
      ],
    },
    recomendacion:
      'Aplicar sobre la piel limpia y seca a unos 15 cm de distancia. Evitar el contacto con ojos y mucosas. Conservar en un lugar fresco, lejos del sol y de fuentes de calor.',
    envases: {
      intro:
        'La línea Splash se adapta a dos presentaciones de 250 ml: una opción económica de alta rotación y una opción premium con mayor valor percibido.',
      items: [
        {
          nombre: 'Pink Rosca + válvula',
          capacidad: '250 ml',
          detalle: ['Transparente o de color', 'Boca 24-410'],
        },
        { nombre: 'Ibiza premium', capacidad: '250 ml', detalle: ['Válvula de rosca incluida'] },
      ],
    },
    costos: {
      tipo: 'tabla',
      presentacion: 'Splash corporal · presentación de 250 ml',
      columnas: ['Alta', 'Media', 'Baja'],
      grupos: [
        {
          titulo: 'Costo del líquido por unidad',
          filas: [
            { insumo: 'Esencia', detalle: '$200/g', valores: ['$5.100', '$3.060', '$1.360'] },
            { insumo: 'Alcohol 96%', detalle: '$6.500/L', valores: ['$1.212', '$1.212', '$1.212'] },
            { insumo: 'Agua destilada', valores: ['$34', '$45', '$54'] },
            { insumo: 'Fijador', detalle: '$40/g', valores: ['$100', '$100', '$100'] },
            { insumo: 'Subtotal líquido', valores: ['$6.446', '$4.417', '$2.726'] },
          ],
        },
        {
          titulo: 'Envase',
          filas: [
            {
              insumo: 'Pink Rosca transparente + válvula 24-410',
              detalle: '$700 + $350',
              valores: ['$1.050'],
            },
            {
              insumo: 'Pink Rosca de color + válvula 24-410',
              detalle: '$1.000 + $350',
              valores: ['$1.350'],
            },
            { insumo: 'Ibiza premium', detalle: 'Válvula de rosca incluida', valores: ['$3.500'] },
          ],
        },
      ],
      totales: {
        titulo: 'Costo final aproximado por unidad',
        filas: [
          { insumo: 'Pink Rosca', valores: ['$7.496', '$5.467', '$3.776'] },
          { insumo: 'Pink Rosca color', valores: ['$7.796', '$5.767', '$4.076'] },
          { insumo: 'Ibiza premium', valores: ['$9.946', '$7.917', '$6.226'] },
        ],
      },
      nota: 'Precios de referencia con IVA incluido. Comprando por volumen (válvula por caja, Ibiza desde 10 cajas, alcohol por tambor de 200 L) el costo final puede bajar entre $400 y $550 por unidad.',
    },
    whatsapp: 'Hola, quiero cotizar la línea Splash corporal de Ecosistema Esencial.',
  },

  // ───────────────────────── 06 · CREMA CORPORAL (págs. 28–32)
  {
    id: 'crema',
    numero: '06',
    nombre: 'Crema corporal',
    nombreCartilla: 'Body Butter',
    categoria: 'Corporal',
    paginas: [28, 32],
    portada: {
      titulo: 'Crema corporal',
      descripcion: [
        'Una mantequilla corporal de textura rica y cremosa que hidrata, suaviza y deja la piel perfumada con las fragancias Timaran. Fácil de producir y con gran aceptación: una forma rentable de llevar tu marca al cuidado de la piel.',
      ],
    },
    cifras: [
      { valor: '3', pie: 'ingredientes' },
      { valor: '0,5', sufijo: '%', pie: 'de fragancia' },
      { valor: '4.380', prefijo: '$', pie: 'costo mínimo por unidad' },
    ],
    coleccion: {
      texto: [
        'La línea de Crema Corporal está pensada para marcas que quieren ampliar su portafolio con un producto de cuidado personal que conserve la identidad olfativa de sus fragancias.',
        'Su textura de mantequilla aporta hidratación y suavidad, con una fórmula sencilla de producir y apta para envases de 200 y 240 ml.',
      ],
      lista: {
        titulo: 'Beneficios',
        items: [
          'Hidratación y suavidad',
          'Textura cremosa y rica',
          'Piel perfumada por más tiempo',
          'Complemento ideal del splash',
          'Fórmula estándar y sencilla',
          'Alto valor percibido',
        ],
      },
    },
    formulas: [
      {
        titulo: 'Fórmula',
        descripcion:
          'Crema corporal a partir de la Base para crema Timaran (Problend CC 12). Solo tres ingredientes, porcentajes en peso. Trabaje a temperatura ambiente, sin calentar la base. Fórmula orientativa: realice pruebas de estabilidad y compatibilidad de la fragancia antes de comercializar.',
        componentes: [
          {
            porcentaje: '99,4',
            insumo: 'Base para crema',
            cantidad: 'Problend CC 12 · emulsión blanca lista para usar',
          },
          {
            porcentaje: '0,5',
            insumo: 'Fragancia Timaran',
            cantidad: 'La referencia que identifica tu marca',
          },
          {
            porcentaje: '0,1',
            insumo: 'Preservante para crema',
            cantidad: 'Protege el producto durante su vida útil',
          },
        ],
      },
    ],
    pasos: {
      titulo: 'Paso a paso',
      items: [
        { texto: 'Pese la base para crema en un recipiente limpio y seco.' },
        { texto: 'Agregue la fragancia y mezcle suavemente hasta integrar, sin incorporar aire.' },
        { texto: 'Añada el preservante y mezcle de nuevo hasta que quede homogénea.' },
        { texto: 'Envase, tape y deje reposar 24 horas antes de la venta.' },
      ],
    },
    envases: {
      intro:
        'Dos envases PET para la línea: el tarro Mantequilla de 240 ml, con tapa interior protectora, y el tarro Mimosa de 200 ml, con tapa metálica de estilo premium.',
      items: [
        {
          nombre: 'Mantequilla',
          capacidad: '240 ml',
          detalle: ['Tapa interior protectora', '5 colores · desde $4.500 c/u'],
        },
        {
          nombre: 'Mimosa',
          capacidad: '200 ml',
          detalle: ['Tapa metálica · Ref. 2925', 'Caja por 350 und · $2.550 c/u'],
        },
      ],
    },
    costos: {
      tipo: 'tabla',
      presentacion: 'Crema corporal · llenado: 240 g en Mantequilla y 200 g en Mimosa',
      columnas: ['Mantequilla', 'Mimosa'],
      grupos: [
        {
          titulo: 'Cantidades',
          filas: [
            { insumo: 'Base', valores: ['238,6 g', '198,8 g'] },
            { insumo: 'Fragancia', valores: ['1,2 g', '1 g'] },
            { insumo: 'Preservante', valores: ['0,24 g', '0,2 g'] },
          ],
        },
        {
          titulo: 'Costo por unidad',
          filas: [
            { insumo: 'Fragancia 0,5%', detalle: '$200/g', valores: ['$240', '$200'] },
            { insumo: 'Preservante 0,1%', detalle: '$200/g', valores: ['$48', '$40'] },
            { insumo: 'Envase', detalle: '1–4 cajas / caja', valores: ['$4.750', '$2.550'] },
            {
              insumo: 'Base para crema 99,4%',
              detalle: '$10.000/kg · balde 3,8 kg',
              valores: ['$2.386', '$1.988'],
            },
          ],
        },
      ],
      totales: {
        titulo: 'Costo final aproximado',
        filas: [
          { insumo: 'Total por unidad', valores: ['$7.424', '$4.778'] },
          { insumo: 'Total con base en balde de 19 kg ($8.000/kg)', valores: ['$6.946', '$4.380'] },
        ],
      },
      nota: 'Precios de referencia con IVA incluido. Base para crema Timaran Problend CC 12: $38.000 el balde de 3,8 kg y $152.000 el de 19 kg. Preservante para crema: frasco de 120 g a $24.000. Envase Mantequilla: $4.650 de 5 a 9 cajas y $4.500 desde 10 cajas. Por cada kilo de crema: 994 g de base, 5 g de fragancia y 1 g de preservante.',
    },
    whatsapp: 'Hola, quiero cotizar la línea Crema corporal (Body Butter) de Ecosistema Esencial.',
  },
];

export const totalLineas = lineas.length;
