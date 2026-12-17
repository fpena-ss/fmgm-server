/**
 * Etiquetas y ayudas en español de los campos del admin (Content Manager).
 * Se aplican al arrancar (ver `applyFieldLabels` en index.ts) y solo a los campos que todavía tienen
 * la etiqueta por defecto (el nombre técnico): lo que edite el equipo a mano no se pisa.
 */
export type FieldLabel = { label: string; description?: string };
export type LabelMap = Record<string, Record<string, FieldLabel>>;

const ANCLA: FieldLabel = {
  label: 'Identificador del enlace (ancla)',
  description:
    'Opcional. Texto corto, en minúsculas, sin espacios ni tildes (ej: lo-que-hacemos). Sirve para llevar a este bloque desde el menú con una opción de tipo "anchor". No debe repetirse en la página.',
};

const ESTILO: FieldLabel = {
  label: 'Estilo del bloque',
  description: 'Opcional. Fondo, color del texto y espacios arriba y abajo de este bloque.',
};

const URL_ENLACE: FieldLabel = {
  label: 'Dirección del enlace (URL)',
  description: 'Página del sitio (ej: /tienda o /p/donaciones) o dirección externa completa (ej: https://...).',
};

/** Componentes (uid = categoría.nombre). */
const SEO_CAMPO = {
  label: 'SEO y compartir en redes',
  description: 'Título, descripción e imagen que ven Google y WhatsApp, Facebook, LinkedIn o X al compartir esta página. Si lo dejas vacío se usan los datos de la propia página.',
};

export const COMPONENT_LABELS: LabelMap = {
  'shared.seo': {
    metaTitulo: {
      label: 'Título para Google y redes',
      description: 'Hasta 70 caracteres. Debe describir la página y llevar la palabra clave principal. Se le añade «| Fundación MGM» automáticamente.',
    },
    metaDescripcion: {
      label: 'Descripción para Google y redes',
      description: 'Hasta 170 caracteres. Una o dos frases que inviten a entrar (es el texto que aparece bajo el título en Google).',
    },
    imagenCompartir: {
      label: 'Imagen al compartir',
      description: 'Se ve al compartir el enlace en WhatsApp, Facebook, LinkedIn o X. Ideal 1200 × 630 px. Si no pones una, se usa la de la página de inicio.',
    },
    noIndexar: {
      label: 'No mostrar en buscadores',
      description: 'Actívalo solo si esta página no debe aparecer en Google (por ejemplo páginas de prueba).',
    },
  },
  'about.indexed-section': {
    titulo: { label: 'Título de la sección', description: 'Se muestra como encabezado y como opción del índice.' },
    anchorId: {
      label: 'Identificador del enlace (ancla)',
      description:
        'Obligatorio. Texto corto, en minúsculas, sin espacios ni tildes (ej: quienes-somos). Lo usa el índice para llevar a esta sección. No debe repetirse en la página.',
    },
    cuerpo: { label: 'Texto' },
    imagenes: { label: 'Imágenes', description: 'Se muestran bajo el texto, en columnas.' },
    videosEmbedded: { label: 'Videos', description: 'Agrega uno por cada video que quieras mostrar incrustado.' },
  },
  'about.video-embed': {
    titulo: { label: 'Título del video', description: 'Opcional.' },
    embedUrl: {
      label: 'Enlace del video',
      description: 'Pega la dirección del video tal como aparece en YouTube o Vimeo (ej: https://www.youtube.com/watch?v=...).',
    },
    plataforma: { label: 'Plataforma' },
  },
  'footer.footer': {
    legalInfo: { label: 'Información legal', description: 'Título y enlaces de la columna legal del pie de página.' },
    contactInfo: { label: 'Datos de contacto', description: 'Correo y teléfono que se muestran en el pie de página.' },
    copyright: { label: 'Texto de derechos de autor' },
    icon: { label: 'Logo del pie de página' },
    networks: { label: 'Redes sociales' },
    politicaDatos: {
      label: 'Documento: política de tratamiento de datos',
      description: 'Archivo (PDF) que se abre desde el enlace del pie de página.',
    },
    autorizacionDatos: {
      label: 'Documento: autorización de tratamiento de datos',
      description: 'Archivo (PDF) que se abre desde el enlace del pie de página.',
    },
    esalUrl: {
      label: 'Enlace de actualización ESAL',
      description: 'Dirección a la que lleva el enlace de actualización de la entidad sin ánimo de lucro. Déjalo vacío para ocultarlo.',
    },
    esalLabel: { label: 'Texto del enlace ESAL', description: 'Por defecto: "Actualización en ESAL".' },
    imagen: {
      label: 'Imagen del footer',
      description: 'Foto que se integra al footer. Se recomienda una imagen horizontal.',
    },
    imagenModo: {
      label: 'Cómo se muestra la imagen',
      description: 'fondo: la imagen queda detrás del contenido del footer. arriba: se muestra como una tira encima del footer.',
    },
    imagenOscurecer: {
      label: 'Oscurecer la imagen de fondo',
      description: 'Qué tanto se oscurece la foto para que el texto del footer se lea (solo con modo "fondo").',
    },
  },
  'footer.info-link': {
    text: { label: 'Texto del enlace' },
    url: URL_ENLACE,
  },
  'footer.legal-info': {
    title: { label: 'Título de la columna' },
    links: { label: 'Enlaces' },
  },
  'forms.contact-info': {
    email: { label: 'Correo electrónico' },
    phone: { label: 'Teléfono' },
    image: { label: 'Imagen' },
    title: { label: 'Título' },
  },
  'forms.links': {
    type: { label: 'Apariencia', description: 'Button: se ve como botón. Link: se ve como enlace de texto.' },
    text: { label: 'Texto' },
    url: URL_ENLACE,
  },
  'forms.user-info': {
    name: { label: 'Nombre' },
    phone: { label: 'Teléfono' },
    email: { label: 'Correo electrónico' },
    description: { label: 'Mensaje' },
  },
  'menu.dropdown-item': {
    title: { label: 'Texto de la opción' },
    url: {
      label: 'Dirección (URL)',
      description: 'Página del sitio (ej: lineas/iluminando-vidas) o dirección externa completa (ej: https://...).',
    },
    openInNewTab: { label: 'Abrir en una pestaña nueva' },
  },
  'menu.link': {
    title: { label: 'Texto del menú' },
    url: {
      label: 'Dirección (URL)',
      description:
        'Según el tipo de enlace: página del sitio (ej: /tienda), identificador de una sección del Inicio (ej: lo-que-hacemos) o dirección externa completa (ej: https://...). Vacío si es un submenú.',
    },
    icon: { label: 'Ícono', description: 'Opcional.' },
    type: { label: 'Apariencia', description: 'link: texto normal. button: opción destacada como botón.' },
    navType: {
      label: 'Tipo de enlace',
      description:
        'internal: página del sitio. anchor: sección dentro del Inicio. external: otro sitio web. dropdown: submenú desplegable.',
    },
    openInNewTab: { label: 'Abrir en una pestaña nueva' },
    subItems: { label: 'Opciones del submenú', description: 'Solo se usan cuando el tipo de enlace es dropdown.' },
  },
  'sections.banner': {
    imagen: { label: 'Imagen de fondo' },
    titulo: { label: 'Título' },
    texto: { label: 'Texto' },
    palabraDestacada: {
      label: 'Palabra destacada del título',
      description: 'Palabra o frase del título que se resalta con color. Debe estar escrita igual que en el título.',
    },
    colorDestacado: { label: 'Color de la palabra destacada' },
    tamanoTitulo: { label: 'Tamaño del título' },
    alineacion: { label: 'Alineación del texto' },
    posicionVertical: { label: 'Posición vertical del texto' },
    botonTexto: { label: 'Texto del botón', description: 'Déjalo vacío si no quieres botón.' },
    botonUrl: { ...URL_ENLACE, label: 'Enlace del botón' },
    botonEstilo: { label: 'Estilo del botón' },
    video: { label: 'Video de fondo', description: 'Opcional. Si lo agregas, se usa en lugar de la imagen.' },
    superponerMenu: {
      label: 'Colocar detrás del menú',
      description: 'Actívalo si el banner es lo primero de la página: la imagen sube y queda detrás del menú.',
    },
    altura: { label: 'Altura del banner', description: 'auto: según el contenido. baja, media o alta: altura fija.' },
    oscurecer: { label: 'Oscurecer la imagen', description: 'Qué tanto se oscurece la foto para que el texto se lea bien.' },
    estilo: ESTILO,
    anchorId: ANCLA,
  },
  'sections.cifra-item': {
    valor: { label: 'Valor', description: 'La cifra tal como quieres verla (ej: +5.000, 120, 14).' },
    etiqueta: { label: 'Descripción', description: 'Texto que explica la cifra.' },
    icono: { label: 'Ícono', description: 'Opcional.' },
  },
  'sections.cifras': {
    titulo: { label: 'Título' },
    franjaTitulo: { label: 'Mostrar el título en una franja de color' },
    colorFranja: { label: 'Color de la franja' },
    colorNumero: { label: 'Color de los números', description: 'Opcional. Por defecto, el color de acento del sitio.' },
    items: { label: 'Cifras' },
    columnas: { label: 'Número de columnas', description: 'dos, tres o cuatro cifras por fila.' },
    estilo: ESTILO,
    anchorId: ANCLA,
  },
  'sections.contenido-indexado': {
    titulo: { label: 'Título del bloque', description: 'Opcional. Se muestra encima de las secciones.' },
    tituloIndice: { label: 'Título del índice', description: 'Por defecto: "Contenido".' },
    posicionIndice: {
      label: 'Posición del índice',
      description: 'izquierda o derecha: columna lateral. arriba: botones sobre el contenido. oculto: sin índice.',
    },
    columnasImagenes: { label: 'Imágenes por fila', description: 'una, dos o tres columnas.' },
    separarSecciones: { label: 'Línea divisoria entre secciones' },
    secciones: { label: 'Secciones', description: 'Cada sección aparece en el índice y se puede enlazar con su identificador.' },
    estilo: ESTILO,
    anchorId: ANCLA,
  },
  'sections.documento': {
    nombre: { label: 'Nombre del documento' },
    archivo: { label: 'Archivo', description: 'PDF u otro documento descargable.' },
  },
  'sections.estilo': {
    fondo: {
      label: 'Fondo',
      description: 'ninguno, blanco, color (liso o degradado), curva (borde redondeado) o tarjeta (caja con sombra).',
    },
    colorFondo: { label: 'Color de fondo', description: 'Solo con fondo "color".' },
    colorFondoFin: { label: 'Color de fondo final', description: 'Opcional. Si lo pones, el fondo es un degradado entre los dos colores.' },
    colorTexto: { label: 'Color del texto', description: 'Opcional.' },
    alineacionTexto: { label: 'Alineación del texto' },
    tamanoTexto: { label: 'Tamaño del texto' },
    espaciadoSuperior: { label: 'Espacio superior' },
    espaciadoInferior: { label: 'Espacio inferior' },
  },
  'sections.formulario-embebido': {
    titulo: { label: 'Título' },
    url: {
      label: 'Enlace del formulario',
      description: 'Dirección que entrega el servicio del formulario (Google Forms, Typeform, etc.) para incrustarlo.',
    },
    altura: { label: 'Altura (en píxeles)', description: 'Opcional. Aumenta el valor si el formulario se ve cortado.' },
    anchorId: ANCLA,
    estilo: ESTILO,
  },
  'sections.galeria-documentos': {
    titulo: { label: 'Título' },
    documentos: { label: 'Documentos' },
    anchorId: ANCLA,
    estilo: ESTILO,
  },
  'sections.lista-productos': {
    titulo: { label: 'Título' },
    vista: { label: 'Cómo se muestran', description: 'grid: cuadrícula. compacto: tarjetas pequeñas. lista: una por renglón.' },
    anchorId: ANCLA,
    estilo: ESTILO,
  },
  'sections.mapa': {
    titulo: { label: 'Título' },
    urlEmbebida: {
      label: 'Enlace de Google Maps para incrustar',
      description: 'Opcional. Si lo pones, se usa en lugar de la latitud y la longitud.',
    },
    latitud: { label: 'Latitud' },
    longitud: { label: 'Longitud' },
    zoom: { label: 'Nivel de zoom', description: 'De 1 (muy lejos) a 20 (muy cerca).' },
    etiqueta: { label: 'Nombre del lugar' },
    altura: { label: 'Altura (en píxeles)' },
    anchorId: ANCLA,
    estilo: ESTILO,
  },
  'sections.media-slider': {
    media: { label: 'Imagen o video' },
    text: { label: 'Texto' },
    link: { label: 'Enlace', description: 'Opcional. Dirección a la que lleva la diapositiva.' },
    anchorId: ANCLA,
    estilo: ESTILO,
  },
  'sections.networks': {
    text: { label: 'Nombre visible', description: 'Opcional.' },
    icon: { label: 'Ícono propio', description: 'Opcional. Si no lo pones, se usa el ícono de la red elegida.' },
    url: { label: 'Enlace del perfil' },
    type: { label: 'Red social' },
  },
  'sections.section': {
    title: { label: 'Título' },
    text: { label: 'Texto' },
    images: { label: 'Imágenes' },
    imagesPosition: {
      label: 'Posición de las imágenes',
      description: 'Respecto al texto. Left: izquierda. Right: derecha. Up: arriba. Down: abajo.',
    },
    anchoImagen: {
      label: 'Ancho de la imagen',
      description: 'normal o mediana: tamaño limitado. ancho: todo el ancho del contenido. pantalla: todo el ancho de la ventana.',
    },
    links: { label: 'Botón o enlace', description: 'Opcional.' },
    anchorId: ANCLA,
    estilo: ESTILO,
  },
  'sections.silder-section': {
    title: { label: 'Título del carrusel' },
    items: { label: 'Diapositivas' },
    anchorId: ANCLA,
    estilo: ESTILO,
  },
  'sections.text-slider-section': {
    title: { label: 'Título del carrusel' },
    items: { label: 'Textos' },
    anchorId: ANCLA,
    estilo: ESTILO,
  },
  'sections.text-slider': {
    title: { label: 'Título' },
    text: { label: 'Texto' },
  },
};

const BLOQUES = {
  label: 'Bloques de la página',
  description: 'Agrega, ordena o quita bloques (banner, secciones, cifras, mapa…). Se muestran en el orden de esta lista.',
};

/** Tipos de contenido (uid = api::nombre.nombre). */
export const CONTENT_TYPE_LABELS: LabelMap = {
  'api::about-us.about-us': {
    seo: SEO_CAMPO,
    titulo: { label: 'Título de la página' },
    secciones: { label: 'Secciones con índice', description: 'Contenido principal, con menú lateral de navegación.' },
    Body: { label: 'Bloques adicionales', description: 'Se muestran debajo de las secciones con índice.' },
  },
  'api::contact-us.contact-us': {
    seo: SEO_CAMPO,
    title: { label: 'Título de la página' },
    body: { label: 'Texto' },
    contactInfo: { label: 'Datos de contacto' },
    image: { label: 'Imagen' },
    Body: { label: 'Bloques adicionales' },
  },
  'api::footer.footer': {
    titulo: { label: 'Nombre interno', description: 'Solo sirve para identificar esta entrada en el admin.' },
    info: { label: 'Contenido del pie de página' },
  },
  'api::header-menu.header-menu': {
    logo: { label: 'Logo' },
    title: { label: 'Nombre junto al logo' },
    links: { label: 'Opciones del menú', description: 'Se muestran en este orden, de izquierda a derecha.' },
  },
  'api::inicio.inicio': {
    seo: SEO_CAMPO,
    titulo: { label: 'Nombre interno', description: 'Solo sirve para identificar esta entrada en el admin.' },
    Body: BLOQUES,
  },
  'api::linea.linea': {
    seo: SEO_CAMPO,
    nombre: { label: 'Nombre de la línea' },
    slug: { label: 'Dirección (slug)', description: 'Se genera a partir del nombre. Aparece en la dirección: /lineas/<slug>.' },
    descripcion: { label: 'Descripción' },
    imagen: { label: 'Imagen principal' },
    orden: { label: 'Orden', description: 'Número: las líneas con número menor aparecen primero.' },
    proyectos: { label: 'Proyectos', description: 'Se asignan desde cada proyecto, en el campo "Línea de proyectos".' },
    Body: { label: 'Bloques adicionales' },
  },
  'api::pagina.pagina': {
    seo: SEO_CAMPO,
    titulo: { label: 'Título de la página' },
    slug: { label: 'Dirección (slug)', description: 'Se genera a partir del título. Aparece en la dirección: /p/<slug>.' },
    Body: BLOQUES,
  },
  'api::producto.producto': {
    nombre: { label: 'Nombre del producto' },
    descripcion: { label: 'Descripción' },
    precio: { label: 'Precio' },
    imagenes: { label: 'Imágenes' },
    destacado: { label: 'Producto destacado', description: 'Los destacados se muestran primero, en su propia sección.' },
    slug: { label: 'Dirección (slug)', description: 'Se genera a partir del nombre.' },
    hayStock: { label: 'Hay stock', description: 'Si lo desmarcas, el producto aparece como "sin stock".' },
    disponible: { label: 'Disponible', description: 'Marca si el producto está disponible para la venta.' },
  },
  'api::proyecto.proyecto': {
    nombre: { label: 'Nombre del proyecto' },
    slug: { label: 'Dirección (slug)', description: 'Se genera a partir del nombre.' },
    descripcion: { label: 'Descripción' },
    imagenes: { label: 'Imágenes' },
    linea: { label: 'Línea de proyectos', description: 'La línea en la que se muestra este proyecto.' },
    orden: { label: 'Orden', description: 'Número: los proyectos con número menor aparecen primero.' },
  },
  'api::theme.theme': {
    titulo: { label: 'Nombre interno', description: 'Solo sirve para identificar esta entrada en el admin.' },
    fmgmBlueColor: { label: 'Color principal (azul)' },
    fmgmGreenColor: { label: 'Color secundario (verde)' },
    fmgmLimeColor: { label: 'Color de acento (lima)' },
    fmgmBackgroudColor: { label: 'Color de fondo' },
    fuenteTitulos: { label: 'Fuente de los títulos', description: 'Archivo de fuente (.woff2, .woff, .ttf u .otf).' },
    fuenteTextos: { label: 'Fuente de los textos', description: 'Archivo de fuente (.woff2, .woff, .ttf u .otf).' },
  },
  'api::tienda.tienda': {
    seo: SEO_CAMPO,
    titulo: { label: 'Título de la página' },
    descripcion: { label: 'Descripción' },
    whatsappNumero: {
      label: 'Número de WhatsApp',
      description: 'Con indicativo del país, sin signos ni espacios (ej: 573001234567).',
    },
    whatsappMensaje: { label: 'Mensaje inicial de WhatsApp', description: 'Texto que aparece escrito al abrir la conversación.' },
    vista: { label: 'Cómo se muestran los productos', description: 'grid: cuadrícula. compacto: tarjetas pequeñas. lista: una por renglón.' },
    Body: { label: 'Bloques adicionales' },
  },
};
