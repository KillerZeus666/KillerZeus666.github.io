import { IconName } from './icon/icons';

export type Lang = 'es' | 'en';
export type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'certifications' | 'contact';

export const SECTION_IDS: SectionId[] = ['home', 'about', 'skills', 'projects', 'certifications', 'contact'];

export const LINKS = {
  github: 'https://github.com/KillerZeus666',
  email: 'katheryng2017@gmail.com',
  whatsapp: 'https://wa.me/573013442915'
};

export interface TimelineItem {
  year: string;
  title: string;
  place?: string;
  items?: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
  icon: IconName;
  primary?: boolean;
}

export interface Project {
  id: string;
  /** Logo del proyecto en src/assets (fondo transparente) */
  image: string;
  icon: IconName;
  title: string;
  subtitle?: string;
  badge: string;
  badgeIcon: IconName;
  description: string;
  stack: string[];
  links: ProjectLink[];
}

/** Insignia o certificación. La fecha es 'AAAA-MM' (se formatea según el idioma). */
export interface Certification {
  name: string;
  issuer: string;
  /** Logo oficial del emisor en src/assets/logos */
  logo: string;
  date?: string;
  credentialId?: string;
  skills?: string[];
}

export interface Texts {
  meta: { title: string; description: string; locale: string };
  nav: {
    links: Record<SectionId, string>;
    skip: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    primary: string;
  };
  hero: {
    greeting: string;
    name: string;
    role: string;
    currentLabel: string;
    currentRole: string;
    summary: string;
    ctaProjects: string;
    ctaContact: string;
    imageAlt: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    tabsLabel: string;
    tabs: { profile: string; journey: string; interests: string };
    card: { label: string; org: string; footer: string };
    profile: { label: string; value: string }[];
    experienceTitle: string;
    experience: TimelineItem[];
    educationTitle: string;
    education: TimelineItem[];
    interests: { icon: IconName; label: string }[];
  };
  skills: {
    eyebrow: string;
    title: string;
    lead: string;
    groups: { icon: IconName; title: string; items: string[] }[];
    competenciesTitle: string;
    competenciesLead: string;
    competencies: { icon: IconName; title: string; description: string; tags: string[] }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    lead: string;
    stackLabel: string;
    opensInNewTab: string;
    readMore: string;
    readLess: string;
    items: Project[];
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    formTitle: string;
    labels: { name: string; email: string; message: string };
    placeholders: { name: string; email: string; message: string };
    errors: { name: string; emailRequired: string; emailInvalid: string; message: string };
    submit: string;
    sending: string;
    success: string;
    failure: string;
    channelsTitle: string;
    cards: { icon: IconName; title: string; subtitle: string; href?: string; external?: boolean }[];
  };
  certifications: {
    eyebrow: string;
    title: string;
    lead: string;
    showAll: string;
    showLess: string;
    credentialId: string;
    skills: string;
    issuedBy: string;
    issued: string;
    noDate: string;
    months: string[];
  };
  footer: {
    tagline: string;
    navigation: string;
    connect: string;
    rights: string;
    backToTop: string;
  };
}

const ES: Texts = {
  meta: {
    title: 'Katheryn Guasca · Ingeniera de Sistemas · Full-Stack & Cloud / Datos & BI',
    description:
      'Portafolio de Katheryn Guasca, Ingeniera de Sistemas (Pontificia Universidad Javeriana) enfocada en Full-Stack & Cloud y Datos & BI. Actualmente Infrastructure Managed New Associate en Accenture. Ganadora del Accenture Reinvention Hackathon y Global Nominee del NASA Space Apps Challenge 2026.',
    locale: 'es_CO'
  },
  nav: {
    links: { home: 'Inicio', about: 'Sobre mí', skills: 'Habilidades', projects: 'Proyectos', certifications: 'Certificaciones', contact: 'Contacto' },
    skip: 'Saltar al contenido',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
    primary: 'Navegación principal'
  },
  hero: {
    greeting: 'Hola, soy',
    name: 'Katheryn Guasca',
    role: 'Ingeniera de Sistemas · Full-Stack & Cloud / Datos & BI',
    currentLabel: 'Actualmente',
    currentRole: 'Infrastructure Managed New Associate en Accenture',
    summary:
      'Diseño y construyo productos web y móviles de punta a punta, de la interfaz a la nube, y convierto datos en decisiones con analítica visual. Ganadora del Accenture Reinvention Hackathon y Global Nominee del NASA Space Apps Challenge 2026.',
    ctaProjects: 'Ver proyectos',
    ctaContact: 'Contáctame',
    imageAlt: 'Fotografía de Katheryn Guasca'
  },
  about: {
    eyebrow: 'Perfil',
    title: 'Sobre mí',
    lead:
      'Soy Ingeniera de Sistemas de la Pontificia Universidad Javeriana (Bogotá). Trabajo en todo el ciclo de un producto: interfaces en Angular y React, APIs con Java y Spring Boot, apps Android en Kotlin, despliegue en la nube y paneles de analítica que ayudan a tomar decisiones. Actualmente trabajo en Accenture como Infrastructure Managed New Associate.',
    tabsLabel: 'Secciones de mi perfil',
    tabs: { profile: 'Perfil', journey: 'Trayectoria', interests: 'Intereses' },
    card: { label: 'Perfil profesional', org: 'Accenture', footer: 'Ingeniería de Sistemas · Bogotá, Colombia' },
    profile: [
      { label: 'Nombre', value: 'Katheryn Sofia Guasca' },
      { label: 'Profesión', value: 'Ingeniera de Sistemas · Pontificia Universidad Javeriana' },
      { label: 'Cargo actual', value: 'Infrastructure Managed New Associate · Accenture' },
      { label: 'Enfoque', value: 'Full-Stack & Cloud / Datos & BI' },
      { label: 'Ubicación', value: 'Bogotá, Colombia' },
      { label: 'Idiomas', value: 'Español (nativo) · Inglés (C2, EF SET) · Francés (B2)' },
      {
        label: 'Objetivo',
        value:
          'Crear soluciones tecnológicas útiles y escalables, de la interfaz a la nube, que integren datos e inteligencia artificial para generar un impacto real.'
      }
    ],
    experienceTitle: 'Experiencia y reconocimientos',
    experience: [
      {
        year: 'Jul 2026 – Actualidad',
        title: 'Infrastructure Managed New Associate',
        place: 'Accenture'
      },
      {
        year: 'Nov 2026',
        title: 'Ganadora (1.er lugar) · Accenture Reinvention Hackathon',
        items: ['KNET: plataforma inteligente para Summits con WebXR, gamificación y AI Concierge.']
      },
      {
        year: 'Oct – Nov 2026',
        title: 'Global Nominee · NASA Space Apps Challenge',
        items: ['NISAR Hazard Watch: explorador web de evidencia radar NASA-ISRO sobre un globo 3D.']
      },
      {
        year: '2024 – 2025',
        title: 'Miembro · VCloud Javeriana',
        items: ['Computación en la nube.', 'Entornos virtualizados.']
      },
      {
        year: '2023 – 2024',
        title: 'Miembro · IEEE RAS Javeriana',
        items: ['Proyectos de robótica y automatización.', 'Investigación en sistemas autónomos.']
      }
    ],
    educationTitle: 'Formación académica',
    education: [
      {
        year: '2023 – 2027',
        title: 'Pregrado en Ingeniería de Sistemas',
        place: 'Pontificia Universidad Javeriana · Trabajo de grado: VITA+ (PROSOFI)'
      },
      { year: '2021 – 2023', title: 'Técnico en Redes', place: 'Centro Andino de Estudios Técnicos' },
      { year: '2020 – 2022', title: 'Francés (B2)', place: 'Academia de Idiomas Smart' },
      { year: '2017 – 2020', title: 'Inglés (B2)', place: 'Instituto Colombo Americano' },
      { year: '2008 – 2022', title: 'Bachillerato académico', place: 'Colegio Bilingüe Ciudad Montes' }
    ],
    interests: [
      { icon: 'movie', label: 'Ver series' },
      { icon: 'bike', label: 'Montar bicicleta' },
      { icon: 'music', label: 'Escuchar música' },
      { icon: 'device-gamepad', label: 'Videojuegos' },
      { icon: 'walk', label: 'Caminar' },
      { icon: 'ping-pong', label: 'Tenis de mesa' }
    ]
  },
  skills: {
    eyebrow: 'Stack',
    title: 'Habilidades',
    lead: 'Las tecnologías con las que construyo de punta a punta: interfaces, APIs, apps móviles, nube y analítica de datos.',
    groups: [
      {
        icon: 'app-window',
        title: 'Frontend',
        items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite']
      },
      {
        icon: 'server-2',
        title: 'Backend',
        items: ['Java 17', 'Spring Boot', 'Spring Cloud Gateway', 'APIs REST', 'JWT', 'SSE']
      },
      {
        icon: 'device-mobile-code',
        title: 'Móvil',
        items: ['Kotlin', 'Android', 'Firebase', 'Google Maps API', 'Sensores del dispositivo']
      },
      {
        icon: 'cloud-computing',
        title: 'Cloud & DevOps',
        items: ['Docker', 'Git & GitHub', 'Vercel', 'Railway', 'Modal', 'Supabase', 'Playwright']
      },
      {
        icon: 'chart-dots-3',
        title: 'Datos & BI',
        items: ['PostgreSQL', 'MySQL', 'Apache ECharts', 'Recharts', 'Segmentación K-means', 'Reportes PDF', 'R']
      },
      {
        icon: 'augmented-reality',
        title: '3D, XR & IA',
        items: ['WebGL', 'WebXR', 'Three.js', 'CesiumJS', 'Claude (LLM)', 'RAG']
      }
    ],
    competenciesTitle: 'Competencias',
    competenciesLead: 'Lo que aporto a un equipo, más allá del stack.',
    competencies: [
      {
        icon: 'server-cog',
        title: 'Infraestructura y operación cloud',
        description:
          'Operación de infraestructura gestionada en Accenture: monitoreo, soporte y mejora continua de servicios, con bases en Linux (Red Hat), automatización con Ansible y AWS.',
        tags: ['Linux', 'Ansible', 'AWS', 'ITSM']
      },
      {
        icon: 'stack-2',
        title: 'Desarrollo full-stack de punta a punta',
        description:
          'Del diseño de la interfaz a la API y el despliegue: Angular y React, servicios con Java y Spring Boot, apps Android en Kotlin y entrega continua en la nube.',
        tags: ['Angular', 'Spring Boot', 'Kotlin', 'CI/CD']
      },
      {
        icon: 'chart-arrows',
        title: 'Datos y analítica para decidir',
        description:
          'Modelado en SQL, segmentación con K-means, tableros interactivos y reportes automáticos que convierten datos operativos en decisiones claras.',
        tags: ['SQL', 'ECharts', 'K-means', 'BI']
      },
      {
        icon: 'users-group',
        title: 'Colaboración y comunicación',
        description:
          'Ganadora y nominada global en hackathons internacionales: trabajo bajo presión en equipos multidisciplinarios y comunicación en español, inglés (C2) y francés (B2).',
        tags: ['Hackathons', 'Trabajo en equipo', 'ES · EN · FR']
      }
    ]
  },
  projects: {
    eyebrow: 'Portafolio',
    title: 'Proyectos destacados',
    lead: 'Productos reales construidos en hackathons, en mi trabajo de grado y en desarrollo móvil.',
    stackLabel: 'Tecnologías',
    opensInNewTab: '(se abre en una pestaña nueva)',
    readMore: 'Leer más',
    readLess: 'Leer menos',
    items: [
      {
        id: 'knet',
        image: 'assets/knet.png',
        icon: 'topology-star-3',
        title: 'KNET',
        subtitle: 'Knowledge Network & Event Technology',
        badge: 'Ganador · Accenture Reinvention Hackathon',
        badgeIcon: 'trophy',
        description:
          'Plataforma inteligente para Summits y eventos tecnológicos que convierte charlas y networking en un ciclo continuo (Evento → Insight → Conexión → Acción). Incluye landing 3D en WebGL guiada por scroll, recinto virtual 3D con WebXR (VR/AR), check-in por QR dinámico y NFC, gamificación con XP, grafo de conexiones, AI Concierge con Claude (LLM + RAG) y un dossier post-Summit descargable en PDF con plan de 30 días.',
        stack: ['React 19', 'Vite', 'Tailwind CSS', 'WebGL / WebXR', 'JWT', 'SSE', 'Claude AI', 'Playwright'],
        links: [
          { label: 'Demo', url: 'https://knet-frontend.vercel.app', icon: 'external-link', primary: true },
          { label: 'Frontend', url: 'https://github.com/KNET-Team-Acc/knet-frontend', icon: 'brand-github' },
          { label: 'Backend', url: 'https://github.com/KNET-Team-Acc/knet-backend', icon: 'brand-github' }
        ]
      },
      {
        id: 'nisar',
        image: 'assets/nova.jpg',
        icon: 'satellite',
        title: 'NISAR Hazard Watch',
        badge: 'Global Nominee · NASA Space Apps Challenge 2026',
        badgeIcon: 'award',
        description:
          'Explorador web de evidencia radar (banda L de NASA-ISRO NISAR) que detecta cambios en la superficie terrestre a través de nubes y de noche, y los contrasta con imágenes ópticas satelitales. Permite analizar casos medidos (inundaciones, sismos InSAR, incendios forestales, deforestación y deslizamientos), ejecutar consultas en vivo sobre un globo 3D con más de 16.600 marcos orbitales, recorrer historias guiadas y consultar resultados con el asistente Nova (Claude).',
        stack: ['TypeScript', 'React', 'CesiumJS', 'Three.js', 'Recharts', 'Zod', 'Railway', 'Modal', 'NASA NISAR / FIRMS APIs'],
        links: [
          { label: 'Demo', url: 'https://nova-frontier-frontend.vercel.app', icon: 'external-link', primary: true },
          { label: 'Frontend', url: 'https://github.com/NASA-NOVA-FRONTIER/nova-frontier-frontend', icon: 'brand-github' },
          { label: 'Backend', url: 'https://github.com/NASA-NOVA-FRONTIER/nova-frontier-backend', icon: 'brand-github' },
          { label: 'Modelo', url: 'https://github.com/NASA-NOVA-FRONTIER/nova-frontier-model', icon: 'brand-github' }
        ]
      },
      {
        id: 'vita',
        image: 'assets/vita-transparent.png',
        icon: 'heart-handshake',
        title: 'VITA+',
        subtitle: 'Plataforma web de gestión y analítica para personas mayores',
        badge: 'Trabajo de grado · Pontificia Universidad Javeriana (PROSOFI)',
        badgeIcon: 'school',
        description:
          'Plataforma web que fortalece la gestión de información y el seguimiento integral en organizaciones que asisten a personas mayores en la UPL Entrenubes (Usme, Bogotá). Integra paneles por rol, alertas, autenticación OTP por SMS, validación de correos, analítica visual, segmentación de perfiles con K-means y generación automática de reportes en PDF.',
        stack: ['Angular 22', 'TypeScript', 'Apache ECharts', 'Java 17', 'Spring Boot 4', 'Spring Cloud Gateway', 'JWT', 'PostgreSQL (Supabase)', 'TextBee', 'Hunter API'],
        links: [
          { label: 'Demo', url: 'https://vita-plus.app', icon: 'external-link', primary: true },
          { label: 'Frontend', url: 'https://github.com/JuanDGarridoR/Proyecto-de-grado', icon: 'brand-github' },
          { label: 'Backend', url: 'https://github.com/JuanDGarridoR/Proyecto-de-grado', icon: 'brand-github' }
        ]
      },
      {
        id: 'looksoon',
        image: 'assets/looksoon-icon.png',
        icon: 'music',
        title: 'Looksoon',
        subtitle: 'Red social y gestión de eventos musicales',
        badge: 'Desarrollo móvil · Android & Cloud',
        badgeIcon: 'device-mobile',
        description:
          'Aplicación nativa para Android que conecta artistas, fans, locales y curadores. Incluye autenticación con roles diferenciados, feed interactivo de obras, gestión de convocatorias y reservas de eventos, mensajería en tiempo real, notificaciones push, rutas dinámicas y geolocalización en mapas, integración con sensores del dispositivo (acelerómetro, magnetómetro/giroscopio, GPS, luz) y consumo de APIs REST (Audius y validación QR).',
        stack: ['Kotlin', 'Android Studio', 'Firebase (Auth, Firestore, Cloud Messaging)', 'Google Maps & Directions API', 'REST / Kotlinx Serialization'],
        links: [
          { label: 'Código', url: 'https://github.com/PUJ-ICM-4013/Looksoon', icon: 'brand-github', primary: true }
        ]
      }
    ]
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Hablemos',
    lead: 'Cuéntame sobre tu proyecto, vacante o idea. Te responderé lo antes posible.',
    formTitle: 'Envíame un mensaje',
    labels: { name: 'Nombre', email: 'Correo electrónico', message: 'Mensaje' },
    placeholders: { name: 'Tu nombre', email: 'tu@correo.com', message: '¿En qué puedo ayudarte?' },
    errors: {
      name: 'Escribe tu nombre.',
      emailRequired: 'Escribe tu correo electrónico.',
      emailInvalid: 'Ingresa un correo válido, por ejemplo nombre@dominio.com.',
      message: 'Escribe un mensaje de al menos 10 caracteres.'
    },
    submit: 'Enviar mensaje',
    sending: 'Enviando…',
    success: '¡Gracias! Tu mensaje fue enviado. Te responderé pronto.',
    failure: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme a katheryng2017@gmail.com.',
    channelsTitle: 'Otros canales',
    cards: [
      { icon: 'brand-github', title: 'GitHub', subtitle: 'Explora mi código', href: LINKS.github, external: true },
      { icon: 'mail', title: 'Correo', subtitle: LINKS.email, href: 'mailto:' + LINKS.email },
      { icon: 'brand-whatsapp', title: 'WhatsApp', subtitle: 'Escríbeme por WhatsApp', href: LINKS.whatsapp, external: true },
      { icon: 'map-pin', title: 'Ubicación', subtitle: 'Bogotá, Colombia' }
    ]
  },
  certifications: {
    eyebrow: 'Credenciales',
    title: 'Insignias y certificaciones',
    lead: 'Formación continua en cloud, infraestructura, inteligencia artificial, SAP y datos, validada por las entidades emisoras.',
    showAll: 'Ver todas las certificaciones',
    showLess: 'Ver menos',
    credentialId: 'ID de credencial',
    skills: 'Aptitudes',
    issuedBy: 'Emitida por',
    issued: 'Fecha de emisión',
    noDate: 'Sin fecha',
    months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
  },
  footer: {
    tagline:
      'Ingeniera de Sistemas · Full-Stack & Cloud / Datos & BI · Infrastructure Managed New Associate en Accenture. Construyo productos digitales de punta a punta y convierto datos en decisiones.',
    navigation: 'Navegación',
    connect: 'Conecta conmigo',
    rights: 'Todos los derechos reservados.',
    backToTop: 'Volver arriba'
  }
};

const EN: Texts = {
  meta: {
    title: 'Katheryn Guasca · Systems Engineer · Full-Stack & Cloud / Data & BI',
    description:
      'Portfolio of Katheryn Guasca, Systems Engineer (Pontificia Universidad Javeriana) focused on Full-Stack & Cloud and Data & BI. Currently Infrastructure Managed New Associate at Accenture. Winner of the Accenture Reinvention Hackathon and Global Nominee at NASA Space Apps Challenge 2026.',
    locale: 'en_US'
  },
  nav: {
    links: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', certifications: 'Certifications', contact: 'Contact' },
    skip: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    primary: 'Main navigation'
  },
  hero: {
    greeting: "Hi, I'm",
    name: 'Katheryn Guasca',
    role: 'Systems Engineer · Full-Stack & Cloud / Data & BI',
    currentLabel: 'Currently',
    currentRole: 'Infrastructure Managed New Associate at Accenture',
    summary:
      'I design and build web and mobile products end to end, from the interface to the cloud, and turn data into decisions through visual analytics. Winner of the Accenture Reinvention Hackathon and Global Nominee at NASA Space Apps Challenge 2026.',
    ctaProjects: 'View projects',
    ctaContact: 'Contact me',
    imageAlt: 'Photo of Katheryn Guasca'
  },
  about: {
    eyebrow: 'Profile',
    title: 'About me',
    lead:
      "I'm a Systems Engineer from Pontificia Universidad Javeriana (Bogotá). I work across the whole product lifecycle: Angular and React interfaces, Java and Spring Boot APIs, Android apps in Kotlin, cloud deployment and analytics dashboards that support decision-making. I currently work at Accenture as an Infrastructure Managed New Associate.",
    tabsLabel: 'Profile sections',
    tabs: { profile: 'Profile', journey: 'Journey', interests: 'Interests' },
    card: { label: 'Professional profile', org: 'Accenture', footer: 'Systems Engineering · Bogotá, Colombia' },
    profile: [
      { label: 'Name', value: 'Katheryn Sofia Guasca' },
      { label: 'Profession', value: 'Systems Engineer · Pontificia Universidad Javeriana' },
      { label: 'Current role', value: 'Infrastructure Managed New Associate at Accenture' },
      { label: 'Focus', value: 'Full-Stack & Cloud / Data & BI' },
      { label: 'Location', value: 'Bogotá, Colombia' },
      { label: 'Languages', value: 'Spanish (native) · English (C2, EF SET) · French (B2)' },
      {
        label: 'Goal',
        value:
          'To build useful, scalable technology solutions, from the interface to the cloud, that bring together data and artificial intelligence to create real impact.'
      }
    ],
    experienceTitle: 'Experience & recognition',
    experience: [
      {
        year: 'Jul 2026 – Present',
        title: 'Infrastructure Managed New Associate',
        place: 'Accenture'
      },
      {
        year: 'Nov 2026',
        title: 'Winner (1st place) · Accenture Reinvention Hackathon',
        items: ['KNET: smart platform for Summits with WebXR, gamification and an AI Concierge.']
      },
      {
        year: 'Oct – Nov 2026',
        title: 'Global Nominee · NASA Space Apps Challenge',
        items: ['NISAR Hazard Watch: web explorer for NASA-ISRO radar evidence on a 3D globe.']
      },
      {
        year: '2024 – 2025',
        title: 'Member · VCloud Javeriana',
        items: ['Cloud computing.', 'Virtualized environments.']
      },
      {
        year: '2023 – 2024',
        title: 'Member · IEEE RAS Javeriana',
        items: ['Robotics and automation projects.', 'Research on autonomous systems.']
      }
    ],
    educationTitle: 'Education',
    education: [
      {
        year: '2023 – 2027',
        title: 'B.Sc. in Systems Engineering',
        place: 'Pontificia Universidad Javeriana · Capstone: VITA+ (PROSOFI)'
      },
      { year: '2021 – 2023', title: 'Networking Technician', place: 'Centro Andino de Estudios Técnicos' },
      { year: '2020 – 2022', title: 'French (B2)', place: 'Academia de Idiomas Smart' },
      { year: '2017 – 2020', title: 'English (B2)', place: 'Instituto Colombo Americano' },
      { year: '2008 – 2022', title: 'High School', place: 'Colegio Bilingüe Ciudad Montes' }
    ],
    interests: [
      { icon: 'movie', label: 'Watching series' },
      { icon: 'bike', label: 'Cycling' },
      { icon: 'music', label: 'Music' },
      { icon: 'device-gamepad', label: 'Video games' },
      { icon: 'walk', label: 'Walking' },
      { icon: 'ping-pong', label: 'Table tennis' }
    ]
  },
  skills: {
    eyebrow: 'Stack',
    title: 'Skills',
    lead: 'The technologies I use to build end to end: interfaces, APIs, mobile apps, cloud and data analytics.',
    groups: [
      {
        icon: 'app-window',
        title: 'Frontend',
        items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite']
      },
      {
        icon: 'server-2',
        title: 'Backend',
        items: ['Java 17', 'Spring Boot', 'Spring Cloud Gateway', 'REST APIs', 'JWT', 'SSE']
      },
      {
        icon: 'device-mobile-code',
        title: 'Mobile',
        items: ['Kotlin', 'Android', 'Firebase', 'Google Maps API', 'Device sensors']
      },
      {
        icon: 'cloud-computing',
        title: 'Cloud & DevOps',
        items: ['Docker', 'Git & GitHub', 'Vercel', 'Railway', 'Modal', 'Supabase', 'Playwright']
      },
      {
        icon: 'chart-dots-3',
        title: 'Data & BI',
        items: ['PostgreSQL', 'MySQL', 'Apache ECharts', 'Recharts', 'K-means segmentation', 'PDF reporting', 'R']
      },
      {
        icon: 'augmented-reality',
        title: '3D, XR & AI',
        items: ['WebGL', 'WebXR', 'Three.js', 'CesiumJS', 'Claude (LLM)', 'RAG']
      }
    ],
    competenciesTitle: 'Core competencies',
    competenciesLead: 'What I bring to a team, beyond the stack.',
    competencies: [
      {
        icon: 'server-cog',
        title: 'Cloud infrastructure & operations',
        description:
          'Managed infrastructure operations at Accenture: monitoring, support and continuous improvement of services, grounded in Linux (Red Hat), Ansible automation and AWS.',
        tags: ['Linux', 'Ansible', 'AWS', 'ITSM']
      },
      {
        icon: 'stack-2',
        title: 'End-to-end full-stack development',
        description:
          'From interface design to API and deployment: Angular and React, Java and Spring Boot services, Android apps in Kotlin and continuous delivery to the cloud.',
        tags: ['Angular', 'Spring Boot', 'Kotlin', 'CI/CD']
      },
      {
        icon: 'chart-arrows',
        title: 'Data & analytics for decisions',
        description:
          'SQL modeling, K-means segmentation, interactive dashboards and automated reports that turn operational data into clear decisions.',
        tags: ['SQL', 'ECharts', 'K-means', 'BI']
      },
      {
        icon: 'users-group',
        title: 'Collaboration & communication',
        description:
          'Winner and global nominee at international hackathons: delivering under pressure in multidisciplinary teams, communicating in Spanish, English (C2) and French (B2).',
        tags: ['Hackathons', 'Teamwork', 'ES · EN · FR']
      }
    ]
  },
  projects: {
    eyebrow: 'Portfolio',
    title: 'Featured projects',
    lead: 'Real products built at hackathons, in my capstone project and in mobile development.',
    stackLabel: 'Technologies',
    opensInNewTab: '(opens in a new tab)',
    readMore: 'Read more',
    readLess: 'Show less',
    items: [
      {
        id: 'knet',
        image: 'assets/knet.png',
        icon: 'topology-star-3',
        title: 'KNET',
        subtitle: 'Knowledge Network & Event Technology',
        badge: 'Winner · Accenture Reinvention Hackathon',
        badgeIcon: 'trophy',
        description:
          'Smart platform for Summits and tech events that turns talks and networking into a continuous loop (Event → Insight → Connection → Action). It includes a scroll-driven 3D WebGL landing page, a 3D virtual venue with WebXR (VR/AR), dynamic QR and NFC check-in, XP gamification, a connections graph, an AI Concierge powered by Claude (LLM + RAG) and a downloadable post-Summit PDF dossier with a 30-day plan.',
        stack: ['React 19', 'Vite', 'Tailwind CSS', 'WebGL / WebXR', 'JWT', 'SSE', 'Claude AI', 'Playwright'],
        links: [
          { label: 'Demo', url: 'https://knet-frontend.vercel.app', icon: 'external-link', primary: true },
          { label: 'Frontend', url: 'https://github.com/KNET-Team-Acc/knet-frontend', icon: 'brand-github' },
          { label: 'Backend', url: 'https://github.com/KNET-Team-Acc/knet-backend', icon: 'brand-github' }
        ]
      },
      {
        id: 'nisar',
        image: 'assets/nova.jpg',
        icon: 'satellite',
        title: 'NISAR Hazard Watch',
        badge: 'Global Nominee · NASA Space Apps Challenge 2026',
        badgeIcon: 'award',
        description:
          'Web explorer for radar evidence (NASA-ISRO NISAR L-band) that detects changes on the Earth’s surface through clouds and at night, and compares them with optical satellite imagery. Users can analyze measured cases (floods, InSAR earthquakes, wildfires, deforestation and landslides), run live queries on a 3D globe with more than 16,600 orbital frames, follow guided stories and explore results with the Nova assistant (Claude).',
        stack: ['TypeScript', 'React', 'CesiumJS', 'Three.js', 'Recharts', 'Zod', 'Railway', 'Modal', 'NASA NISAR / FIRMS APIs'],
        links: [
          { label: 'Demo', url: 'https://nova-frontier-frontend.vercel.app', icon: 'external-link', primary: true },
          { label: 'Frontend', url: 'https://github.com/NASA-NOVA-FRONTIER/nova-frontier-frontend', icon: 'brand-github' },
          { label: 'Backend', url: 'https://github.com/NASA-NOVA-FRONTIER/nova-frontier-backend', icon: 'brand-github' },
          { label: 'Model', url: 'https://github.com/NASA-NOVA-FRONTIER/nova-frontier-model', icon: 'brand-github' }
        ]
      },
      {
        id: 'vita',
        image: 'assets/vita-transparent.png',
        icon: 'heart-handshake',
        title: 'VITA+',
        subtitle: 'Management and analytics web platform for older adults',
        badge: 'Capstone project · Pontificia Universidad Javeriana (PROSOFI)',
        badgeIcon: 'school',
        description:
          'Web platform that strengthens information management and comprehensive follow-up in organizations that support older adults in the UPL Entrenubes area (Usme, Bogotá). It combines role-based dashboards, alerts, SMS OTP authentication, email validation, visual analytics, K-means profile segmentation and automatic PDF reporting.',
        stack: ['Angular 22', 'TypeScript', 'Apache ECharts', 'Java 17', 'Spring Boot 4', 'Spring Cloud Gateway', 'JWT', 'PostgreSQL (Supabase)', 'TextBee', 'Hunter API'],
        links: [
          { label: 'Demo', url: 'https://vita-plus.app', icon: 'external-link', primary: true },
          { label: 'Frontend', url: 'https://github.com/JuanDGarridoR/Proyecto-de-grado', icon: 'brand-github' },
          { label: 'Backend', url: 'https://github.com/JuanDGarridoR/Proyecto-de-grado', icon: 'brand-github' }
        ]
      },
      {
        id: 'looksoon',
        image: 'assets/looksoon-icon.png',
        icon: 'music',
        title: 'Looksoon',
        subtitle: 'Social network and music event management',
        badge: 'Mobile development · Android & Cloud',
        badgeIcon: 'device-mobile',
        description:
          'Native Android app that connects artists, fans, venues and curators. It features role-based authentication, an interactive feed of works, open calls and event bookings, real-time messaging, push notifications, dynamic routes and map geolocation, device sensor integration (accelerometer, magnetometer/gyroscope, GPS, light) and REST API consumption (Audius and QR validation).',
        stack: ['Kotlin', 'Android Studio', 'Firebase (Auth, Firestore, Cloud Messaging)', 'Google Maps & Directions API', 'REST / Kotlinx Serialization'],
        links: [
          { label: 'Code', url: 'https://github.com/PUJ-ICM-4013/Looksoon', icon: 'brand-github', primary: true }
        ]
      }
    ]
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's talk",
    lead: "Tell me about your project, role or idea. I'll get back to you as soon as possible.",
    formTitle: 'Send me a message',
    labels: { name: 'Name', email: 'Email', message: 'Message' },
    placeholders: { name: 'Your name', email: 'you@email.com', message: 'How can I help you?' },
    errors: {
      name: 'Please enter your name.',
      emailRequired: 'Please enter your email.',
      emailInvalid: 'Enter a valid email, for example name@domain.com.',
      message: 'Please write a message of at least 10 characters.'
    },
    submit: 'Send message',
    sending: 'Sending…',
    success: "Thank you! Your message was sent. I'll reply soon.",
    failure: 'The message could not be sent. Please try again or email me at katheryng2017@gmail.com.',
    channelsTitle: 'Other channels',
    cards: [
      { icon: 'brand-github', title: 'GitHub', subtitle: 'Explore my code', href: LINKS.github, external: true },
      { icon: 'mail', title: 'Email', subtitle: LINKS.email, href: 'mailto:' + LINKS.email },
      { icon: 'brand-whatsapp', title: 'WhatsApp', subtitle: 'Message me on WhatsApp', href: LINKS.whatsapp, external: true },
      { icon: 'map-pin', title: 'Location', subtitle: 'Bogotá, Colombia' }
    ]
  },
  certifications: {
    eyebrow: 'Credentials',
    title: 'Badges & certifications',
    lead: 'Continuous learning in cloud, infrastructure, artificial intelligence, SAP and data, verified by the issuing organizations.',
    showAll: 'Show all certifications',
    showLess: 'Show less',
    credentialId: 'Credential ID',
    skills: 'Skills',
    issuedBy: 'Issued by',
    issued: 'Issue date',
    noDate: 'No date',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  },
  footer: {
    tagline:
      'Systems Engineer · Full-Stack & Cloud / Data & BI · Infrastructure Managed New Associate at Accenture. I build digital products end to end and turn data into decisions.',
    navigation: 'Navigation',
    connect: 'Connect',
    rights: 'All rights reserved.',
    backToTop: 'Back to top'
  }
};

/** Ordenadas de la más reciente a la más antigua. */
export const CERTIFICATIONS: Certification[] = [
  { name: 'Ansible Basics: Automation Technical Overview', issuer: 'Red Hat', logo: 'assets/logos/redhat.svg', date: '2026-12', skills: ['Ansible'] },
  { name: 'Claude Academy: Introduction to Model Context Protocol', issuer: 'Anthropic', logo: 'assets/logos/anthropic.svg', date: '2026-11', credentialId: '52307a9a4dad7596290f3d433e91e6e1' },
  { name: 'Claude Academy: Claude Code 101', issuer: 'Anthropic', logo: 'assets/logos/anthropic.svg', date: '2026-09', credentialId: 'd8d6937c9693ca426a8607421db3a3f0' },
  { name: 'Cloud Practitioner - AWS SimuLearn', issuer: 'Amazon Web Services (AWS)', logo: 'assets/logos/aws.svg', date: '2026-09', skills: ['Amazon Web Services (AWS)', 'Cloud Computing'] },
  { name: 'SAP ABAP RESTFUL INICIACIÓN', issuer: 'SAP', logo: 'assets/logos/sap.svg', date: '2026-04', credentialId: 'b49b2443-8f3e-49ab-ac2a-037a82a98df1', skills: ['RESTful WebServices', 'ABAP'] },
  { name: 'Getting your first bitcoins', issuer: 'Plan B Networks', logo: 'assets/logos/planb.svg', date: '2026-03', credentialId: 'BTC102', skills: ['Bitcoin wallets', 'Blockchain'] },
  { name: 'The Bitcoin Journey', issuer: 'Plan B Networks', logo: 'assets/logos/planb.svg', date: '2026-03', credentialId: 'BTC101', skills: ['Digital Wallets', 'Bitcoin Fundamentals'] },
  { name: 'SAP Conceptos e Iniciación', issuer: 'Logali Group', logo: 'assets/logos/logali.png', date: '2025-06', credentialId: '684b6060-0368-4315-a51b-2df16c3dcfbb' },
  { name: 'Introduction to Cloud', issuer: 'IBM SkillsBuild', logo: 'assets/logos/ibm.svg', date: '2025-06', credentialId: 'be817c47a7c64f119a0c920d627af919', skills: ['Networking', 'Artificial Intelligence (AI)'] },
  { name: 'Red Hat System Administration I (RH124 - RHA) - Ver. 9.3', issuer: 'Red Hat', logo: 'assets/logos/redhat.svg', date: '2025-05' },
  { name: 'Data Fundamentals', issuer: 'IBM', logo: 'assets/logos/ibm.svg', date: '2025-01', skills: ['Networking', 'Artificial Intelligence (AI)'] },
  { name: 'Introduction to Cybersecurity', issuer: 'Cisco', logo: 'assets/logos/cisco.svg', date: '2024-12', skills: ['Networking', 'Artificial Intelligence (AI)'] },
  { name: 'Explore Emerging Tech', issuer: 'IBM', logo: 'assets/logos/ibm.svg', date: '2024-11', skills: ['Networking', 'Artificial Intelligence (AI)'] },
  { name: 'EF SET English Certificate (C2 Proficient)', issuer: 'EF SET', logo: 'assets/logos/efset.svg' }
];

export const TEXTS: Record<Lang, Texts> = { es: ES, en: EN };
