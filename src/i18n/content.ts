export type Lang = 'en' | 'es';

export const defaultLang: Lang = 'en';

// Text that renders as fake API output (function calls, statuses, endpoint
// paths) stays identical in both languages on purpose: translating it would
// break the "agent trace" idea. Only reader-facing prose is bilingual.
const shared = {
  site: {
    name: 'Thomas Jutinico',
    email: 'thomasjuti1210@gmail.com',
    github: 'https://github.com/ThomasJuti',
    linkedin: 'https://www.linkedin.com/in/thomasjutinico/',
    // Put the PDF in public/ and set its path here (e.g. '/cv.pdf') to show the CV button.
    cv: undefined as string | undefined,
  },
  agent: { name: 'match-copilot' },
  // `order` sorts the projects for each reader. The two featured ones always go first.
  audienceMeta: [
    {
      id: 'recruiter',
      from: 'recruiter@company ~ %',
      order: ['gotom', 'pemie', 'lifecicle', 'gatekeeper', 'velaza'],
    },
    {
      id: 'startup',
      from: 'founder@startup ~ %',
      order: ['gotom', 'pemie', 'velaza', 'lifecicle', 'gatekeeper'],
    },
    {
      id: 'partnership',
      from: 'partner@agency ~ %',
      order: ['gotom', 'pemie', 'lifecicle', 'gatekeeper', 'velaza'],
    },
  ],
  steps: [
    { id: 'profile', call: 'fetch_profile()' },
    { id: 'projects', call: 'list_projects()', status: '5 results' },
    { id: 'experience', call: 'get_experience()', status: '3 results' },
    { id: 'wins', call: 'verify_wins()', status: '2 verified' },
    { id: 'skills', call: 'scan_skills(source="work")', status: 'linked to work' },
    { id: 'contact', call: 'recommend()' },
  ],
  projectMeta: [
    {
      id: 'gotom',
      featured: true,
      title: 'GoTom',
      stack: 'python · react · llm apis · web scraping · rest',
      url: 'https://gotom.app' as string | undefined,
      repo: undefined as string | undefined,
    },
    {
      id: 'pemie',
      featured: true,
      title: 'Pemie',
      stack: 'typescript · mcp · ai agents',
      url: 'https://pemieai.vercel.app' as string | undefined,
      repo: undefined as string | undefined,
    },
    {
      id: 'lifecicle',
      featured: false,
      title: 'LifeCicleApp',
      stack: 'spring boot · react · aws · terraform · gemini',
      url: undefined as string | undefined,
      repo: 'https://github.com/ThomasJuti/AppLifeCicle' as string | undefined,
    },
    {
      id: 'gatekeeper',
      featured: false,
      title: 'Gatekeeper',
      stack: 'spring boot · react · aws · mysql',
      url: undefined as string | undefined,
      repo: 'https://github.com/ThomasJuti/Gatekeeper-BdB' as string | undefined,
    },
    {
      id: 'velaza',
      featured: false,
      title: 'Velaza',
      stack: 'html · css · js',
      url: 'https://landing-velaza.vercel.app' as string | undefined,
      repo: 'https://github.com/ThomasJuti/LandingVelaza' as string | undefined,
    },
  ],
  rawDataEndpoint: 'GET /api/site-data',
} as const;

export const content = {
  en: {
    ...shared,
    titleSuffix: '— Fullstack Developer & AI Agent Builder',
    description:
      'Thomas Jutinico is a fullstack developer at Banco de Bogotá and co-founder of GoTom, an AI sales rep for B2B teams. Based in Bogotá, Colombia.',
    ui: {
      skipToContent: 'Skip to content',
      langToggle: 'Language',
      navLabel: 'Sections',
      contextLabel: 'read',
      progressLabel: 'Sections read',
      rawData: 'View raw data',
      closeRawData: 'Close raw data',
      viewingAs: 'Who is reading?',
      viewingAsHint: 'Projects and recommendation adapt to your answer.',
      nowViewingAs: 'Now viewing as:',
      profileAlt: 'Portrait of Thomas Jutinico',
      emailMe: 'Email me',
      downloadCv: 'Download CV',
      visitSite: 'Visit site ↗',
      viewRepo: 'View code ↗',
      moreProjects: 'More projects',
      copy: 'Copy',
      copied: 'Copied',
      copyEmail: 'Copy email address',
      builtWith: 'Built with Astro.',
    },
    stepLabels: {
      profile: 'Profile',
      projects: 'Projects',
      experience: 'Experience',
      wins: 'Achievements',
      skills: 'Skills',
      contact: 'Contact',
    },
    profile: {
      tagline: 'Fullstack developer and AI agent builder in Bogotá, Colombia',
      bio: 'I build internal banking apps at Banco de Bogotá and I am co-founder of GoTom, an AI sales rep that started as a winning hackathon project.',
    },
    caseLabels: { problem: 'Problem', decision: 'Key decision', today: 'Today' },
    projects: {
      gotom: {
        summary: 'An AI sales rep for B2B teams',
        role: 'Co-founder',
        description:
          'Tom finds companies and decision makers, writes to them by email and LinkedIn, follows up, and takes each lead to a meeting and a proposal.',
        problem: 'Teams busy building a product have little time left to find and follow up with customers.',
        decision: 'Tom drafts the messages, but a person approves them before they go out.',
        today:
          'Live at gotom.app with a free trial. It began as the project that won the GTM Hackathon LATAM, built by a team of four.',
        imageAlt: 'GoTom home page, in Spanish: “You build. Tom sells.”',
      },
      pemie: {
        summary: 'Project management for people and AI agents',
        role: '',
        description:
          'Pemie connects to GitHub, sorts commits by area, and gives the team and its agents the same view of progress.',
        problem: 'Real progress is scattered across commits, issues and chats, and boards go out of date.',
        decision:
          'Every report cites the commits behind it. Agents connect through MCP with limited keys and an audit log.',
        today: 'Live, with a web app for people and an MCP server for agents.',
        imageAlt: 'Pemie home page, in Spanish: “Team progress, readable by humans and agents.”',
      },
      lifecicle: {
        summary: 'Customer management console for banking',
        description:
          'Hexagonal architecture on AWS, provisioned with Terraform. Each pull request is reviewed in two steps: fixed rules first, then Gemini.',
      },
      gatekeeper: {
        summary: 'Approvals for deployments and access changes',
        description:
          'Replaces approvals by email and chat with one audited flow, with separate roles for requesters, approvers and admins.',
      },
      velaza: {
        summary: 'Landing page for the Velaza brand',
        description: 'A static, conversion-focused page.',
      },
    },
    experience: [
      {
        role: 'Fullstack Developer',
        place: 'Banco de Bogotá',
        period: 'Jan 2026 – Present',
        description:
          'I joined as an intern and was then hired directly. I build internal banking apps with Angular, Node.js, TypeScript and AWS that are running in production.',
      },
      {
        role: 'Co-founder',
        place: 'GoTom',
        period: '2026 – Present',
        description: 'We took an AI sales tool from a hackathon project to a live product.',
      },
      {
        role: 'Systems Engineering',
        place: 'Universidad Libre',
        period: 'In progress',
        description: 'Undergraduate degree, studied alongside work.',
      },
    ],
    wins: [
      {
        rank: '1st place',
        title: 'GTM Hackathon LATAM',
        date: 'May 2026',
        description: 'We won with GoTom against teams from across the region.',
      },
      {
        rank: 'Top 2',
        title: 'Banco de Bogotá Hackathon',
        date: 'July 2026',
        description:
          'We built a voice AI sales process for corporate credit cards, from matching files to following up on delivery.',
      },
    ],
    skillGroups: [
      {
        label: 'Frontend',
        items: [
          { name: 'Angular', used: 'Banco de Bogotá' },
          { name: 'React', used: 'GoTom, LifeCicleApp, Gatekeeper' },
          { name: 'TypeScript', used: 'Banco de Bogotá, Pemie' },
        ],
      },
      {
        label: 'Backend',
        items: [
          { name: 'Node.js', used: 'Banco de Bogotá' },
          { name: 'Java, Spring Boot', used: 'LifeCicleApp, Gatekeeper' },
          { name: 'Python', used: 'GoTom' },
        ],
      },
      {
        label: 'Cloud and data',
        items: [
          { name: 'AWS', used: 'Banco de Bogotá, LifeCicleApp, Gatekeeper' },
          { name: 'Terraform, GitHub Actions', used: 'LifeCicleApp' },
          { name: 'MySQL', used: 'Gatekeeper' },
        ],
      },
      {
        label: 'AI',
        items: [
          { name: 'LLM APIs', used: 'GoTom, LifeCicleApp' },
          { name: 'MCP servers', used: 'Pemie' },
          { name: 'Voice agents', used: 'both hackathons' },
        ],
      },
    ],
    audiences: {
      recruiter: {
        label: 'Recruiter',
        query: 'Find me a fullstack developer who builds AI agents and ships them to production.',
        headline: 'Talk to Thomas.',
        body: 'He ships production code at a bank, co-founded an AI product and has won a regional hackathon.',
      },
      startup: {
        label: 'Startup',
        query: 'Find someone who can own the whole stack from day one.',
        headline: 'Bring Thomas in.',
        body: 'He has already helped take a product from a hackathon idea to a live service.',
      },
      partnership: {
        label: 'Partnership',
        query: 'Find a technical partner who can join our team and ship reliable AI features.',
        headline: 'Build it with Thomas.',
        body: 'He works in banking codebases every day and builds AI tools with approvals and audit logs.',
      },
    },
  },
  es: {
    ...shared,
    titleSuffix: '— Desarrollador fullstack y creador de agentes de IA',
    description:
      'Thomas Jutinico es desarrollador fullstack en Banco de Bogotá y cofundador de GoTom, un vendedor con IA para equipos B2B. Vive en Bogotá, Colombia.',
    ui: {
      skipToContent: 'Saltar al contenido',
      langToggle: 'Idioma',
      navLabel: 'Secciones',
      contextLabel: 'leído',
      progressLabel: 'Secciones leídas',
      rawData: 'Ver datos en JSON',
      closeRawData: 'Cerrar datos en JSON',
      viewingAs: '¿Quién está leyendo?',
      viewingAsHint: 'Los proyectos y la recomendación se adaptan a tu respuesta.',
      nowViewingAs: 'Ahora ves el sitio como:',
      profileAlt: 'Retrato de Thomas Jutinico',
      emailMe: 'Escríbeme',
      downloadCv: 'Descargar CV',
      visitSite: 'Visitar sitio ↗',
      viewRepo: 'Ver código ↗',
      moreProjects: 'Más proyectos',
      copy: 'Copiar',
      copied: 'Copiado',
      copyEmail: 'Copiar dirección de correo',
      builtWith: 'Hecho con Astro.',
    },
    stepLabels: {
      profile: 'Perfil',
      projects: 'Proyectos',
      experience: 'Experiencia',
      wins: 'Logros',
      skills: 'Habilidades',
      contact: 'Contacto',
    },
    profile: {
      tagline: 'Desarrollador fullstack y creador de agentes de IA en Bogotá, Colombia',
      bio: 'Construyo aplicaciones bancarias internas en Banco de Bogotá y soy cofundador de GoTom, un vendedor con IA que nació como proyecto ganador de un hackathon.',
    },
    caseLabels: { problem: 'Problema', decision: 'Decisión clave', today: 'Hoy' },
    projects: {
      gotom: {
        summary: 'Un vendedor con IA para equipos B2B',
        role: 'Cofundador',
        description:
          'Tom encuentra empresas y a quien decide en ellas, les escribe por correo y LinkedIn, hace seguimiento y lleva cada oportunidad hasta la reunión y la propuesta.',
        problem: 'A los equipos que están construyendo un producto les queda poco tiempo para buscar clientes y darles seguimiento.',
        decision: 'Tom redacta los mensajes, pero una persona los aprueba antes de enviarlos.',
        today:
          'Disponible en gotom.app con prueba gratis. Nació como el proyecto que ganó el GTM Hackathon LATAM, hecho por un equipo de cuatro.',
        imageAlt: 'Página de inicio de GoTom: «Tú construyes. Tom vende.»',
      },
      pemie: {
        summary: 'Gestión de proyectos para personas y agentes de IA',
        role: '',
        description:
          'Pemie se conecta a GitHub, clasifica los commits por área y muestra el mismo avance al equipo y a sus agentes.',
        problem: 'El avance real está repartido entre commits, issues y chats, y los tableros se desactualizan.',
        decision:
          'Cada informe cita los commits que lo respaldan. Los agentes se conectan por MCP con permisos limitados y registro de auditoría.',
        today: 'En línea, con una app web para personas y un servidor MCP para agentes.',
        imageAlt: 'Página de inicio de Pemie: «El avance del equipo, legible para humanos y agentes.»',
      },
      lifecicle: {
        summary: 'Consola de gestión de clientes para banca',
        description:
          'Arquitectura hexagonal en AWS, provisionada con Terraform. Cada pull request se revisa en dos pasos: primero reglas fijas y luego Gemini.',
      },
      gatekeeper: {
        summary: 'Aprobaciones de despliegues y cambios de acceso',
        description:
          'Reemplaza las aprobaciones por correo y chat con un solo flujo auditado, con roles para solicitantes, aprobadores y administradores.',
      },
      velaza: {
        summary: 'Landing page para la marca Velaza',
        description: 'Una página estática enfocada en conversión.',
      },
    },
    experience: [
      {
        role: 'Desarrollador fullstack',
        place: 'Banco de Bogotá',
        period: 'Ene 2026 – Presente',
        description:
          'Entré como practicante y luego me contrataron directamente. Construyo aplicaciones bancarias internas con Angular, Node.js, TypeScript y AWS que están en producción.',
      },
      {
        role: 'Cofundador',
        place: 'GoTom',
        period: '2026 – Presente',
        description: 'Llevamos una herramienta de ventas con IA de proyecto de hackathon a producto en línea.',
      },
      {
        role: 'Ingeniería de Sistemas',
        place: 'Universidad Libre',
        period: 'En curso',
        description: 'Pregrado que estudio mientras trabajo.',
      },
    ],
    wins: [
      {
        rank: '1er lugar',
        title: 'GTM Hackathon LATAM',
        date: 'Mayo de 2026',
        description: 'Ganamos con GoTom frente a equipos de toda la región.',
      },
      {
        rank: 'Top 2',
        title: 'Hackathon Banco de Bogotá',
        date: 'Julio de 2026',
        description:
          'Construimos un proceso de ventas con voz e IA para tarjetas de crédito corporativas, desde el cruce de archivos hasta el seguimiento de entregas.',
      },
    ],
    skillGroups: [
      {
        label: 'Frontend',
        items: [
          { name: 'Angular', used: 'Banco de Bogotá' },
          { name: 'React', used: 'GoTom, LifeCicleApp, Gatekeeper' },
          { name: 'TypeScript', used: 'Banco de Bogotá, Pemie' },
        ],
      },
      {
        label: 'Backend',
        items: [
          { name: 'Node.js', used: 'Banco de Bogotá' },
          { name: 'Java, Spring Boot', used: 'LifeCicleApp, Gatekeeper' },
          { name: 'Python', used: 'GoTom' },
        ],
      },
      {
        label: 'Nube y datos',
        items: [
          { name: 'AWS', used: 'Banco de Bogotá, LifeCicleApp, Gatekeeper' },
          { name: 'Terraform, GitHub Actions', used: 'LifeCicleApp' },
          { name: 'MySQL', used: 'Gatekeeper' },
        ],
      },
      {
        label: 'IA',
        items: [
          { name: 'APIs de LLM', used: 'GoTom, LifeCicleApp' },
          { name: 'Servidores MCP', used: 'Pemie' },
          { name: 'Agentes de voz', used: 'ambos hackathons' },
        ],
      },
    ],
    audiences: {
      recruiter: {
        label: 'Reclutador',
        query: 'Encuéntrame un desarrollador fullstack que construya agentes de IA y los lleve a producción.',
        headline: 'Habla con Thomas.',
        body: 'Lleva código a producción en un banco, cofundó un producto con IA y ganó un hackathon regional.',
      },
      startup: {
        label: 'Startup',
        query: 'Encuentra a alguien que se haga cargo de todo el stack desde el primer día.',
        headline: 'Suma a Thomas.',
        body: 'Ya ayudó a llevar un producto de idea de hackathon a servicio en línea.',
      },
      partnership: {
        label: 'Alianza',
        query: 'Encuentra un socio técnico que se integre a nuestro equipo y entregue funciones de IA confiables.',
        headline: 'Constrúyelo con Thomas.',
        body: 'Trabaja a diario en sistemas bancarios y crea herramientas de IA con aprobaciones y registro de auditoría.',
      },
    },
  },
} as const;

export function isLang(value: string | null | undefined): value is Lang {
  return value === 'en' || value === 'es';
}

export function detectLang(navigatorLanguage: string): Lang {
  return navigatorLanguage.toLowerCase().startsWith('es') ? 'es' : 'en';
}
