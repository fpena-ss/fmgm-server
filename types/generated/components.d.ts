import type { Schema, Struct } from '@strapi/strapi';

export interface AboutIndexedSection extends Struct.ComponentSchema {
  collectionName: 'components_about_indexed_sections';
  info: {
    displayName: 'Secci\u00F3n con \u00EDndice';
    icon: 'layer';
  };
  attributes: {
    anchorId: Schema.Attribute.String & Schema.Attribute.Required;
    cuerpo: Schema.Attribute.Blocks;
    imagenes: Schema.Attribute.Media<'images', true>;
    titulo: Schema.Attribute.String & Schema.Attribute.Required;
    videosEmbedded: Schema.Attribute.Component<'about.video-embed', true>;
  };
}

export interface AboutVideoEmbed extends Struct.ComponentSchema {
  collectionName: 'components_about_video_embeds';
  info: {
    displayName: 'Video (YouTube o Vimeo)';
    icon: 'play';
  };
  attributes: {
    embedUrl: Schema.Attribute.Text & Schema.Attribute.Required;
    plataforma: Schema.Attribute.Enumeration<['youtube', 'vimeo', 'otro']> &
      Schema.Attribute.DefaultTo<'youtube'>;
    titulo: Schema.Attribute.String;
  };
}

export interface FooterFooter extends Struct.ComponentSchema {
  collectionName: 'components_footer_footers';
  info: {
    displayName: 'Pie de p\u00E1gina';
    icon: 'layout';
  };
  attributes: {
    autorizacionDatos: Schema.Attribute.Media<'files'>;
    contactInfo: Schema.Attribute.Component<'forms.contact-info', false>;
    copyright: Schema.Attribute.String & Schema.Attribute.Required;
    esalLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Actualizaci\u00F3n en ESAL'>;
    esalUrl: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images' | 'files', true> &
      Schema.Attribute.Required;
    imagen: Schema.Attribute.Media<'images'>;
    imagenModo: Schema.Attribute.Enumeration<['fondo', 'arriba']> &
      Schema.Attribute.DefaultTo<'fondo'>;
    imagenOscurecer: Schema.Attribute.Enumeration<
      ['suave', 'medio', 'fuerte']
    > &
      Schema.Attribute.DefaultTo<'medio'>;
    legalInfo: Schema.Attribute.Component<'footer.legal-info', false>;
    networks: Schema.Attribute.Component<'sections.networks', true>;
    politicaDatos: Schema.Attribute.Media<'files'>;
  };
}

export interface FooterInfoLink extends Struct.ComponentSchema {
  collectionName: 'components_footer_info_links';
  info: {
    displayName: 'Enlace legal';
    icon: 'link';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FooterLegalInfo extends Struct.ComponentSchema {
  collectionName: 'components_footer_legal_infos';
  info: {
    displayName: 'Columna de informaci\u00F3n legal';
    icon: 'key';
  };
  attributes: {
    links: Schema.Attribute.Component<'footer.info-link', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FormsContactInfo extends Struct.ComponentSchema {
  collectionName: 'components_forms_contact_infos';
  info: {
    displayName: 'Datos de contacto';
    icon: 'phone';
  };
  attributes: {
    email: Schema.Attribute.Email & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images' | 'files'>;
    phone: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FormsLinks extends Struct.ComponentSchema {
  collectionName: 'components_forms_links';
  info: {
    displayName: 'Bot\u00F3n o enlace';
    icon: 'link';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<['Button', 'Link']> &
      Schema.Attribute.DefaultTo<'Link'>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FormsUserInfo extends Struct.ComponentSchema {
  collectionName: 'components_forms_user_infos';
  info: {
    displayName: 'Datos de la persona que escribe';
    icon: 'user';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    email: Schema.Attribute.Email & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    phone: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MenuDropdownItem extends Struct.ComponentSchema {
  collectionName: 'components_menu_dropdown_items';
  info: {
    displayName: 'Opci\u00F3n del submen\u00FA';
    icon: 'arrowRight';
  };
  attributes: {
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MenuLink extends Struct.ComponentSchema {
  collectionName: 'components_menu_links';
  info: {
    displayName: 'Opci\u00F3n del men\u00FA';
    icon: 'link';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files'>;
    navType: Schema.Attribute.Enumeration<
      ['internal', 'anchor', 'external', 'dropdown']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'internal'>;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    subItems: Schema.Attribute.Component<'menu.dropdown-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<['link', 'button']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'link'>;
    url: Schema.Attribute.String;
  };
}

export interface SectionsBanner extends Struct.ComponentSchema {
  collectionName: 'components_sections_banners';
  info: {
    description: 'Imagen (o video) a todo el ancho, con t\u00EDtulo, texto y bot\u00F3n encima. Sirve de portada tipo hero.';
    displayName: 'Banner con imagen o video';
    icon: 'picture';
  };
  attributes: {
    alineacion: Schema.Attribute.Enumeration<
      ['izquierda', 'centro', 'derecha']
    > &
      Schema.Attribute.DefaultTo<'centro'>;
    altura: Schema.Attribute.Enumeration<['auto', 'baja', 'media', 'alta']> &
      Schema.Attribute.DefaultTo<'auto'>;
    anchorId: Schema.Attribute.String;
    botonEstilo: Schema.Attribute.Enumeration<['primario', 'secundario']> &
      Schema.Attribute.DefaultTo<'primario'>;
    botonTexto: Schema.Attribute.String;
    botonUrl: Schema.Attribute.String;
    colorDestacado: Schema.Attribute.String &
      Schema.Attribute.CustomField<
        'plugin::color-picker.color',
        {
          format: 'hex';
        }
      >;
    estilo: Schema.Attribute.Component<'sections.estilo', false>;
    imagen: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    oscurecer: Schema.Attribute.Enumeration<
      ['ninguno', 'suave', 'medio', 'fuerte']
    > &
      Schema.Attribute.DefaultTo<'ninguno'>;
    palabraDestacada: Schema.Attribute.String;
    posicionVertical: Schema.Attribute.Enumeration<
      ['arriba', 'centro', 'abajo']
    > &
      Schema.Attribute.DefaultTo<'centro'>;
    superponerMenu: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    tamanoTitulo: Schema.Attribute.Enumeration<
      ['normal', 'grande', 'muy_grande']
    > &
      Schema.Attribute.DefaultTo<'normal'>;
    texto: Schema.Attribute.Blocks;
    titulo: Schema.Attribute.String;
    video: Schema.Attribute.Media<'videos'>;
  };
}

export interface SectionsBody extends Struct.ComponentSchema {
  collectionName: 'components_sections_bodies';
  info: {
    displayName: 'Cuerpo de p\u00E1gina (antiguo)';
  };
  attributes: {
    sections: Schema.Attribute.Component<'sections.section', true>;
    sliders: Schema.Attribute.Component<'sections.silder-section', true>;
  };
}

export interface SectionsCifraItem extends Struct.ComponentSchema {
  collectionName: 'components_sections_cifra_items';
  info: {
    displayName: 'Cifra';
    icon: 'chartBubble';
  };
  attributes: {
    etiqueta: Schema.Attribute.Text;
    icono: Schema.Attribute.Media<'images'>;
    valor: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsCifras extends Struct.ComponentSchema {
  collectionName: 'components_sections_cifras';
  info: {
    displayName: 'Cifras de impacto';
    icon: 'chartPie';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    colorFranja: Schema.Attribute.String &
      Schema.Attribute.CustomField<
        'plugin::color-picker.color',
        {
          format: 'hex';
        }
      >;
    colorNumero: Schema.Attribute.String &
      Schema.Attribute.CustomField<
        'plugin::color-picker.color',
        {
          format: 'hex';
        }
      >;
    columnas: Schema.Attribute.Enumeration<['dos', 'tres', 'cuatro']> &
      Schema.Attribute.DefaultTo<'tres'>;
    estilo: Schema.Attribute.Component<'sections.estilo', false>;
    franjaTitulo: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    items: Schema.Attribute.Component<'sections.cifra-item', true>;
    titulo: Schema.Attribute.String;
  };
}

export interface SectionsContenidoIndexado extends Struct.ComponentSchema {
  collectionName: 'components_sections_contenido_indexados';
  info: {
    description: 'Secciones largas con un \u00EDndice de navegaci\u00F3n (como en Qui\u00E9nes somos)';
    displayName: 'Contenido con \u00EDndice';
    icon: 'layer';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    columnasImagenes: Schema.Attribute.Enumeration<['una', 'dos', 'tres']> &
      Schema.Attribute.DefaultTo<'tres'>;
    estilo: Schema.Attribute.Component<'sections.estilo', false>;
    posicionIndice: Schema.Attribute.Enumeration<
      ['izquierda', 'derecha', 'arriba', 'oculto']
    > &
      Schema.Attribute.DefaultTo<'izquierda'>;
    secciones: Schema.Attribute.Component<'about.indexed-section', true>;
    separarSecciones: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    titulo: Schema.Attribute.String;
    tituloIndice: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Contenido'>;
  };
}

export interface SectionsDocumento extends Struct.ComponentSchema {
  collectionName: 'components_sections_documentos';
  info: {
    displayName: 'Documento';
    icon: 'file';
  };
  attributes: {
    archivo: Schema.Attribute.Media<'files'> & Schema.Attribute.Required;
    nombre: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsEstilo extends Struct.ComponentSchema {
  collectionName: 'components_sections_estilos';
  info: {
    description: 'Fondo, texto y espaciado del bloque';
    displayName: 'Estilo del bloque';
    icon: 'brush';
  };
  attributes: {
    alineacionTexto: Schema.Attribute.Enumeration<
      ['izquierda', 'centro', 'derecha']
    >;
    colorFondo: Schema.Attribute.String &
      Schema.Attribute.CustomField<
        'plugin::color-picker.color',
        {
          format: 'hex';
        }
      >;
    colorFondoFin: Schema.Attribute.String &
      Schema.Attribute.CustomField<
        'plugin::color-picker.color',
        {
          format: 'hex';
        }
      >;
    colorTexto: Schema.Attribute.String &
      Schema.Attribute.CustomField<
        'plugin::color-picker.color',
        {
          format: 'hex';
        }
      >;
    espaciadoInferior: Schema.Attribute.Enumeration<
      ['ninguno', 'pequeno', 'normal', 'grande']
    >;
    espaciadoSuperior: Schema.Attribute.Enumeration<
      ['ninguno', 'pequeno', 'normal', 'grande']
    >;
    fondo: Schema.Attribute.Enumeration<
      ['ninguno', 'blanco', 'color', 'curva', 'tarjeta']
    > &
      Schema.Attribute.DefaultTo<'ninguno'>;
    tamanoTexto: Schema.Attribute.Enumeration<
      ['pequeno', 'normal', 'grande', 'muy_grande']
    >;
  };
}

export interface SectionsFormularioEmbebido extends Struct.ComponentSchema {
  collectionName: 'components_sections_formularios_embebidos';
  info: {
    displayName: 'Formulario incrustado';
    icon: 'paperPlane';
  };
  attributes: {
    altura: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<600>;
    anchorId: Schema.Attribute.String;
    estilo: Schema.Attribute.Component<'sections.estilo', false>;
    titulo: Schema.Attribute.String;
    url: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SectionsGaleriaDocumentos extends Struct.ComponentSchema {
  collectionName: 'components_sections_galeria_documentos';
  info: {
    displayName: 'Galer\u00EDa de documentos';
    icon: 'folder';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    documentos: Schema.Attribute.Component<'sections.documento', true>;
    estilo: Schema.Attribute.Component<'sections.estilo', false>;
    titulo: Schema.Attribute.String;
  };
}

export interface SectionsListaProductos extends Struct.ComponentSchema {
  collectionName: 'components_sections_lista_productos';
  info: {
    displayName: 'Lista de productos';
    icon: 'shoppingCart';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    estilo: Schema.Attribute.Component<'sections.estilo', false>;
    titulo: Schema.Attribute.String;
    vista: Schema.Attribute.Enumeration<['grid', 'compacto', 'lista']> &
      Schema.Attribute.DefaultTo<'grid'>;
  };
}

export interface SectionsMapa extends Struct.ComponentSchema {
  collectionName: 'components_sections_mapas';
  info: {
    displayName: 'Mapa';
    icon: 'earth';
  };
  attributes: {
    altura: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<420>;
    anchorId: Schema.Attribute.String;
    estilo: Schema.Attribute.Component<'sections.estilo', false>;
    etiqueta: Schema.Attribute.String;
    latitud: Schema.Attribute.Decimal;
    longitud: Schema.Attribute.Decimal;
    titulo: Schema.Attribute.String;
    urlEmbebida: Schema.Attribute.Text;
    zoom: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<15>;
  };
}

export interface SectionsMediaSlider extends Struct.ComponentSchema {
  collectionName: 'components_sections_media_sliders';
  info: {
    displayName: 'Diapositiva de imagen o video';
    icon: 'bulletList';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    estilo: Schema.Attribute.Component<'sections.estilo', false>;
    link: Schema.Attribute.String;
    media: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    text: Schema.Attribute.String;
  };
}

export interface SectionsNetworks extends Struct.ComponentSchema {
  collectionName: 'components_sections_networks';
  info: {
    displayName: 'Red social';
    icon: 'oneToMany';
  };
  attributes: {
    icon: Schema.Attribute.Media<'files' | 'images'>;
    text: Schema.Attribute.String;
    type: Schema.Attribute.Enumeration<
      ['instagram', 'facebook', 'linkedin', 'other']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'other'>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_sections';
  info: {
    displayName: 'Secci\u00F3n de texto e im\u00E1genes';
    icon: 'apps';
  };
  attributes: {
    anchoImagen: Schema.Attribute.Enumeration<
      ['normal', 'mediana', 'ancho', 'pantalla']
    > &
      Schema.Attribute.DefaultTo<'normal'>;
    anchorId: Schema.Attribute.String;
    estilo: Schema.Attribute.Component<'sections.estilo', false>;
    images: Schema.Attribute.Media<'images' | 'files' | 'videos', true>;
    imagesPosition: Schema.Attribute.Enumeration<
      ['Left', 'Right', 'Up', 'Down']
    > &
      Schema.Attribute.DefaultTo<'Right'>;
    links: Schema.Attribute.Component<'forms.links', false>;
    text: Schema.Attribute.Blocks;
    title: Schema.Attribute.String;
  };
}

export interface SectionsSilderSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_silder_sections';
  info: {
    displayName: 'Carrusel de im\u00E1genes o videos';
    icon: 'dashboard';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    estilo: Schema.Attribute.Component<'sections.estilo', false>;
    items: Schema.Attribute.Component<'sections.media-slider', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsTextSlider extends Struct.ComponentSchema {
  collectionName: 'components_sections_text_sliders';
  info: {
    displayName: 'Texto del carrusel';
    icon: 'layer';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String;
  };
}

export interface SectionsTextSliderSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_text_slider_sections';
  info: {
    displayName: 'Carrusel de textos';
    icon: 'connector';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    estilo: Schema.Attribute.Component<'sections.estilo', false>;
    items: Schema.Attribute.Component<'sections.text-slider', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: 'C\u00F3mo aparece la p\u00E1gina en Google y al compartirla';
    displayName: 'SEO y compartir en redes';
    icon: 'search';
  };
  attributes: {
    imagenCompartir: Schema.Attribute.Media<'images'>;
    metaDescripcion: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 170;
      }>;
    metaTitulo: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    noIndexar: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'about.indexed-section': AboutIndexedSection;
      'about.video-embed': AboutVideoEmbed;
      'footer.footer': FooterFooter;
      'footer.info-link': FooterInfoLink;
      'footer.legal-info': FooterLegalInfo;
      'forms.contact-info': FormsContactInfo;
      'forms.links': FormsLinks;
      'forms.user-info': FormsUserInfo;
      'menu.dropdown-item': MenuDropdownItem;
      'menu.link': MenuLink;
      'sections.banner': SectionsBanner;
      'sections.body': SectionsBody;
      'sections.cifra-item': SectionsCifraItem;
      'sections.cifras': SectionsCifras;
      'sections.contenido-indexado': SectionsContenidoIndexado;
      'sections.documento': SectionsDocumento;
      'sections.estilo': SectionsEstilo;
      'sections.formulario-embebido': SectionsFormularioEmbebido;
      'sections.galeria-documentos': SectionsGaleriaDocumentos;
      'sections.lista-productos': SectionsListaProductos;
      'sections.mapa': SectionsMapa;
      'sections.media-slider': SectionsMediaSlider;
      'sections.networks': SectionsNetworks;
      'sections.section': SectionsSection;
      'sections.silder-section': SectionsSilderSection;
      'sections.text-slider': SectionsTextSlider;
      'sections.text-slider-section': SectionsTextSliderSection;
      'shared.seo': SharedSeo;
    }
  }
}
