export const workNavItems = [
  {
    uid: 'crm-platform',
    year: 2024,
    title: { es: 'Plataforma CRM B2B', en: 'B2B CRM Platform' },
    src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=200&h=150&q=75',
  },
  {
    uid: 'shopify-storefront',
    year: 2025,
    title: { es: 'Storefront Shopify', en: 'Shopify Storefront' },
    src: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=200&h=150&q=75',
  },
  {
    uid: 'ecommerce-engine',
    year: 2025,
    title: { es: 'Motor E-Commerce', en: 'E-Commerce Engine' },
    src: 'https://images.unsplash.com/photo-1678690832311-bb6e361989ca?auto=format&fit=crop&w=200&h=150&q=75',
  },
  {
    uid: 'shopify-app-suite',
    year: 2026,
    title: { es: 'Suite Shopify & CRM', en: 'Shopify & CRM Suite' },
    src: 'https://images.unsplash.com/photo-1619410283995-43d9134e7656?auto=format&fit=crop&w=200&h=150&q=75',
  },
]

export const projects = {
  'crm-platform': {
    uid: 'crm-platform',
    year: '2024',
    es: {
      seo: {
        title: 'Plataforma CRM B2B - Allwyn',
        description:
          'Sistema CRM web desarrollado por Allwyn para gestión de leads, pipelines comerciales, permisos por rol y seguimiento automatizado.',
        ogImage:
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=2400&h=1260&q=80',
      },
      title: 'Plataforma CRM B2B',
      locationShort: 'React & REST API',
      heroImage: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80',
        alt: 'Plataforma CRM B2B',
        credits: 'Rol: Front-End & Integraciones',
      },
      introPrimary:
        'Diseñé y desarrollé las vistas principales de un CRM B2B para equipos comerciales con alto volumen diario de contactos. El objetivo fue reemplazar hojas de cálculo dispersas por un tablero ágil con estados claros, filtros instantáneos y actualización optimista.',
      introSecondary:
        'Cada ficha de cliente centraliza historial de llamadas, notas internas, tareas pendientes y cotizaciones asociadas, reduciendo el tiempo de respuesta del equipo comercial.',
      fullBleed: {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1920&q=80',
        alt: 'Arquitectura modular de vistas CRM',
        width: 2880,
        height: 1800,
        credits: 'Stack: React · Tailwind · APIs',
        caption:
          'La interfaz combina vistas de kanban y tabla de alto rendimiento con paginación controlada, búsqueda con debounce y control de acceso basado en roles para vendedores y supervisores.',
      },
      quote1:
        '“Cuando un CRM carga lento o esconde el siguiente paso de seguimiento, el equipo deja de usarlo. La prioridad fue que cada acción tomara menos de dos clics.”',
      body1:
        'Se implementaron formularios validados, estados de carga predecibles y sincronización bidireccional mediante webhooks con formularios web de captación de leads.',
      triImages: [
        {
          src: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Módulo de gestión de oportunidades',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Flujo de estados y recordatorios',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1686061592689-312bbfb5c055?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Reportes de conversión por etapa',
          width: 912,
          height: 1200,
          credits: 'CRM Pipeline · 2024',
        },
      ],
      quote2:
        '“La trazabilidad completa desde el primer clic hasta el cierre permitió detectar cuellos de botella reales en el embudo comercial.”',
      body2:
        'Además de las vistas de pipeline, desarrollé componentes reutilizables de filtros, exportación CSV y alertas de seguimiento vencido integradas con notificaciones internas.',
      stack: [
        {
          src: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1920&q=80',
          alt: 'Pipeline de oportunidades CRM',
          credits: 'Módulo 01 · Pipeline',
          description:
            'Tablero de etapas comerciales con reasignación de leads, filtros combinados por propietario y fecha, y métricas rápidas por columna.',
        },
        {
          src: 'https://images.unsplash.com/photo-1542744173-05336fcc7ad4?auto=format&fit=crop&w=1920&q=80',
          alt: 'Timeline de actividad por cliente',
          credits: 'Módulo 02 · Ficha de Cliente',
          description:
            'Línea de tiempo unificada con correos, notas, cambios de estado y pedidos previos vinculados al contacto.',
        },
        {
          src: 'https://images.unsplash.com/photo-1599658880436-c61792e70672?auto=format&fit=crop&w=1920&q=80',
          alt: 'Automatización y permisos CRM',
          credits: 'Módulo 03 · Automatizaciones',
          description:
            'Reglas de asignación automática según origen del lead y permisos diferenciados para administración y ventas.',
        },
      ],
      outro: {
        location: 'Stack: React, JavaScript, REST APIs, Tailwind CSS',
        quote:
          '“Un CRM bien diseñado ordena la operación diaria y convierte datos dispersos en decisiones claras.”',
        src: 'https://images.unsplash.com/photo-1631624215749-b10b3dd7bca7?auto=format&fit=crop&w=1150&h=1710&q=80',
        alt: 'Resumen técnico de Plataforma CRM B2B',
        width: 575,
        height: 855,
        credits: 'Allwyn · CRM',
      },
    },
    en: {
      seo: {
        title: 'B2B CRM Platform - Allwyn',
        description:
          'Web CRM platform built by Allwyn for lead management, sales pipelines, role-based permissions, and automated follow-ups.',
        ogImage:
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=2400&h=1260&q=80',
      },
      title: 'B2B CRM Platform',
      locationShort: 'React & REST API',
      heroImage: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80',
        alt: 'B2B CRM Platform',
        credits: 'Role: Front-End & Integrations',
      },
      introPrimary:
        'I built the core interfaces of a B2B CRM tailored for sales teams handling high daily lead volume. The goal was to replace fragmented spreadsheets with a responsive workspace offering clear deal stages, instant filtering, and optimistic updates.',
      introSecondary:
        'Each customer record consolidates call logs, internal notes, scheduled tasks, and linked quotes, cutting follow-up turnaround across the sales team.',
      fullBleed: {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1920&q=80',
        alt: 'Modular CRM view architecture',
        width: 2880,
        height: 1800,
        credits: 'Stack: React · Tailwind · APIs',
        caption:
          'The UI pairs kanban and high-density table views with controlled pagination, debounced search, and role-based access control for reps and managers.',
      },
      quote1:
        '“When a CRM feels sluggish or hides the next follow-up step, teams stop updating it. Every common action had to take two clicks or fewer.”',
      body1:
        'Implemented schema-validated forms, predictable loading states, and webhook-driven lead ingestion from external landing pages.',
      triImages: [
        {
          src: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Deal management module',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Stage transition and reminder workflow',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1686061592689-312bbfb5c055?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Stage conversion reporting',
          width: 912,
          height: 1200,
          credits: 'CRM Pipeline · 2024',
        },
      ],
      quote2:
        '“End-to-end visibility from first touch to closed deal helped the team pinpoint real bottlenecks in the funnel.”',
      body2:
        'Alongside pipeline views, I built reusable filter bars, CSV export workflows, and overdue-task alerts tied into internal notifications.',
      stack: [
        {
          src: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1920&q=80',
          alt: 'CRM deal pipeline view',
          credits: 'Module 01 · Pipeline',
          description:
            'Stage-based board with lead reassignment, combined owner/date filters, and real-time column totals.',
        },
        {
          src: 'https://images.unsplash.com/photo-1542744173-05336fcc7ad4?auto=format&fit=crop&w=1920&q=80',
          alt: 'Customer activity timeline',
          credits: 'Module 02 · Contact Record',
          description:
            'Unified activity timeline capturing emails, notes, stage transitions, and past order history.',
        },
        {
          src: 'https://images.unsplash.com/photo-1599658880436-c61792e70672?auto=format&fit=crop&w=1920&q=80',
          alt: 'CRM automation and permissions',
          credits: 'Module 03 · Automation',
          description:
            'Automatic lead routing rules by acquisition channel and granular permissions for sales and admin roles.',
        },
      ],
      outro: {
        location: 'Stack: React, JavaScript, REST APIs, Tailwind CSS',
        quote:
          '“A well-structured CRM brings clarity to daily operations and turns scattered customer data into action.”',
        src: 'https://images.unsplash.com/photo-1631624215749-b10b3dd7bca7?auto=format&fit=crop&w=1150&h=1710&q=80',
        alt: 'Technical summary of B2B CRM Platform',
        width: 575,
        height: 855,
        credits: 'Allwyn · CRM',
      },
    },
  },
  'shopify-storefront': {
    uid: 'shopify-storefront',
    year: '2025',
    es: {
      seo: {
        title: 'Storefront Shopify - Allwyn',
        description:
          'Tienda Shopify personalizada con secciones Online Store 2.0, Liquid, metafields y carrito lateral dinámico.',
        ogImage:
          'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=2400&h=1260&q=80',
      },
      title: 'Storefront Shopify',
      locationShort: 'Liquid & OS 2.0',
      heroImage: {
        src: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1920&q=80',
        alt: 'Storefront Shopify',
        credits: 'Rol: Shopify Developer',
      },
      introPrimary:
        'Construí y optimicé sitios web en Shopify utilizando arquitectura Online Store 2.0, secciones modulares en Liquid y JavaScript ligero para lograr tiendas editables por el equipo de marketing sin sacrificar velocidad.',
      introSecondary:
        'Cada colección y página de producto integra selectores de variantes, metafields dinámicos y un drawer de carrito en tiempo real conectado al Cart API de Shopify.',
      fullBleed: {
        src: 'https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1920&q=80',
        alt: 'Arquitectura visual de tienda Shopify',
        width: 2880,
        height: 1800,
        credits: 'Shopify · Liquid · Cart API',
        caption:
          'Se priorizó la experiencia móvil con carga progresiva de imágenes, bloques reutilizables desde el editor de temas y cálculo inmediato de envío gratuito dentro del carrito lateral.',
      },
      quote1:
        '“Una tienda Shopify exitosa debe darle autonomía total al equipo comercial para lanzar campañas manteniendo tiempos de carga mínimos en móvil.”',
      body1:
        'Reduje scripts de terceros innecesarios, estructuré plantillas JSON por colección y configuré esquemas claros en Liquid para banners, guías de talles y preguntas frecuentes.',
      triImages: [
        {
          src: 'https://images.unsplash.com/photo-1539278383962-a7774385fa02?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Secciones modulares en Shopify OS 2.0',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1677693972403-db681288b5da?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Página de producto con variantes y metafields',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1525373698358-041e3a460346?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Carrito lateral conectado a Shopify Ajax API',
          width: 912,
          height: 1200,
          credits: 'Shopify Theme · 2025',
        },
      ],
      quote2:
        'El objetivo principal fue mejorar la tasa de agregado al carrito simplificando la selección de variantes, disponibilidad de stock y costos de envío antes del checkout.',
      body2:
        'Para lograrlo, combiné secciones Liquid optimizadas con componentes interactivos sin dependencias pesadas, logrando transiciones limpias entre colecciones, filtros de etiquetas y actualización instantánea de cantidades.',
      stack: [
        {
          src: 'https://images.unsplash.com/photo-1602576666092-bf6447a729fc?auto=format&fit=crop&w=1920&q=80',
          alt: 'Secciones editables en Theme Editor',
          credits: 'Detalle 01 · OS 2.0',
          description:
            'Esquemas de configuración flexibles en Liquid para que el equipo edite hero banners, grillas destacadas y bloques promocionales sin tocar código.',
        },
        {
          src: 'https://images.unsplash.com/photo-1504707748692-419802cf939d?auto=format&fit=crop&w=1920&q=80',
          alt: 'Carrito lateral y venta cruzada',
          credits: 'Detalle 02 · Ajax Cart',
          description:
            'Drawer lateral con barra de envío gratis, actualización de cantidades sin recargar la página y recomendaciones de productos complementarios.',
        },
        {
          src: 'https://images.unsplash.com/photo-1573867607131-872f83689352?auto=format&fit=crop&w=1920&q=80',
          alt: 'Metafields y SEO en Shopify',
          credits: 'Detalle 03 · Performance',
          description:
            'Metafields estructurados para especificaciones técnicas, datos enriquecidos JSON-LD y optimización de imágenes responsivas.',
        },
      ],
      outro: {
        location: 'Stack: Shopify, Liquid, Storefront API, CSS/JS',
        quote:
          '“Cuidar cada detalle del storefront—desde el primer scroll hasta el botón de compra—marca la diferencia en cualquier tienda Shopify.”',
        src: 'https://images.unsplash.com/photo-1586880244406-556ebe35f282?auto=format&fit=crop&w=1150&h=1710&q=80',
        alt: 'Resumen de proyecto Storefront Shopify',
        width: 1150,
        height: 1710,
        credits: 'Allwyn · Shopify',
      },
    },
    en: {
      seo: {
        title: 'Shopify Storefront - Allwyn',
        description:
          'Custom Shopify storefront built by Allwyn featuring Online Store 2.0 sections, Liquid, metafields, and an instant slide-out cart.',
        ogImage:
          'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=2400&h=1260&q=80',
      },
      title: 'Shopify Storefront',
      locationShort: 'Liquid & OS 2.0',
      heroImage: {
        src: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1920&q=80',
        alt: 'Shopify Storefront',
        credits: 'Role: Shopify Developer',
      },
      introPrimary:
        'I built and customized Shopify storefronts on Online Store 2.0 architecture, pairing modular Liquid sections with lightweight JavaScript so marketing teams can launch campaigns without compromising page speed.',
      introSecondary:
        'Every collection and product page integrates variant selectors, dynamic metafields, and a real-time cart drawer wired directly to Shopify’s Cart API.',
      fullBleed: {
        src: 'https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1920&q=80',
        alt: 'Shopify storefront layout architecture',
        width: 2880,
        height: 1800,
        credits: 'Shopify · Liquid · Cart API',
        caption:
          'Mobile shopping took priority with responsive image loading, reusable Theme Editor blocks, and live free-shipping progress inside the slide-out cart.',
      },
      quote1:
        '“A high-performing Shopify storefront gives merchants full editorial control while keeping mobile load times fast.”',
      body1:
        'Trimmed heavy third-party scripts, structured collection JSON templates, and authored clean Liquid schemas for promo banners, size guides, and FAQs.',
      triImages: [
        {
          src: 'https://images.unsplash.com/photo-1539278383962-a7774385fa02?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Modular Shopify OS 2.0 sections',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1677693972403-db681288b5da?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Product detail page with variants and metafields',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1525373698358-041e3a460346?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Slide-out cart connected to Shopify Ajax API',
          width: 912,
          height: 1200,
          credits: 'Shopify Theme · 2025',
        },
      ],
      quote2:
        'The primary goal was lifting add-to-cart conversion by making variant selection, stock visibility, and shipping thresholds effortless before checkout.',
      body2:
        'To achieve this, I combined streamlined Liquid templates with zero-bloat interactive scripts, delivering smooth collection filtering and instant cart quantity updates.',
      stack: [
        {
          src: 'https://images.unsplash.com/photo-1602576666092-bf6447a729fc?auto=format&fit=crop&w=1920&q=80',
          alt: 'Theme Editor customizable sections',
          credits: 'Detail 01 · OS 2.0',
          description:
            'Flexible Liquid section schemas enabling non-technical teams to update hero banners, featured grids, and promotional strips.',
        },
        {
          src: 'https://images.unsplash.com/photo-1504707748692-419802cf939d?auto=format&fit=crop&w=1920&q=80',
          alt: 'Slide-out cart and upsells',
          credits: 'Detail 02 · Ajax Cart',
          description:
            'Slide-out drawer featuring a live free-shipping bar, zero-reload quantity controls, and cross-sell product recommendations.',
        },
        {
          src: 'https://images.unsplash.com/photo-1573867607131-872f83689352?auto=format&fit=crop&w=1920&q=80',
          alt: 'Shopify metafields and SEO',
          credits: 'Detail 03 · Performance',
          description:
            'Structured metafields for product specs, JSON-LD rich snippets, and responsive image sizing.',
        },
      ],
      outro: {
        location: 'Stack: Shopify, Liquid, Storefront API, CSS/JS',
        quote:
          '“Sweating every detail of the storefront—from first paint to the buy button—directly moves the needle in Shopify.”',
        src: 'https://images.unsplash.com/photo-1586880244406-556ebe35f282?auto=format&fit=crop&w=1150&h=1710&q=80',
        alt: 'Summary of Shopify Storefront project',
        width: 1150,
        height: 1710,
        credits: 'Allwyn · Shopify',
      },
    },
  },
  'ecommerce-engine': {
    uid: 'ecommerce-engine',
    year: '2025',
    es: {
      seo: {
        title: 'Motor E-Commerce - Allwyn',
        description:
          'Aplicación e-commerce en React con catálogo filtrable, gestión de carrito persistente, checkout y seguimiento de pedidos.',
        ogImage:
          'https://images.unsplash.com/photo-1678690832311-bb6e361989ca?auto=format&fit=crop&w=2400&h=1260&q=80',
      },
      title: 'Motor E-Commerce',
      locationShort: 'Catálogo & Checkout',
      heroImage: {
        src: 'https://images.unsplash.com/photo-1678690832311-bb6e361989ca?auto=format&fit=crop&w=1920&q=80',
        alt: 'Motor E-Commerce',
        credits: 'Rol: Front-End Developer',
      },
      introPrimary:
        'Desarrollé una plataforma e-commerce completa orientada a catálogos extensos, con filtros por categoría, atributos y rango de precios sincronizados en la URL para permitir compartir búsquedas y mantener el estado al navegar.',
      introSecondary:
        'El flujo de compra integra validación de stock en tiempo real, cupones de descuento y resumen claro de impuestos y envío antes de confirmar el pago.',
      fullBleed: {
        src: 'https://images.unsplash.com/photo-1688561807971-728cd39eb71c?auto=format&fit=crop&w=1920&q=80',
        alt: 'Experiencia de navegación en catálogo e-commerce',
        width: 2888,
        height: 1800,
        credits: 'E-Commerce · React · State',
        caption:
          'La arquitectura separa claramente el estado del catálogo, el carrito persistente y los pasos del checkout para evitar recargas innecesarias y prevenir errores en la creación de órdenes.',
      },
      quote1:
        '“En comercio electrónico, cada fricción en filtros, variantes o dirección de entrega cuesta ventas. La claridad del estado lo es todo.”',
      body1:
        'Implementé persistencia de carrito, manejo de errores en pasarela de pagos y vistas de historial de pedidos con estados de despacho en tiempo real.',
      triImages: [
        {
          src: 'https://images.unsplash.com/photo-1612103198005-b238154f4590?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Filtros combinados de catálogo',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1680016661694-1cd3faf31c3a?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Checkout paso a paso',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1576153192396-180ecef2a715?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Panel de órdenes y estado de envío',
          width: 912,
          height: 1200,
          credits: 'E-Commerce · 2025',
        },
      ],
      quote2:
        '“Estandarizar los datos de producto, precios e inventario entre storefront y backend eliminó discrepancias al momento de pagar.”',
      body2:
        'También optimicé la carga diferida de grillas, el prefetch de rutas de producto y la accesibilidad por teclado en modales de carrito y formularios de envío.',
      stack: [
        {
          src: 'https://images.unsplash.com/photo-1688561808434-886a6dd97b8c?auto=format&fit=crop&w=1920&q=80',
          alt: 'Exploración de catálogo con filtros en URL',
          credits: 'Flujo 01 · Catálogo',
          description:
            'Grilla de productos con ordenamiento, filtros facetados en query params y tarjetas con cambio rápido de variante.',
        },
        {
          src: 'https://images.unsplash.com/photo-1678690832311-bb6e361989ca?auto=format&fit=crop&w=1920&q=80',
          alt: 'Flujo de checkout y validación',
          credits: 'Flujo 02 · Checkout',
          description:
            'Formulario por pasos con autocompletado de dirección, aplicación de cupones y verificación de stock antes del cobro.',
        },
        {
          src: 'https://images.unsplash.com/photo-1770013413878-2530e2c3d82b?auto=format&fit=crop&w=1920&q=80',
          alt: 'Seguimiento de pedidos post-compra',
          credits: 'Flujo 03 · Post-Compra',
          description:
            'Confirmación de orden y portal de cliente con detalle de ítems, facturas y estado actualizado de entrega.',
        },
      ],
      outro: {
        location: 'Stack: React, React Router, Tailwind CSS, Payment APIs',
        quote:
          '“Un buen flujo e-commerce acompaña al comprador sin estorbar, desde el descubrimiento hasta la entrega.”',
        src: 'https://images.unsplash.com/photo-1597239450996-ea7c2c564412?auto=format&fit=crop&w=1150&h=1710&q=80',
        alt: 'Resumen de Motor E-Commerce',
        width: 1150,
        height: 1710,
        credits: 'Allwyn · E-Commerce',
      },
    },
    en: {
      seo: {
        title: 'E-Commerce Engine - Allwyn',
        description:
          'React e-commerce web application built by Allwyn featuring URL-synced filtering, persistent cart, checkout flow, and order tracking.',
        ogImage:
          'https://images.unsplash.com/photo-1678690832311-bb6e361989ca?auto=format&fit=crop&w=2400&h=1260&q=80',
      },
      title: 'E-Commerce Engine',
      locationShort: 'Catalog & Checkout',
      heroImage: {
        src: 'https://images.unsplash.com/photo-1678690832311-bb6e361989ca?auto=format&fit=crop&w=1920&q=80',
        alt: 'E-Commerce Engine',
        credits: 'Role: Front-End Developer',
      },
      introPrimary:
        'Built an end-to-end e-commerce storefront designed for large product catalogs, with category, attribute, and price-range filters synced to URL parameters so searches remain shareable and preserved across navigation.',
      introSecondary:
        'The checkout flow handles live stock checks, discount codes, and transparent tax and shipping breakdowns prior to payment confirmation.',
      fullBleed: {
        src: 'https://images.unsplash.com/photo-1688561807971-728cd39eb71c?auto=format&fit=crop&w=1920&q=80',
        alt: 'E-commerce catalog browsing flow',
        width: 2880,
        height: 1800,
        credits: 'E-Commerce · React · State',
        caption:
          'Clean separation between catalog queries, persistent cart state, and checkout steps prevents redundant reloads and eliminates order-creation race conditions.',
      },
      quote1:
        '“In e-commerce, every extra bit of friction in filters, variants, or shipping forms costs conversions. Predictable state is everything.”',
      body1:
        'Implemented persistent cart storage, resilient payment error recovery, and customer order-history views with live fulfillment status.',
      triImages: [
        {
          src: 'https://images.unsplash.com/photo-1612103198005-b238154f4590?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Combined catalog filtering',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1680016661694-1cd3faf31c3a?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Step-by-step checkout experience',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1576153192396-180ecef2a715?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Order dashboard and shipping tracking',
          width: 912,
          height: 1200,
          credits: 'E-Commerce · 2025',
        },
      ],
      quote2:
        '“Standardizing product, pricing, and inventory schemas between storefront and backend prevented checkout discrepancies.”',
      body2:
        'Also tuned lazy image loading across grids, product route prefetching, and full keyboard accessibility across cart drawers and shipping forms.',
      stack: [
        {
          src: 'https://images.unsplash.com/photo-1688561808434-886a6dd97b8c?auto=format&fit=crop&w=1920&q=80',
          alt: 'URL-driven catalog discovery',
          credits: 'Flow 01 · Catalog',
          description:
            'Responsive product grid with sorting, query-param faceted filters, and quick variant switching on cards.',
        },
        {
          src: 'https://images.unsplash.com/photo-1678690832311-bb6e361989ca?auto=format&fit=crop&w=1920&q=80',
          alt: 'Validated checkout flow',
          credits: 'Flow 02 · Checkout',
          description:
            'Multi-step checkout with address autofill, promo code validation, and pre-payment inventory verification.',
        },
        {
          src: 'https://images.unsplash.com/photo-1770013413878-2530e2c3d82b?auto=format&fit=crop&w=1920&q=80',
          alt: 'Post-purchase order tracking',
          credits: 'Flow 03 · Post-Purchase',
          description:
            'Order confirmation and customer portal displaying line items, receipts, and real-time shipment updates.',
        },
      ],
      outro: {
        location: 'Stack: React, React Router, Tailwind CSS, Payment APIs',
        quote:
          '“Great e-commerce stays out of the buyer’s way—guiding them smoothly from discovery to delivery.”',
        src: 'https://images.unsplash.com/photo-1597239450996-ea7c2c564412?auto=format&fit=crop&w=1150&h=1710&q=80',
        alt: 'Summary of E-Commerce Engine project',
        width: 1150,
        height: 1710,
        credits: 'Allwyn · E-Commerce',
      },
    },
  },
  'shopify-app-suite': {
    uid: 'shopify-app-suite',
    year: '2026',
    es: {
      seo: {
        title: 'Suite Shopify & CRM - Allwyn',
        description:
          'Integración directa entre tiendas Shopify y sistemas CRM mediante webhooks de pedidos, sincronización de clientes y automatización.',
        ogImage:
          'https://images.unsplash.com/photo-1619410283995-43d9134e7656?auto=format&fit=crop&w=2400&h=1260&q=80',
      },
      title: 'Suite Shopify & CRM',
      locationShort: 'Webhooks & Sync',
      heroImage: {
        src: 'https://images.unsplash.com/photo-1619410283995-43d9134e7656?auto=format&fit=crop&w=1920&q=80',
        alt: 'Suite Shopify & CRM',
        credits: 'Rol: Shopify & CRM Integration',
      },
      introPrimary:
        'Conecté tiendas Shopify con plataformas CRM internas para sincronizar automáticamente nuevos clientes, carritos abandonados, pedidos completados y reembolsos en un único flujo operativo.',
      introSecondary:
        'La arquitectura utiliza webhooks firmados de Shopify, colas de reintentos y mapeo limpio de etiquetas y metafields hacia los campos del CRM.',
      fullBleed: {
        src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1920&q=80',
        alt: 'Flujo de integración Shopify y CRM',
        width: 2880,
        height: 1800,
        credits: 'Shopify Admin API · Webhooks',
        caption:
          'Cada compra o actualización de cliente dispara eventos validados que enriquecen el perfil en el CRM y activan campañas de seguimiento post-venta sin intervención manual.',
      },
      quote1:
        'Unificar la tienda Shopify con el CRM eliminó la carga manual de pedidos, mantuvo sincronizado el historial de compras y dio visibilidad inmediata al equipo de soporte y ventas.',
      body1:
        'Incluye paneles de estado de sincronización, logs de webhooks y herramientas rápidas para reprocesar eventos fallidos.',
      triImages: [
        {
          src: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Sincronización de clientes Shopify a CRM',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Eventos de órdenes y carritos abandonados',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Monitor de webhooks y métricas de retención',
          width: 912,
          height: 1200,
          credits: 'Shopify + CRM · 2026',
        },
      ],
      quote2: null,
      body2: null,
      stack: [
        {
          src: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=1920&q=80',
          alt: 'Arquitectura unificada Shopify y CRM',
          credits: 'Integración · Admin API & Webhooks',
          description: null,
        },
      ],
      outro: {
        location: 'Stack: Shopify APIs, Webhooks, CRM Workflows, React',
        quote:
          'Conectar las ventas de Shopify directamente con el CRM transforma cada compra en una oportunidad de retención y servicio personalizado.',
        src: 'https://images.unsplash.com/photo-1542837336-d14bdf342f9b?auto=format&fit=crop&w=1150&h=1710&q=80',
        alt: 'Resumen de Suite Shopify & CRM',
        width: 1150,
        height: 1710,
        credits: 'Allwyn · Integraciones',
      },
    },
    en: {
      seo: {
        title: 'Shopify & CRM Suite - Allwyn',
        description:
          'Direct integration between Shopify storefronts and CRM systems via order webhooks, customer sync, and post-purchase automation.',
        ogImage:
          'https://images.unsplash.com/photo-1619410283995-43d9134e7656?auto=format&fit=crop&w=2400&h=1260&q=80',
      },
      title: 'Shopify & CRM Suite',
      locationShort: 'Webhooks & Sync',
      heroImage: {
        src: 'https://images.unsplash.com/photo-1619410283995-43d9134e7656?auto=format&fit=crop&w=1920&q=80',
        alt: 'Shopify & CRM Suite',
        credits: 'Role: Shopify & CRM Integration',
      },
      introPrimary:
        'Connected Shopify stores directly with internal CRM platforms to automatically sync new customers, abandoned checkouts, completed orders, and refunds into one operational pipeline.',
      introSecondary:
        'Built around HMAC-verified Shopify webhooks, retry queues, and clean field mapping from store tags and metafields into CRM records.',
      fullBleed: {
        src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1920&q=80',
        alt: 'Shopify and CRM integration flow',
        width: 2880,
        height: 1800,
        credits: 'Shopify Admin API · Webhooks',
        caption:
          'Every checkout or customer update triggers verified webhook events that enrich CRM profiles and kick off post-purchase follow-ups with zero manual data entry.',
      },
      quote1:
        'Bridging Shopify and the CRM eliminated manual order entry, kept purchase histories accurate, and gave sales and support teams immediate context.',
      body1:
        'Includes sync status dashboards, webhook event logs, and one-click replay controls for failed deliveries.',
      triImages: [
        {
          src: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Shopify to CRM customer sync',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Order and abandoned checkout events',
          width: 912,
          height: 1200,
        },
        {
          src: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&w=912&h=1200&q=80',
          alt: 'Webhook monitor and retention metrics',
          width: 912,
          height: 1200,
          credits: 'Shopify + CRM · 2026',
        },
      ],
      quote2: null,
      body2: null,
      stack: [
        {
          src: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=1920&q=80',
          alt: 'Unified Shopify and CRM architecture',
          credits: 'Integration · Admin API & Webhooks',
          description: null,
        },
      ],
      outro: {
        location: 'Stack: Shopify APIs, Webhooks, CRM Workflows, React',
        quote:
          'Connecting Shopify sales directly to your CRM turns every order into an opportunity for retention and tailored support.',
        src: 'https://images.unsplash.com/photo-1542837336-d14bdf342f9b?auto=format&fit=crop&w=1150&h=1710&q=80',
        alt: 'Summary of Shopify & CRM Suite',
        width: 1150,
        height: 1710,
        credits: 'Allwyn · Integrations',
      },
    },
  },
}
