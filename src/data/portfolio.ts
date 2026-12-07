/**
 * CONTENIDO DEL PORTFOLIO
 * -----------------------
 * Todos los textos de la página salen de este archivo.
 * Buscá "TODO" para ver los datos que faltan completar o confirmar.
 * Los TODO son comentarios: no se muestran en la página.
 */

export const PERSONAL = {
  name: "Diego Andrés Pizarro",
  shortName: "Diego",
  role: "Desarrollador Full Stack",
  stack: "React, Next.js y Node.js",
  location: "Baradero, Buenos Aires, Argentina",
  email: "diego.pizarro1986@gmail.com",
  github: "https://github.com/diegoandrespizarro",
  linkedin: "https://www.linkedin.com/in/diegoandrespizarro/",
  whatsapp: "https://wa.me/5493329616216",
  whatsappLabel: "+54 9 3329 61-6216",
  // Para actualizar el CV, reemplazá este archivo manteniendo el mismo nombre
  // (el botón se oculta solo si el archivo no existe).
  cv: "/cv/CV Diego Pizarro - Full Stack Developer.pdf",
  photo: "/FotoPerfil.jpeg",
}

export const SEO = {
  title: "Diego Andrés Pizarro | Desarrollador Full Stack (React, Next.js, Node.js)",
  description:
    "Desarrollador Full Stack con 7 años de experiencia creando sistemas web para el sector público y clientes privados. React, Next.js y Node.js. Disponible para trabajo remoto.",
  // Imagen para compartir en LinkedIn/WhatsApp: public/og-image.png (1200×630).
  // Mientras no exista, se usa la foto de perfil.
  ogImage: "/og-image.png",
}

export interface ExperienceEntry {
  title: string
  company: string
  date: string
  description: string
  highlights?: string[]
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    title: "Desarrollador web",
    company: "Municipalidad de Baradero",
    date: "Dic. 2019 — Actualidad · Baradero",
    description: "Desarrollo y mantenimiento de los sistemas de las distintas áreas del municipio.",
    highlights: [
      "Gobierno Abierto: plataforma pública de transparencia (Next.js + Tailwind CSS).",
      "Sistema de venta de pasajes online y por ventanilla, con pagos vía Provincia NET (en fase final).",
      "Envío masivo de facturas de servicios por correo electrónico, automatizado con Python.",
      "Automatización de trámites administrativos mediante herramientas internas.",
      "Mantenimiento de bases de datos y soporte técnico de los sistemas.",
      "Trabajo con Git/GitHub, documentación y metodologías ágiles.",
    ],
  },
  {
    title: "Desarrollador web freelance",
    company: "Fiverr y clientes directos",
    date: "Ago. 2022 — Actualidad · Remoto",
    description: "Desarrollo de sistemas y sitios web a medida.",
    highlights: [
      "Sistema integral de gestión para un club: socios, control de acceso, convenios y facturación (Laravel + MySQL).",
      "Desarrollo y mejora de interfaces web con React, JavaScript, HTML y CSS.",
    ],
  },
  {
    title: "Team Leader",
    company: "Toyota Motor Corporation",
    date: "Mar. 2005 — Ene. 2016 · Zárate",
    description: "Ingresé en control de calidad final y fui promovido a Team Leader en 2010.",
    highlights: [
      "Coordiné equipos de producción y proyectos de mejora continua con Kaizen y Lean.",
      "Elaboré informes de productividad.",
    ],
  },
]

export const EDUCATION = [
  { title: "Testing QA Manual", place: "Coderhouse", date: "2024 – 2025" },
  { title: "Carrera Desarrollador Full Stack", place: "RollingCode School", date: "2024 – 2025" },
  { title: "Carrera Desarrollador Full Stack", place: "Coderhouse", date: "2022 – 2023" },
  { title: "Curso inicial de diseño y programación web", place: "Clic Baradero", date: "2022 – 2023" },
  { title: "Bachiller en Bienes y Servicios", place: "Escuela de Educación Técnica N.º 1", date: "2004" },
]

export interface Project {
  title: string
  status?: string
  context: string
  problem: string
  role: string
  stack: string[]
  link?: string
  github?: string
  /** Ruta dentro de /public. Si el archivo no existe se muestra un placeholder. */
  image: string
  imageAlt: string
  /** Tamaño real de la captura en píxeles (opcional, evita saltos al cargar). */
  imageWidth?: number
  imageHeight?: number
}

export const PROJECTS: Project[] = [
  {
    title: "Gobierno Abierto",
    context: "Municipalidad de Baradero · Sitio público",
    problem:
      "Los vecinos necesitaban un lugar único y accesible para consultar la información pública del municipio.",
    // TODO: si querés, sumá qué secciones/funcionalidades hiciste (ej.: buscador, datasets, presupuesto).
    role:
      "Desarrollé la plataforma desde cero con Next.js y Tailwind CSS.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    link: "https://gobiernoabierto.baradero.gob.ar/",
    image: "/projects/gobierno-abierto.webp",
    imageWidth: 1600,
    imageHeight: 701,
    imageAlt: "Captura de la plataforma Gobierno Abierto de la Municipalidad de Baradero",
  },
  {
    title: "Sistema de venta de pasajes",
    status: "En fase final",
    context: "Municipalidad de Baradero · Sistema interno",
    problem:
      "Unificar en un solo sistema la venta de pasajes online y por ventanilla, con cobro a través de la billetera virtual Provincia NET.",
    // TODO: precisar tu rol (¿todo el sistema? ¿backend? ¿integración de pagos?).
    role:
      "Desarrollo del sistema de venta para ambos canales y de la integración de pagos con Provincia NET.",
    // SITRAM (gestión interna): Python + FastAPI + SQLAlchemy + MySQL, frontend HTML/CSS/JS, Docker.
    // Pasajes Web (venta online): PHP 8 sin framework, consume la API de SITRAM.
    stack: ["Python", "FastAPI", "MySQL", "PHP", "JavaScript", "Docker", "Provincia NET"],
    image: "/projects/venta-pasajes.webp",
    imageAlt: "Captura del sistema de venta de pasajes",
  },
  {
    title: "Envío masivo de facturas de servicios",
    context: "Municipalidad de Baradero · Herramienta interna",
    // TODO: confirmar cómo se enviaban antes (¿a mano, una por una?).
    problem:
      "Las facturas de servicios debían llegar a cada contribuyente por correo, con sus datos y su archivo adjunto correspondiente.",
    role:
      "Desarrollé una herramienta en Python que envía las facturas de forma masiva por correo electrónico, con mensajes personalizados, gestión de adjuntos y reenvío de facturas corregidas.",
    // TODO: agregar librerías usadas si querés (ej.: pandas, smtplib).
    stack: ["Python"],
    image: "/projects/facturas-electronicas.webp",
    imageAlt: "Captura de la herramienta de envío masivo de facturas",
  },
  {
    title: "Sistema de gestión integral para un club",
    context: "Proyecto freelance · Desarrollado en equipo",
    problem:
      "El club necesitaba administrar en un solo lugar a sus socios, el control de acceso a las instalaciones, los convenios y la facturación.",
    // TODO: precisar qué partes desarrollaste vos dentro del equipo.
    role:
      "Participé en el desarrollo del sistema: registro y gestión de socios, control de acceso, convenios y facturación.",
    stack: ["PHP", "Laravel", "Bootstrap", "MySQL"],
    image: "/projects/club-socios.webp",
    imageAlt: "Captura del sistema de gestión del club",
  },
]

export interface TrainingProject {
  title: string
  description: string
  stack: string[]
  link?: string
  github?: string
}

export const TRAINING_PROJECTS: TrainingProject[] = [
  {
    title: "The Music House",
    description: "E-commerce de productos musicales, hecho durante mi formación.",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    link: "https://themusichouse-95i.netlify.app",
    github: "https://github.com/diegoandrespizarro/ecommerce_Music",
  },
  {
    title: "Enerviento",
    description:
      "Sitio institucional de una empresa de tecnología aplicada a la energía, hecho en equipo durante mi formación.",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    link: "https://enerviento.netlify.app",
    github: "https://github.com/diegoandrespizarro/Team-Technology",
  },
]

export const SKILLS = [
  "JavaScript",
  "React",
  "Next.js",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "PHP",
  "Laravel",
  "Python",
  "MongoDB",
  "MySQL",
  "QA manual",
  "Postman",
  "k6",
  "Git y GitHub",
  "Metodologías ágiles",
]
