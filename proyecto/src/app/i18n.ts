import { IconName } from './icon/icons';

export type Lang = 'es' | 'en';
export type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'contact';

export const SECTION_IDS: SectionId[] = ['home', 'about', 'skills', 'projects', 'contact'];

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
    socialLabel: string;
    imageAlt: string;
    statsTitle: string;
    stats: { value: string; label: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    tabsLabel: string;
    tabs: { profile: string; journey: string; interests: string };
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
    competencies: { icon: IconName; title: string; description: string }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    lead: string;
    stackLabel: string;
    opensInNewTab: string;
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
    links: { home: 'Inicio', about: 'Sobre mí', skills: 'Habilidades', projects: 'Proyectos', contact: 'Contacto' },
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
    socialLabel: 'Encuéntrame en',
    imageAlt: 'Fotografía de Katheryn Guasca',
    statsTitle: 'En resumen',
    stats: [
      { value: '4', label: 'proyectos destacados' },
      { value: '1.º', label: 'Accenture Reinvention Hackathon' },
      { value: 'NASA', label: 'Global Nominee · Space Apps 2026' },
      { value: '3', label: 'idiomas: ES · EN · FR' }
    ]
  },
  about: {
    eyebrow: 'Perfil',
    title: 'Sobre mí',
    lead:
      'Soy Ingeniera de Sistemas de la Pontificia Universidad Javeriana (Bogotá). Trabajo en todo el ciclo de un producto: interfaces en Angular y React, APIs con Java y Spring Boot, apps Android en Kotlin, despliegue en la nube y paneles de analítica que ayudan a tomar decisiones. Actualmente trabajo en Accenture como Infrastructure Managed New Associate.',
    tabsLabel: 'Secciones de mi perfil',
    tabs: { profile: 'Perfil', journey: 'Trayectoria', interests: 'Intereses' },
    profile: [
      { label: 'Nombre', value: 'Katheryn Sofia Guasca' },
      { label: 'Profesión', value: 'Ingeniera de Sistemas · Pontificia Universidad Javeriana' },
      { label: 'Cargo actual', value: 'Infrastructure Managed New Associate · Accenture' },
      { label: 'Enfoque', value: 'Full-Stack & Cloud / Datos & BI' },
      { label: 'Ubicación', value: 'Bogotá, Colombia' },
      { label: 'Idiomas', value: 'Español (nativo) · Inglés (B2) · Francés (B2)' },
      {
        label: 'Objetivo',
        value:
          'Crear soluciones tecnológicas útiles y escalables, de la interfaz a la nube, que integren datos e inteligencia artificial para generar un impacto real.'
      }
    ],
    experienceTitle: 'Experiencia y reconocimientos',
    experience: [
      {
        year: 'Actualidad',
        title: 'Infrastructure Managed New Associate',
        place: 'Accenture'
      },
      {
        year: '2026',
        title: 'Global Nominee · NASA Space Apps Challenge',
        items: ['NISAR Hazard Watch: explorador web de evidencia radar NASA-ISRO sobre un globo 3D.']
      },
      {
        year: 'Hackathon',
        title: 'Ganadora · Accenture Reinvention Hackathon',
        items: ['KNET: plataforma inteligente para Summits con WebXR, gamificación y AI Concierge.']
      },
      {
        year: '2024 – Actualidad',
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
        year: 'Graduada',
        title: 'Ingeniería de Sistemas',
        place: 'Pontificia Universidad Javeriana · Trabajo de grado: VITA+ (PROSOFI)'
      },
      { year: '2021 – 2023', title: 'Técnico en Redes', place: 'Centro Andino de Estudios Técnicos' },
      { year: '2020 – 2022', title: 'Francés (B2)', place: 'Academia de Idiomas Smart' },
      { year: '2017 – 2020', title: 'Inglés (B2)', place: 'Instituto Colombo Americano' },
      { year: '2008 – 2022', title: 'Bachillerato académico', place: 'Colegio Bilingüe Ciudad Montes' }
    ],
    interests: [
      { icon: 'device-tv', label: 'Ver series' },
      { icon: 'bike', label: 'Montar bicicleta' },
      { icon: 'headphones', label: 'Escuchar música' },
      { icon: 'device-gamepad-2', label: 'Videojuegos' },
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
        icon: 'device-desktop',
        title: 'Frontend',
        items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite']
      },
      {
        icon: 'server',
        title: 'Backend',
        items: ['Java 17', 'Spring Boot', 'Spring Cloud Gateway', 'APIs REST', 'JWT', 'SSE']
      },
      {
        icon: 'device-mobile',
        title: 'Móvil',
        items: ['Kotlin', 'Android', 'Firebase', 'Google Maps API', 'Sensores del dispositivo']
      },
      {
        icon: 'cloud',
        title: 'Cloud & DevOps',
        items: ['Docker', 'Git & GitHub', 'Vercel', 'Railway', 'Modal', 'Supabase', 'Playwright']
      },
      {
        icon: 'chart-pie',
        title: 'Datos & BI',
        items: ['PostgreSQL', 'MySQL', 'Apache ECharts', 'Recharts', 'Segmentación K-means', 'Reportes PDF', 'R']
      },
      {
        icon: 'cube',
        title: '3D, XR & IA',
        items: ['WebGL', 'WebXR', 'Three.js', 'CesiumJS', 'Claude (LLM)', 'RAG']
      }
    ],
    competenciesTitle: 'Competencias',
    competencies: [
      {
        icon: 'users-group',
        title: 'Trabajo en equipo bajo presión',
        description: 'Experiencia en hackathons internacionales, entregando productos completos con equipos multidisciplinarios.'
      },
      {
        icon: 'book',
        title: 'Aprendizaje autónomo',
        description: 'Adopto rápido tecnologías nuevas (WebXR, CesiumJS, LLMs) y las aplico en proyectos reales.'
      },
      {
        icon: 'language',
        title: 'Comunicación multilingüe',
        description: 'Español nativo, inglés y francés B2 para colaborar en equipos internacionales.'
      },
      {
        icon: 'file-text',
        title: 'Documentación y colaboración',
        description: 'Microsoft 365 y herramientas de colaboración para documentar y presentar resultados con claridad.'
      }
    ]
  },
  projects: {
    eyebrow: 'Portafolio',
    title: 'Proyectos destacados',
    lead: 'Productos reales construidos en hackathons, en mi trabajo de grado y en desarrollo móvil.',
    stackLabel: 'Tecnologías',
    opensInNewTab: '(se abre en una pestaña nueva)',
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
        image: 'assets/looksoon-transparent.png',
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
    links: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', contact: 'Contact' },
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
    socialLabel: 'Find me on',
    imageAlt: 'Photo of Katheryn Guasca',
    statsTitle: 'At a glance',
    stats: [
      { value: '4', label: 'featured projects' },
      { value: '1st', label: 'Accenture Reinvention Hackathon' },
      { value: 'NASA', label: 'Global Nominee · Space Apps 2026' },
      { value: '3', label: 'languages: ES · EN · FR' }
    ]
  },
  about: {
    eyebrow: 'Profile',
    title: 'About me',
    lead:
      "I'm a Systems Engineer from Pontificia Universidad Javeriana (Bogotá). I work across the whole product lifecycle: Angular and React interfaces, Java and Spring Boot APIs, Android apps in Kotlin, cloud deployment and analytics dashboards that support decision-making. I currently work at Accenture as an Infrastructure Managed New Associate.",
    tabsLabel: 'Profile sections',
    tabs: { profile: 'Profile', journey: 'Journey', interests: 'Interests' },
    profile: [
      { label: 'Name', value: 'Katheryn Sofia Guasca' },
      { label: 'Profession', value: 'Systems Engineer · Pontificia Universidad Javeriana' },
      { label: 'Current role', value: 'Infrastructure Managed New Associate at Accenture' },
      { label: 'Focus', value: 'Full-Stack & Cloud / Data & BI' },
      { label: 'Location', value: 'Bogotá, Colombia' },
      { label: 'Languages', value: 'Spanish (native) · English (B2) · French (B2)' },
      {
        label: 'Goal',
        value:
          'To build useful, scalable technology solutions, from the interface to the cloud, that bring together data and artificial intelligence to create real impact.'
      }
    ],
    experienceTitle: 'Experience & recognition',
    experience: [
      {
        year: 'Present',
        title: 'Infrastructure Managed New Associate',
        place: 'Accenture'
      },
      {
        year: '2026',
        title: 'Global Nominee · NASA Space Apps Challenge',
        items: ['NISAR Hazard Watch: web explorer for NASA-ISRO radar evidence on a 3D globe.']
      },
      {
        year: 'Hackathon',
        title: 'Winner · Accenture Reinvention Hackathon',
        items: ['KNET: smart platform for Summits with WebXR, gamification and an AI Concierge.']
      },
      {
        year: '2024 – Present',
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
        year: 'Graduate',
        title: 'Systems Engineering',
        place: 'Pontificia Universidad Javeriana · Capstone: VITA+ (PROSOFI)'
      },
      { year: '2021 – 2023', title: 'Networking Technician', place: 'Centro Andino de Estudios Técnicos' },
      { year: '2020 – 2022', title: 'French (B2)', place: 'Academia de Idiomas Smart' },
      { year: '2017 – 2020', title: 'English (B2)', place: 'Instituto Colombo Americano' },
      { year: '2008 – 2022', title: 'High School', place: 'Colegio Bilingüe Ciudad Montes' }
    ],
    interests: [
      { icon: 'device-tv', label: 'Watching series' },
      { icon: 'bike', label: 'Cycling' },
      { icon: 'headphones', label: 'Music' },
      { icon: 'device-gamepad-2', label: 'Video games' },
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
        icon: 'device-desktop',
        title: 'Frontend',
        items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite']
      },
      {
        icon: 'server',
        title: 'Backend',
        items: ['Java 17', 'Spring Boot', 'Spring Cloud Gateway', 'REST APIs', 'JWT', 'SSE']
      },
      {
        icon: 'device-mobile',
        title: 'Mobile',
        items: ['Kotlin', 'Android', 'Firebase', 'Google Maps API', 'Device sensors']
      },
      {
        icon: 'cloud',
        title: 'Cloud & DevOps',
        items: ['Docker', 'Git & GitHub', 'Vercel', 'Railway', 'Modal', 'Supabase', 'Playwright']
      },
      {
        icon: 'chart-pie',
        title: 'Data & BI',
        items: ['PostgreSQL', 'MySQL', 'Apache ECharts', 'Recharts', 'K-means segmentation', 'PDF reporting', 'R']
      },
      {
        icon: 'cube',
        title: '3D, XR & AI',
        items: ['WebGL', 'WebXR', 'Three.js', 'CesiumJS', 'Claude (LLM)', 'RAG']
      }
    ],
    competenciesTitle: 'Strengths',
    competencies: [
      {
        icon: 'users-group',
        title: 'Teamwork under pressure',
        description: 'International hackathon experience, shipping complete products with multidisciplinary teams.'
      },
      {
        icon: 'book',
        title: 'Self-directed learning',
        description: 'I pick up new technologies quickly (WebXR, CesiumJS, LLMs) and apply them in real projects.'
      },
      {
        icon: 'language',
        title: 'Multilingual communication',
        description: 'Native Spanish, B2 English and French for working with international teams.'
      },
      {
        icon: 'file-text',
        title: 'Documentation & collaboration',
        description: 'Microsoft 365 and collaboration tools to document and present results clearly.'
      }
    ]
  },
  projects: {
    eyebrow: 'Portfolio',
    title: 'Featured projects',
    lead: 'Real products built at hackathons, in my capstone project and in mobile development.',
    stackLabel: 'Technologies',
    opensInNewTab: '(opens in a new tab)',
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
        image: 'assets/looksoon-transparent.png',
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
  footer: {
    tagline:
      'Systems Engineer · Full-Stack & Cloud / Data & BI · Infrastructure Managed New Associate at Accenture. I build digital products end to end and turn data into decisions.',
    navigation: 'Navigation',
    connect: 'Connect',
    rights: 'All rights reserved.',
    backToTop: 'Back to top'
  }
};

export const TEXTS: Record<Lang, Texts> = { es: ES, en: EN };
