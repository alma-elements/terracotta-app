import type { Localized } from "@/types/content";

const L = (en: string, es: string): Localized => ({ en, es });

/** Verified on https://www.terracottavenao.com/about (2026-12-18). */
export const studio = {
  name: "Terracotta Art Studio",
  wordmark: "TERRA COTTA",
  tagline: "arts from nature",
  motto: "Learn . Create . Connect",
  siteUrl: process.env.NEXT_PUBLIC_WIX_SITE_URL || "https://www.terracottavenao.com",
  phoneDisplay: "+(507) 6387-1069",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "50763871069",
  email: "terracottavenao@gmail.com",
  instagram: "https://www.instagram.com/terracottavenao/",
  instagramHandle: "@terracottavenao",
  address: L(
    "In front of the reception at Selina Playa Venao, Playa Venao, Los Santos, Panama",
    "Frente a la recepción de Selina Playa Venao, Playa Venao, Los Santos, Panamá",
  ),
  mapsQuery: "Terracotta Art Studio, Selina Playa Venao, Panama",
  timeZone: "America/Panama",
  /** Wednesday–Monday 9am–5pm, closed Tuesday. 0 = Sunday. */
  hours: { open: "09:00", close: "17:00", closedWeekdays: [2] as number[] },
};

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(studio.mapsQuery)}`;

/** Original photography (Wix media ids) used on the website's main pages. */
export const photos = {
  heroHome: "38fce3_b50ee54c161747b7b62f489ae6afa864~mv2.jpg", // "Learn . Create . Connect" banner
  wheel: "38fce3_4a8b0e0fb6e34b6097d75d61cc1058dd~mv2.jpg", // hands on the pottery wheel
  openStudio: "38fce3_3954e49f01524d8498a9cb9dcb82eba2~mv2.jpg", // painting ceramics with underglaze
  workshops: "38fce3_1dcbfaad376141cd906237b4cde829c3~mv2.jpg", // drawing and painting
  catalogue: "38fce3_1ad574547c9146e3915339bff1091872~mv2.jpg", // handmade ceramic pieces
  artSurf: "38fce3_48db5583286f40198a0185fafb754a9a~mv2.jpg",
  artSurfHero: "38fce3_e2add3ef6e9a4b4da1601b4e5d51e62e~mv2.jpg",
  calendarBanner: "38fce3_d5c3aabb3e194af59cb68ec848fddf4c~mv2.jpg",
  membership: "38fce3_76deaf9313ae439e887ce19099082de4~mv2.jpg",
  about: [
    "38fce3_09130ad9aa69446aaba3888c41bf3934~mv2.jpg",
    "38fce3_85aa0cb8c78d45e5863e8bd811cd5768~mv2.jpg",
    "38fce3_201711aa16214e12a09c061d3c64729b~mv2.jpg",
    "38fce3_4febd9960e8c4ad5a0f5564a75046cf1~mv2.jpg",
    "38fce3_440712e7ed0d4000a4a14708edfca35d~mv2.jpg",
    "38fce3_c74c3071b4204ef5aba8c1931ce63a56~mv2.jpg",
  ],
  clayStory: [
    "38fce3_a230b49bfc9f45bea861dc5dfd7bc20d~mv2.jpg",
    "38fce3_66fa0056ed7e4c268babfca8c0aff07f~mv2.jpg",
    "38fce3_13144421e9654488a63dc62f0a8a2295~mv2.jpg",
    "38fce3_2c7949bed1cc4bd0b5ae8680e8075c72~mv2.jpg",
    "38fce3_ba50033fe8f8421c96295633336612de~mv2.jpg",
    "38fce3_af7300747de14e4eb291713a396147a4~mv2.jpg",
    "38fce3_463085835e2a43b5b866de4b13f5fbdb~mv2.jpg",
    "38fce3_7fdeed17ad784bf0a4590d2e694f1e0a~mv2.jpg",
  ],
  catDecor: "38fce3_00c805465e934d3ebc406d94fe28f02c~mv2.jpg",
  catHome: "38fce3_b98c353e129447a2aac0f76154afa32f~mv2.jpg",
  catKitchen: "38fce3_4838bb006c674f2da02dee3a38f8ba39~mv2.jpg",
};

/** Home page copy — original website wording (Home, 2026-12-18). */
export const homeCopy = {
  welcomeTitle: L("Welcome to Terracotta", "Bienvenidos a Terracotta"),
  welcome: L(
    "Welcome to Terracotta Art Studio, a nature-inspired haven for creativity located in the world-renowned surf beach of Playa Venao, Panama. Here, we invite you to learn, create, and connect through art inspired by the natural world.",
    "Bienvenidos a Terracotta Art Studio, un refugio creativo inspirado en la naturaleza en la reconocida playa de surf de Playa Venao, Panamá. Aquí te invitamos a aprender, crear y conectar a través del arte inspirado en el mundo natural.",
  ),
  welcome2: L(
    "Learn new skills in Workshops, explore our Open Studio, and discover our thoughtfully curated Catalogue of hand-crafted local pieces. Each experience offers a chance to slow down, express your creativity, and take home something truly meaningful.",
    "Aprende nuevas técnicas en los Talleres, explora nuestro Open Studio y descubre nuestro Catálogo de piezas locales hechas a mano. Cada experiencia es una oportunidad para bajar el ritmo, expresar tu creatividad y llevarte algo con verdadero significado.",
  ),
  calendarIntro: L(
    "Explore your creativity with daily Open Studio hours and workshops designed to help you learn new skills.",
    "Explora tu creatividad con el Open Studio diario y talleres pensados para aprender nuevas técnicas.",
  ),
};

/* ── Open Studio — pricing exactly as published on /open-studio ─────────── */
export interface PriceRow { label: Localized; price: string; note?: Localized }
export interface OpenStudioOption {
  id: string;
  title: string; // original heading
  intro: Localized;
  groups: { title: Localized; rows: PriceRow[] }[];
  footnotes?: Localized[];
  readyIn: Localized;
}

export const openStudioIntro = L(
  "Open Studio is a self-guided creative space where you can explore your ideas independently. Perfect for all ages, we provide materials for a variety of art forms and offer assistance for finishing your jewelry pieces or any specific guidance you may need.",
  "El Open Studio es un espacio creativo autoguiado donde puedes explorar tus ideas con libertad. Ideal para todas las edades: ofrecemos materiales para distintas disciplinas y te ayudamos a terminar tus piezas de joyería o con cualquier orientación que necesites.",
);
export const openStudioIntro2 = L(
  "If you’re looking to deepen your skills, we also offer Daily Workshops, Private Workshops and Multi-day Courses tailored to your creative interests.",
  "Si quieres profundizar, también ofrecemos Talleres Diarios, Talleres Privados y Cursos de Varios Días según tus intereses creativos.",
);

export const openStudio: OpenStudioOption[] = [
  {
    id: "ceramics",
    title: "Ceramics",
    intro: L(
      "Create independently in Open Studio with clay available by the kilo, including tools, trimming, glazing, and kiln firings for finished pieces.",
      "Crea por tu cuenta en el Open Studio con arcilla por kilo, incluyendo herramientas, retorneado, esmaltado y quemas para las piezas terminadas.",
    ),
    groups: [
      {
        title: L("Clay · 1 kg", "Arcilla · 1 kg"),
        rows: [
          { label: L("Local clay", "Arcilla local"), price: "$25" },
          { label: L("White clay", "Arcilla blanca"), price: "$30" },
        ],
      },
      {
        title: L("Clay · per 3 kg*", "Arcilla · por 3 kg*"),
        rows: [
          { label: L("Local clay", "Arcilla local"), price: "$100" },
          { label: L("White clay", "Arcilla blanca"), price: "$115" },
        ],
      },
      {
        title: L("Pottery · per kg clay", "Cerámica · por kg de arcilla"),
        rows: [
          { label: L("Initial Explanation**", "Explicación inicial**"), price: "$10" },
          { label: L("Trimming", "Retorneado"), price: "$5" },
          { label: L("Glazing***", "Esmaltado***"), price: "$15" },
        ],
      },
    ],
    footnotes: [
      L("*Includes 3kg clay, trimming, glazing & 2 fires.", "*Incluye 3 kg de arcilla, retorneado, esmaltado y 2 quemas."),
      L("** The Initial Explanation is a 10-15 minute pottery intro.", "** La explicación inicial es una introducción de 10–15 minutos."),
      L(
        "***Open Studio access for glazing is only available after completing a Glazing class (pottery) with us.",
        "***El acceso al Open Studio para esmaltar solo está disponible tras completar con nosotros una clase de esmaltado (cerámica).",
      ),
    ],
    readyIn: L("Fired pieces: ask the studio for collection times", "Piezas quemadas: consulta en el estudio los plazos de recogida"),
  },
  {
    id: "painting-on-ceramics",
    title: "Painting on Ceramics",
    intro: L(
      "Choose your ceramic piece and paint with acrylics or underglaze. Acrylic-painted pieces are ready to take home, while underglaze pieces will be fired and available in 3 days.",
      "Elige tu pieza de cerámica y píntala con acrílicos o engobe. Las piezas con acrílico se llevan al momento; las de engobe se queman y están listas en 3 días.",
    ),
    groups: [
      {
        title: L("Acrylics", "Acrílicos"),
        rows: [
          { label: L("Your own creations", "Tus propias creaciones"), price: "$10/kg" },
          { label: L("Studio's selection", "Selección del estudio"), price: "$10-30" },
        ],
      },
      {
        title: L("Underglaze", "Engobe"),
        rows: [
          { label: L("Your own creations", "Tus propias creaciones"), price: "$15/kg" },
          { label: L("Studio's selection", "Selección del estudio"), price: "$17-37" },
        ],
      },
      {
        title: L("Glazing*", "Esmaltado*"),
        rows: [{ label: L("Your own creations · per kg clay", "Tus propias creaciones · por kg de arcilla"), price: "$15" }],
      },
    ],
    footnotes: [
      L(
        "*Open Studio access for glazing is only available for your own creations, after completing a Glazing class (pottery) with us.",
        "*El esmaltado en Open Studio solo está disponible para tus propias creaciones, tras completar con nosotros una clase de esmaltado (cerámica).",
      ),
    ],
    readyIn: L("Acrylics: take home today · Underglaze: ready in 3 days", "Acrílicos: te lo llevas hoy · Engobe: listo en 3 días"),
  },
  {
    id: "drawing-painting",
    title: "Drawing & Painting",
    intro: L(
      "We provide materials for pencil drawing, natural pigment painting, and acrylic painting for canvas artwork. All creations can be taken home right away.",
      "Ofrecemos materiales para dibujo a lápiz, pintura con pigmentos naturales y pintura acrílica sobre lienzo. Todas las creaciones se llevan al momento.",
    ),
    groups: [
      {
        title: L("Drawing & painting", "Dibujo y pintura"),
        rows: [
          { label: L("Drawing with pencil/charcoal", "Dibujo con lápiz/carboncillo"), price: "$12" },
          { label: L("Natural Pigments", "Pigmentos naturales"), price: "$12" },
        ],
      },
      {
        title: L("Acrylic Painting", "Pintura acrílica"),
        rows: [
          { label: L("Small Canvas", "Lienzo pequeño"), price: "$15" },
          { label: L("Medium Canvas", "Lienzo mediano"), price: "$20" },
          { label: L("Large Canvas", "Lienzo grande"), price: "$25" },
        ],
      },
    ],
    readyIn: L("Take home right away", "Te lo llevas al momento"),
  },
  {
    id: "macrame-jewelry",
    title: "Macramé & Jewelry",
    intro: L(
      "Create earrings, bracelets, or necklaces with all-natural beads—wood, shells, and ceramics. For macrame, we provide high-quality cotton threads, rings, and driftwood.",
      "Crea pendientes, pulseras o collares con cuentas naturales: madera, conchas y cerámica. Para el macramé ofrecemos hilos de algodón de calidad, aros y madera de deriva.",
    ),
    groups: [
      {
        title: L("Jewelry", "Joyería"),
        rows: [
          { label: L("Earrings", "Pendientes"), price: "$15" },
          { label: L("Bracelet", "Pulsera"), price: "$20" },
          { label: L("Necklace: short", "Collar: corto"), price: "$25" },
          { label: L("Necklace: medium", "Collar: mediano"), price: "$30" },
          { label: L("Necklace: large", "Collar: largo"), price: "$35" },
        ],
      },
      {
        title: L("Macramé", "Macramé"),
        rows: [
          { label: L("Base price", "Precio base"), price: "$5" },
          { label: L("Thread/meter", "Hilo/metro"), price: "$2" },
        ],
      },
    ],
    readyIn: L("Take home right away", "Te lo llevas al momento"),
  },
];

/* ── Memberships & gift cards — /membership (Wix Stores products) ───────── */
export const cards = [
  { slug: "pottery-3x-card", name: "Pottery 3x card", price: 150, image: "38fce3_a5b91d75d4b14f0fa0a61de2af6b46b2~mv2.png" },
  { slug: "3x-open-studio", name: "3x Open Studio", price: 70, image: "38fce3_b38fc9f2f3b44eeaa86e39a87a9611d4~mv2.png" },
  { slug: "6x-open-studio", name: "6x Open Studio", price: 135, image: "38fce3_f524b3596cee42ba9ee473fb9fc80373~mv2.png" },
  { slug: "kidsterracotta", name: "Terracotta Kids", price: 85, image: "38fce3_fbac179d2dc14ddfa5539b93e356de72~mv2.png" },
  { slug: "gift-card", name: "Gift Card", price: 15, image: "38fce3_fc710a032689468cb979c226ed5900e5~mv2.png" },
];

/* ── About ──────────────────────────────────────────────────────────────── */
export const about = {
  intro: L(
    "Our mission is to be a welcoming space where travelers and locals learn, create and connect through nature-inspired art — a chance to slow down and work with your hands.",
    "Nuestra misión es ser un espacio acogedor donde viajeros y locales aprenden, crean y conectan a través del arte inspirado en la naturaleza: una oportunidad para bajar el ritmo y trabajar con las manos.",
  ),
  pillars: [
    {
      title: "Learn",
      text: L(
        "Workshops in macramé, jewelry, drawing, painting and clay, taught by local teachers who share their knowledge in our studio.",
        "Talleres de macramé, joyería, dibujo, pintura y arcilla, impartidos por profesores locales que comparten su conocimiento en nuestro estudio.",
      ),
    },
    {
      title: "Create",
      text: L(
        "The Open Studio welcomes all ages and skill levels — no experience needed. Make jewelry, paint ceramics, work on canvas or shape clay.",
        "El Open Studio da la bienvenida a todas las edades y niveles, sin experiencia previa. Haz joyería, pinta cerámica, trabaja en lienzo o modela arcilla.",
      ),
    },
    {
      title: "Connect",
      text: L(
        "We work with local artists to preserve traditional techniques; their handmade pieces are part of our catalogue.",
        "Trabajamos con artistas locales para preservar técnicas tradicionales; sus piezas hechas a mano forman parte de nuestro catálogo.",
      ),
    },
  ],
  nature: L(
    "We use natural materials — clay, beads and locally sourced ingredients — to encourage more meaningful connections.",
    "Usamos materiales naturales —arcilla, cuentas e ingredientes locales— para fomentar conexiones más significativas.",
  ),
  venao: L(
    "Playa Venao is known for its surf and its wildlife: monkeys, whales during migration and nesting sea turtles.",
    "Playa Venao es conocida por su surf y su fauna: monos, ballenas durante la migración y tortugas que anidan.",
  ),
};

/* ── Our Clay Story — process steps (from /our-clay-story) ──────────────── */
export const clayStory: { title: Localized; text: Localized }[] = [
  { title: L("Gathering local clay", "Recolectar arcilla local"), text: L("We collect and clean clay from the area.", "Recolectamos y limpiamos arcilla de la zona.") },
  { title: L("Grinding", "Moler"), text: L("The clay is dried and ground into powder.", "La arcilla se seca y se muele hasta hacerla polvo.") },
  { title: L("Mixing & kneading", "Mezclar y amasar"), text: L("It is mixed and kneaded with chamote — previously fired clay.", "Se mezcla y amasa con chamota, arcilla previamente quemada.") },
  { title: L("Shaping", "Dar forma"), text: L("Each piece is shaped by hand or on the wheel.", "Cada pieza se forma a mano o en el torno.") },
  { title: L("Trimming", "Retornear"), text: L("At the leather-hard stage the piece is trimmed and refined.", "En estado de cuero, la pieza se retornea y se afina.") },
  { title: L("Drying & bisque firing", "Secado y bizcocho"), text: L("After 5 to 14 days of drying, depending on the weather, comes the first firing.", "Tras 5 a 14 días de secado, según el clima, llega la primera quema.") },
  { title: L("Glazing & final firing", "Esmaltado y quema final"), text: L("Glazed pieces are fired again and are food- and drink-safe.", "Las piezas esmaltadas se queman de nuevo y son aptas para alimentos y bebidas.") },
];
