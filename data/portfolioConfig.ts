// data/portfolioConfig.ts

export type LocalizedString = { en: string; es: string }
export type Theme = 'modern' | 'corporate' | 'dynamic'
export type Locale = 'en' | 'es'

export interface ProjectDetail {
  id: string
  title: string
  description: LocalizedString
  longDescription: LocalizedString
  image: string
  placeholderGradient: string
  heroGradient: string
  tags: readonly string[]
  category: 'web' | 'mobile' | 'architecture'
  url: string
  github?: string
  appStore?: string
  playStore?: string
  features: { icon: string; title: LocalizedString; desc: LocalizedString }[]
  stack: { layer: LocalizedString; techs: string[] }[]
  screenshots: string[]
}

export const config = {
  personalInfo: {
    name: 'Miguel Angel Sanchez Peralta',
    title: {
      en: 'Senior Full-Stack Engineer & Architect',
      es: 'Ingeniero Full-Stack Senior & Arquitecto',
    } as LocalizedString,
    bio: {
      en: 'Software engineer since 2017, specialized in .NET, microservices and cloud solutions on Azure, with full-stack work in React, Next.js, Angular, NestJS and Flutter. Founder of CoreWave Solutions Tech, where I design, build and run SaaS platforms, mobile apps, games and AI agents — from architecture to App Store and Google Play.',
      es: 'Ingeniero de software desde 2017, especializado en .NET, microservicios y soluciones en la nube con Azure, con trabajo full-stack en React, Next.js, Angular, NestJS y Flutter. Fundador de CoreWave Solutions Tech, donde diseño, construyo y opero plataformas SaaS, apps móviles, juegos y agentes de IA, desde la arquitectura hasta App Store y Google Play.',
    } as LocalizedString,
    location: 'República Dominicana',
    avatar: '/avatar.png',
    contact: {
      email: 'yacalos_@hotmail.com',
      linkedin: 'https://www.linkedin.com/in/miguel-angel-sanchez-peralta-bb3941159/',
      instagram: 'https://www.instagram.com/mangeldevs/',
      github: process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? 'MangelSP',
      whatsapp: '+18295181341',
    },
  },

  expertise: [
    {
      category: { en: 'AI, Agents & Orchestration', es: 'IA, Agentes y Orquestación' } as LocalizedString,
      icon: 'bot' as const,
      description: {
        en: 'AI agents with tools and MCP servers, multi-model orchestration, RAG, and agent-driven development workflows in production products.',
        es: 'Agentes de IA con herramientas y servidores MCP, orquestación de varios modelos, RAG y desarrollo con agentes de código en productos en producción.',
      } as LocalizedString,
      skills: ['Claude', 'DeepSeek', 'Ollama', 'MCP', 'Multi-agent workflows', 'RAG (pgvector)', 'n8n', 'Claude Code', 'Cursor'],
    },
    {
      category: { en: 'Backend & Architecture', es: 'Backend & Arquitectura' } as LocalizedString,
      icon: 'server' as const,
      description: {
        en: 'Building robust APIs, microservices, and cloud solutions with .NET Core, NestJS and Azure.',
        es: 'Construyendo APIs robustas, microservicios y soluciones en la nube con .NET Core, NestJS y Azure.',
      } as LocalizedString,
      skills: ['.NET Core', 'NestJS', 'Node.js', 'SQL Server', 'PostgreSQL', 'MongoDB', 'Azure Cloud', 'Microservices', 'RabbitMQ', 'Docker'],
    },
    {
      category: { en: 'Frontend', es: 'Frontend' } as LocalizedString,
      icon: 'monitor' as const,
      description: {
        en: 'Crafting fast, accessible, and interactive web experiences with React and Next.js.',
        es: 'Creando experiencias web rápidas, accesibles e interactivas con React y Next.js.',
      } as LocalizedString,
      skills: ['React', 'Next.js', 'Angular', 'TypeScript', 'Tailwind CSS', 'Redux', 'Styled Components'],
    },
    {
      category: { en: 'Mobile & DevOps', es: 'Mobile & DevOps' } as LocalizedString,
      icon: 'smartphone' as const,
      description: {
        en: 'Cross-platform mobile apps with Flutter, containerization with Docker and Kubernetes.',
        es: 'Apps móviles multiplataforma con Flutter, contenedores con Docker y Kubernetes.',
      } as LocalizedString,
      skills: ['Flutter', 'Swift', 'Docker', 'Kubernetes', 'Azure DevOps', 'Jest', 'TypeORM', 'Prisma'],
    },
  ],

  projects: [
    {
      "id": "corewave-pos",
      "title": "CoreWave POS",
      "description": {
        "en": "Multi-tenant point of sale for Dominican retail: NCF invoicing, multi-warehouse inventory, cash closing and double-entry accounting, on web and mobile.",
        "es": "Punto de venta multiempresa para el comercio dominicano: facturación con NCF, inventario multialmacén, cuadre de caja y contabilidad de partida doble, en web y móvil."
      },
      "longDescription": {
        "en": "A SaaS point of sale where every sale flows into the books automatically. Each company turns modules on and off from a super-admin back office (accounting, purchasing, suppliers, fiscal invoicing, gift cards, reports). 77 data models, 271 endpoints, 120 permissions and 306 tests, with a Flutter app that sells offline.",
        "es": "Un punto de venta SaaS donde cada venta llega sola a la contabilidad. Cada empresa enciende y apaga módulos desde un backoffice de superadministrador (contabilidad, compras, proveedores, facturación fiscal, tarjetas de regalo, reportes). 77 modelos de datos, 271 endpoints, 120 permisos y 306 pruebas, con una app Flutter que vende sin conexión."
      },
      "image": "/projects/corewave/pos/1.jpg",
      "placeholderGradient": "from-blue-600 to-sky-400",
      "heroGradient": "from-blue-700 via-blue-500 to-sky-400",
      "tags": [
        "NestJS",
        "Next.js",
        "Flutter",
        "PostgreSQL",
        "Redis",
        "Prisma",
        "Better Auth"
      ],
      "category": "web" as const,
      "url": "https://portal-apps.corewavesolutionstech.lat/proyectos/pos",
      "features": [
        {
          "icon": "🧾",
          "title": {
            "en": "NCF invoicing",
            "es": "Facturación con NCF"
          },
          "desc": {
            "en": "Dominican fiscal receipts and tax handling.",
            "es": "Comprobantes fiscales dominicanos e impuestos."
          }
        },
        {
          "icon": "📦",
          "title": {
            "en": "Multi-warehouse inventory",
            "es": "Inventario multialmacén"
          },
          "desc": {
            "en": "Variants, transfers and low-stock alerts.",
            "es": "Variantes, transferencias y alertas de bajo stock."
          }
        },
        {
          "icon": "📒",
          "title": {
            "en": "Double-entry accounting",
            "es": "Contabilidad de partida doble"
          },
          "desc": {
            "en": "Every sale and purchase posts its journal entries.",
            "es": "Cada venta y compra genera sus asientos."
          }
        },
        {
          "icon": "🏢",
          "title": {
            "en": "Multi-tenant SaaS",
            "es": "SaaS multiempresa"
          },
          "desc": {
            "en": "Per-company modules, plans and role permissions.",
            "es": "Módulos, planes y permisos por empresa."
          }
        }
      ],
      "stack": [
        {
          "layer": {
            "en": "Backend",
            "es": "Backend"
          },
          "techs": [
            "NestJS",
            "Prisma",
            "PostgreSQL",
            "Redis",
            "Better Auth"
          ]
        },
        {
          "layer": {
            "en": "Frontend",
            "es": "Frontend"
          },
          "techs": [
            "Next.js",
            "Tailwind CSS"
          ]
        },
        {
          "layer": {
            "en": "Mobile",
            "es": "Móvil"
          },
          "techs": [
            "Flutter"
          ]
        }
      ],
      "screenshots": [
        "/projects/corewave/pos/1.jpg",
        "/projects/corewave/pos/2.jpg"
      ]
    },
    {
      "id": "trackigo",
      "title": "TrackiGo",
      "description": {
        "en": "School-transport SaaS: live bus GPS, boarding and drop-off logs, family alerts and monthly billing with NCF.",
        "es": "SaaS de transporte escolar: GPS del autobús en vivo, registro de subida y bajada, avisos a las familias y cobro mensual con NCF."
      },
      "longDescription": {
        "en": "The driver shares the bus position and logs who gets on and off; families see where it is and pay from their phone; the transport company manages fleet, routes, staff and invoicing from the web. Self-service sign-up with plans in RD$ and its own routing engine.",
        "es": "El chofer comparte la posición del autobús y registra quién sube y baja; las familias ven dónde viene y pagan desde el teléfono; la empresa de transporte gestiona flota, rutas, personal y facturación desde la web. Registro autoservicio con planes en RD$ y motor de rutas propio."
      },
      "image": "/projects/corewave/trackigo/web.jpg",
      "placeholderGradient": "from-sky-500 to-blue-600",
      "heroGradient": "from-sky-600 via-blue-500 to-indigo-500",
      "tags": [
        "NestJS",
        "Next.js",
        "Flutter",
        "PostgreSQL",
        "RabbitMQ",
        "OSRM",
        "Real-time"
      ],
      "category": "web" as const,
      "url": "https://trackigo-web.corewavesolutionstech.lat",
      "features": [
        {
          "icon": "🚌",
          "title": {
            "en": "Live GPS",
            "es": "GPS en vivo"
          },
          "desc": {
            "en": "Bus position in real time during the driver's shift.",
            "es": "Posición del autobús en tiempo real durante la jornada."
          }
        },
        {
          "icon": "✅",
          "title": {
            "en": "Boarding log",
            "es": "Registro de abordaje"
          },
          "desc": {
            "en": "Alerts when each student gets on and off.",
            "es": "Aviso cuando cada estudiante sube y baja."
          }
        },
        {
          "icon": "💳",
          "title": {
            "en": "Billing",
            "es": "Cobros"
          },
          "desc": {
            "en": "Monthly fees and receipts with NCF and ITBIS.",
            "es": "Mensualidades y recibos con NCF e ITBIS."
          }
        }
      ],
      "stack": [
        {
          "layer": {
            "en": "Backend",
            "es": "Backend"
          },
          "techs": [
            "NestJS",
            "Prisma",
            "PostgreSQL",
            "Redis",
            "RabbitMQ",
            "OSRM"
          ]
        },
        {
          "layer": {
            "en": "Frontend",
            "es": "Frontend"
          },
          "techs": [
            "Next.js",
            "HeroUI"
          ]
        },
        {
          "layer": {
            "en": "Mobile",
            "es": "Móvil"
          },
          "techs": [
            "Flutter",
            "Riverpod"
          ]
        }
      ],
      "screenshots": [
        "/projects/corewave/trackigo/web.jpg",
        "/projects/corewave/trackigo/1.jpg",
        "/projects/corewave/trackigo/2.jpg",
        "/projects/corewave/trackigo/3.jpg"
      ]
    },
    {
      "id": "corewave-wa",
      "title": "CoreWave WA",
      "description": {
        "en": "WhatsApp for teams: shared multi-agent inbox, chatbots and AI assistants, sales funnels, campaigns, public API, webhooks and an MCP server.",
        "es": "WhatsApp para equipos: bandeja multiagente, chatbots y asistentes de IA, embudos de venta, campañas, API pública, webhooks y servidor MCP."
      },
      "longDescription": {
        "en": "Connect a WhatsApp line by QR or Meta's official API, share conversations among agents and automate with chatbots and AI. Funnels, campaigns with delivery tracking, response-time reports, n8n automations and an MCP server so other AI agents can operate the platform. Plans from $20/month.",
        "es": "Conecta una línea de WhatsApp por QR o con la API oficial de Meta, comparte las conversaciones entre agentes y automatiza con chatbots e IA. Embudos, campañas con seguimiento de entregas, reportes de tiempos de respuesta, automatizaciones con n8n y un servidor MCP para que otros agentes de IA operen la plataforma. Planes desde $20/mes."
      },
      "image": "/projects/corewave/wa/dashboard.jpg",
      "placeholderGradient": "from-emerald-500 to-teal-500",
      "heroGradient": "from-emerald-600 via-teal-500 to-cyan-500",
      "tags": [
        "NestJS",
        "Next.js",
        "Flutter",
        "PostgreSQL",
        "WhatsApp API",
        "MCP",
        "n8n"
      ],
      "category": "web" as const,
      "url": "https://wa.corewavesolutionstech.lat",
      "features": [
        {
          "icon": "💬",
          "title": {
            "en": "Multi-agent inbox",
            "es": "Bandeja multiagente"
          },
          "desc": {
            "en": "Assign, answer and transfer chats as a team.",
            "es": "Asigna, responde y transfiere chats en equipo."
          }
        },
        {
          "icon": "🤖",
          "title": {
            "en": "Chatbots & AI",
            "es": "Chatbots e IA"
          },
          "desc": {
            "en": "Automated flows that hand off to a human when needed.",
            "es": "Flujos automáticos que pasan a una persona cuando hace falta."
          }
        },
        {
          "icon": "🔌",
          "title": {
            "en": "API, webhooks & MCP",
            "es": "API, webhooks y MCP"
          },
          "desc": {
            "en": "Integrate other systems and AI agents.",
            "es": "Integra otros sistemas y agentes de IA."
          }
        }
      ],
      "stack": [
        {
          "layer": {
            "en": "Backend",
            "es": "Backend"
          },
          "techs": [
            "NestJS",
            "Prisma",
            "Bun",
            "PostgreSQL"
          ]
        },
        {
          "layer": {
            "en": "Frontend",
            "es": "Frontend"
          },
          "techs": [
            "Next.js"
          ]
        },
        {
          "layer": {
            "en": "Mobile",
            "es": "Móvil"
          },
          "techs": [
            "Flutter"
          ]
        },
        {
          "layer": {
            "en": "Integrations",
            "es": "Integraciones"
          },
          "techs": [
            "WhatsApp Cloud API",
            "MCP",
            "n8n",
            "FCM"
          ]
        }
      ],
      "screenshots": [
        "/projects/corewave/wa/dashboard.jpg",
        "/projects/corewave/wa/bandeja.jpg"
      ]
    },
    {
      "id": "corewave-ai",
      "title": "CoreWave AI — Agents & Orchestration",
      "description": {
        "en": "AI agents running in production: a site assistant grounded in real data, an AI quoting agent with a deterministic pricing engine, and multi-model orchestration.",
        "es": "Agentes de IA en producción: un asistente web que responde solo con datos reales, un agente cotizador con motor de precios determinista y orquestación de varios modelos."
      },
      "longDescription": {
        "en": "Wave, the CoreWave site assistant, answers about products and experience using only the catalog and CV. The quoting agent interviews the client, extracts a structured spec and hands it to a deterministic engine that prices it. Plus WhatsApp chatbots with an MCP server, a grounded transit assistant in Rutas RD, a shell that orchestrates Claude, DeepSeek and local models with roles and cost tracking, a shared classifier and a RAG service on pgvector.",
        "es": "Wave, el asistente del sitio de CoreWave, responde sobre productos y experiencia usando solo el catálogo y el CV. El agente cotizador entrevista al cliente, extrae un alcance estructurado y lo pasa a un motor determinista que calcula el precio. Además: chatbots de WhatsApp con servidor MCP, un asistente de transporte con datos verificados en Rutas RD, una terminal que orquesta Claude, DeepSeek y modelos locales con roles y control de costos, un clasificador compartido y un servicio RAG sobre pgvector."
      },
      "image": "/projects/corewave/ia/1.jpg",
      "placeholderGradient": "from-violet-600 to-fuchsia-500",
      "heroGradient": "from-violet-700 via-purple-500 to-fuchsia-500",
      "tags": [
        "AI Agents",
        "MCP",
        "DeepSeek",
        "Claude",
        "Ollama",
        "RAG",
        "pgvector",
        "n8n"
      ],
      "category": "architecture" as const,
      "url": "https://portal-apps.corewavesolutionstech.lat",
      "features": [
        {
          "icon": "✨",
          "title": {
            "en": "Grounded assistant",
            "es": "Asistente con datos reales"
          },
          "desc": {
            "en": "Answers only from the catalog and CV, with rate limits.",
            "es": "Responde solo con el catálogo y el CV, con límites de uso."
          }
        },
        {
          "icon": "🧮",
          "title": {
            "en": "AI + deterministic pricing",
            "es": "IA + precios deterministas"
          },
          "desc": {
            "en": "The model extracts facts; code computes the price.",
            "es": "El modelo extrae los hechos; el código calcula el precio."
          }
        },
        {
          "icon": "🎛️",
          "title": {
            "en": "Multi-model orchestration",
            "es": "Orquestación multimodelo"
          },
          "desc": {
            "en": "Roles, routing and cost tracking across providers.",
            "es": "Roles, enrutamiento y control de costos entre proveedores."
          }
        }
      ],
      "stack": [
        {
          "layer": {
            "en": "Models",
            "es": "Modelos"
          },
          "techs": [
            "Claude",
            "DeepSeek",
            "Ollama"
          ]
        },
        {
          "layer": {
            "en": "Agents",
            "es": "Agentes"
          },
          "techs": [
            "MCP",
            "Tool use",
            "Multi-agent"
          ]
        },
        {
          "layer": {
            "en": "Data",
            "es": "Datos"
          },
          "techs": [
            "PostgreSQL",
            "pgvector",
            "RAG"
          ]
        },
        {
          "layer": {
            "en": "Automation",
            "es": "Automatización"
          },
          "techs": [
            "n8n",
            "Webhooks",
            "Queues"
          ]
        }
      ],
      "screenshots": [
        "/projects/corewave/ia/1.jpg"
      ]
    },
    {
      "id": "rutas-rd",
      "title": "Rutas RD",
      "description": {
        "en": "Public transport for the Dominican Republic: conchos, guaguas, OMSA, Metro and cable car on one map, with A→B planning, community fares and a grounded assistant.",
        "es": "Transporte público dominicano: conchos, guaguas, OMSA, Metro y teleférico en un mapa, con planificador de A a B, tarifas de la comunidad y un asistente con datos reales."
      },
      "longDescription": {
        "en": "A transit guide built on PostGIS and Valhalla routing with its own map plugin. Riders plan trips, report fares and incidents, receive safety alerts and ask an assistant that only answers from verified route data. In public TestFlight beta and Google Play closed testing.",
        "es": "Una guía de transporte sobre PostGIS y enrutamiento con Valhalla, con su propio plugin de mapas. Los usuarios planifican viajes, reportan tarifas e incidentes, reciben alertas de seguridad y preguntan a un asistente que solo responde con datos verificados de las rutas. En beta pública de TestFlight y prueba cerrada de Google Play."
      },
      "image": "/projects/corewave/rutas-rd/1.jpg",
      "placeholderGradient": "from-indigo-600 to-cyan-400",
      "heroGradient": "from-indigo-700 via-blue-500 to-cyan-400",
      "tags": [
        "Flutter",
        "NestJS",
        "PostGIS",
        "Valhalla",
        "Redis",
        "Next.js"
      ],
      "category": "mobile" as const,
      "url": "https://rutas.corewavesolutionstech.lat",
      "features": [
        {
          "icon": "🗺️",
          "title": {
            "en": "Trip planner",
            "es": "Planificador de viaje"
          },
          "desc": {
            "en": "Route combinations with time and fares.",
            "es": "Combinaciones de rutas con tiempo y tarifa."
          }
        },
        {
          "icon": "👥",
          "title": {
            "en": "Community",
            "es": "Comunidad"
          },
          "desc": {
            "en": "Riders keep fares and changes up to date.",
            "es": "Los usuarios mantienen tarifas y cambios al día."
          }
        },
        {
          "icon": "🛡️",
          "title": {
            "en": "Safety alerts",
            "es": "Alertas de seguridad"
          },
          "desc": {
            "en": "Incidents on the map with history.",
            "es": "Incidentes en el mapa con historial."
          }
        }
      ],
      "stack": [
        {
          "layer": {
            "en": "Mobile",
            "es": "Móvil"
          },
          "techs": [
            "Flutter",
            "MapKit JS"
          ]
        },
        {
          "layer": {
            "en": "Backend",
            "es": "Backend"
          },
          "techs": [
            "NestJS",
            "PostGIS",
            "Redis",
            "Valhalla"
          ]
        },
        {
          "layer": {
            "en": "Admin",
            "es": "Admin"
          },
          "techs": [
            "Next.js"
          ]
        }
      ],
      "screenshots": [
        "/projects/corewave/rutas-rd/1.jpg"
      ]
    },
    {
      "id": "domikapikua",
      "title": "DomiKapikua",
      "description": {
        "en": "Dominican domino game on 5 platforms: bots, local network and online play with friends, invitations and voice chat.",
        "es": "Dominó dominicano en 5 plataformas: bots, red local y partidas online con amigos, invitaciones y chat de voz."
      },
      "longDescription": {
        "en": "Full Dominican rules (pairs, capicúa, pass and lock), adjustable bots, LAN and online matches backed by an Orleans server, a cosmetics store and ads. Published on the App Store and Google Play and available for macOS, Windows and Linux.",
        "es": "Reglas dominicanas completas (parejas, capicúa, paso y tranque), bots con nivel ajustable, partidas en red local y online sobre un servidor Orleans, tienda de cosméticos y anuncios. Publicado en App Store y Google Play y disponible para macOS, Windows y Linux."
      },
      "image": "/projects/corewave/domikapikua/1.jpg",
      "placeholderGradient": "from-amber-500 to-red-500",
      "heroGradient": "from-amber-600 via-orange-500 to-red-500",
      "tags": [
        "Godot",
        "C#",
        ".NET 8",
        "Orleans",
        "AdMob"
      ],
      "category": "mobile" as const,
      "url": "https://domikapikua.vercel.app",
      "appStore": "https://apps.apple.com/us/app/domikapikua/id6793715467",
      "playStore": "https://play.google.com/store/apps/details?id=com.corewaresolutions.DomiKapicua",
      "features": [
        {
          "icon": "🤖",
          "title": {
            "en": "Bots",
            "es": "Bots"
          },
          "desc": {
            "en": "Adjustable difficulty.",
            "es": "Dificultad ajustable."
          }
        },
        {
          "icon": "🌐",
          "title": {
            "en": "Online & LAN",
            "es": "Online y red local"
          },
          "desc": {
            "en": "Play with friends anywhere.",
            "es": "Juega con amigos donde sea."
          }
        },
        {
          "icon": "🎙️",
          "title": {
            "en": "Voice chat",
            "es": "Chat de voz"
          },
          "desc": {
            "en": "Talk during the match.",
            "es": "Habla durante la partida."
          }
        }
      ],
      "stack": [
        {
          "layer": {
            "en": "Game",
            "es": "Juego"
          },
          "techs": [
            "Godot 4 (C#)",
            ".NET 8"
          ]
        },
        {
          "layer": {
            "en": "Server",
            "es": "Servidor"
          },
          "techs": [
            "ASP.NET Core",
            "Orleans",
            "Railway"
          ]
        }
      ],
      "screenshots": [
        "/projects/corewave/domikapikua/1.jpg",
        "/projects/corewave/domikapikua/2.jpg",
        "/projects/corewave/domikapikua/3.jpg",
        "/projects/corewave/domikapikua/4.jpg"
      ]
    },
    {
      "id": "mahjong-quisqueya",
      "title": "Mahjong Quisqueya",
      "description": {
        "en": "3D mahjong solitaire with Dominican-themed tiles and online duels with a ranking.",
        "es": "Mahjong solitario en 3D con fichas de temática dominicana y duelos en línea con ranking."
      },
      "longDescription": {
        "en": "Classic mahjong solitaire rebuilt in 3D with tiles inspired by Dominican culture — tambora, maracas, cacao, coffee, mango and carnival masks — plus a duel mode with an online ranking on a Nakama server. Live on the App Store; Google Play in closed testing.",
        "es": "El mahjong solitario clásico rehecho en 3D con fichas inspiradas en la cultura dominicana —tambora, maracas, cacao, café, mango y caretas— y un modo duelo con ranking en línea sobre un servidor Nakama. Disponible en App Store; Google Play en prueba cerrada."
      },
      "image": "/projects/corewave/mahjong/1.jpg",
      "placeholderGradient": "from-rose-500 to-amber-400",
      "heroGradient": "from-rose-600 via-orange-500 to-amber-400",
      "tags": [
        "Godot",
        "GDScript",
        "Blender",
        "Nakama",
        "AdMob"
      ],
      "category": "mobile" as const,
      "url": "https://apps.apple.com/us/app/mahjong-quisqueya/id6838073734",
      "appStore": "https://apps.apple.com/us/app/mahjong-quisqueya/id6838073734",
      "features": [
        {
          "icon": "🀄",
          "title": {
            "en": "Dominican tiles",
            "es": "Fichas dominicanas"
          },
          "desc": {
            "en": "Original art with local identity.",
            "es": "Arte original con identidad local."
          }
        },
        {
          "icon": "⚔️",
          "title": {
            "en": "Online duels",
            "es": "Duelos en línea"
          },
          "desc": {
            "en": "Ranked matches against other players.",
            "es": "Partidas con ranking contra otros jugadores."
          }
        }
      ],
      "stack": [
        {
          "layer": {
            "en": "Game",
            "es": "Juego"
          },
          "techs": [
            "Godot 4",
            "GDScript",
            "Blender"
          ]
        },
        {
          "layer": {
            "en": "Server",
            "es": "Servidor"
          },
          "techs": [
            "Nakama",
            "Coolify"
          ]
        }
      ],
      "screenshots": [
        "/projects/corewave/mahjong/1.jpg",
        "/projects/corewave/mahjong/2.jpg",
        "/projects/corewave/mahjong/3.jpg",
        "/projects/corewave/mahjong/4.jpg"
      ]
    },
    {
      "id": "atletra",
      "title": "Atletra",
      "description": {
        "en": "Fitness platform with an AI coach, camera form analysis, GPS routes, nutrition and sleep tracking, a trainer panel and an Apple Watch app.",
        "es": "Plataforma de fitness con coach de IA, análisis de técnica por cámara, rutas GPS, nutrición y sueño, panel para entrenadores y app para Apple Watch."
      },
      "longDescription": {
        "en": "A mobile app and web dashboard for athletes and coaches: workouts, GPS routes with live telemetry, nutrition, cycle and sleep tracking, an AI coach and camera-based form analysis. Coaches manage clients, plans and progress. In development.",
        "es": "App móvil y panel web para atletas y entrenadores: entrenamientos, rutas GPS con telemetría en vivo, nutrición, ciclo y sueño, un coach de IA y análisis de técnica por cámara. Los entrenadores gestionan clientes, planes y progreso. En desarrollo."
      },
      "image": "/projects/corewave/atletra/1.jpg",
      "placeholderGradient": "from-purple-600 to-indigo-500",
      "heroGradient": "from-purple-700 via-indigo-600 to-blue-500",
      "tags": [
        "Flutter",
        "NestJS",
        "PostGIS",
        "Next.js",
        "AI",
        "watchOS"
      ],
      "category": "mobile" as const,
      "url": "https://gym.corewavesolutionstech.lat",
      "features": [
        {
          "icon": "🧠",
          "title": {
            "en": "AI coach",
            "es": "Coach de IA"
          },
          "desc": {
            "en": "Recommendations from your own data.",
            "es": "Recomendaciones a partir de tus datos."
          }
        },
        {
          "icon": "📍",
          "title": {
            "en": "GPS telemetry",
            "es": "Telemetría GPS"
          },
          "desc": {
            "en": "Live routes over WebSockets.",
            "es": "Rutas en vivo por WebSockets."
          }
        },
        {
          "icon": "⌚",
          "title": {
            "en": "Apple Watch",
            "es": "Apple Watch"
          },
          "desc": {
            "en": "Workouts from the wrist and widgets.",
            "es": "Entrenamientos desde la muñeca y widgets."
          }
        }
      ],
      "stack": [
        {
          "layer": {
            "en": "Mobile",
            "es": "Móvil"
          },
          "techs": [
            "Flutter",
            "watchOS"
          ]
        },
        {
          "layer": {
            "en": "Backend",
            "es": "Backend"
          },
          "techs": [
            "NestJS",
            "PostGIS",
            "Redis",
            "MinIO"
          ]
        },
        {
          "layer": {
            "en": "Dashboard",
            "es": "Panel"
          },
          "techs": [
            "Next.js"
          ]
        }
      ],
      "screenshots": [
        "/projects/corewave/atletra/1.jpg"
      ]
    },
    {
      "id": "taller-corewave",
      "title": "Taller CoreWave",
      "description": {
        "en": "3D automotive mechanics simulator in the browser, based on a real service manual, with guided practice and a teacher room.",
        "es": "Simulador 3D de mecánica automotriz en el navegador, basado en un manual de servicio real, con prácticas guiadas y sala del maestro."
      },
      "longDescription": {
        "en": "A Honda Civic EK (1996–2000) you can take apart piece by piece in 3D. Students follow guided procedures and keep their progress; teachers create faults and review results. Open beta on the web.",
        "es": "Un Honda Civic EK (1996–2000) que se desarma pieza por pieza en 3D. Los estudiantes siguen procedimientos guiados y guardan su progreso; los maestros provocan fallas y revisan resultados. Beta abierta en la web."
      },
      "image": "/projects/corewave/taller/1.jpg",
      "placeholderGradient": "from-slate-600 to-blue-500",
      "heroGradient": "from-slate-700 via-blue-600 to-sky-500",
      "tags": [
        "Three.js",
        "NestJS",
        "Prisma",
        "PostgreSQL",
        "Blender"
      ],
      "category": "web" as const,
      "url": "https://taller-juan.corewavesolutionstech.lat",
      "features": [
        {
          "icon": "🚗",
          "title": {
            "en": "3D vehicle",
            "es": "Vehículo 3D"
          },
          "desc": {
            "en": "Systems and parts with real specs.",
            "es": "Sistemas y piezas con datos reales."
          }
        },
        {
          "icon": "🧑‍🏫",
          "title": {
            "en": "Teacher room",
            "es": "Sala del maestro"
          },
          "desc": {
            "en": "Assign faults and review results.",
            "es": "Asigna fallas y revisa resultados."
          }
        }
      ],
      "stack": [
        {
          "layer": {
            "en": "Frontend",
            "es": "Frontend"
          },
          "techs": [
            "Three.js"
          ]
        },
        {
          "layer": {
            "en": "Backend",
            "es": "Backend"
          },
          "techs": [
            "NestJS",
            "Prisma",
            "PostgreSQL"
          ]
        },
        {
          "layer": {
            "en": "3D",
            "es": "3D"
          },
          "techs": [
            "Blender"
          ]
        }
      ],
      "screenshots": [
        "/projects/corewave/taller/1.jpg"
      ]
    },
    {
      id: 'travel-rd',
      title: 'Xplora Travel',
      description: {
        en: 'Bilingual SaaS ecosystem for Dominican tourism: NestJS backend (25 modules), Next.js web app (60+ routes), and Flutter mobile app with interactive maps, Stripe billing and real-time reservations.',
        es: 'Ecosistema SaaS bilingüe para el turismo dominicano: backend NestJS (25 módulos), app web Next.js (60+ rutas) y app móvil Flutter con mapas interactivos, Stripe y reservas en tiempo real.',
      } as LocalizedString,
      longDescription: {
        en: 'Xplora Travel is a full-stack SaaS platform built to modernize the Dominican tourism industry. It connects travelers, agencies, and drivers in one bilingual ecosystem. The backend is a modular NestJS monolith with 25 independent modules covering auth, reservations, notifications, analytics, billing, and more. The web app has 60+ routes built with Next.js 14 App Router, server actions and optimistic UI. The mobile app is a Flutter application following Clean Architecture with Riverpod for state management.',
        es: 'Xplora Travel es una plataforma SaaS full-stack creada para modernizar el turismo dominicano. Conecta viajeros, agencias y conductores en un ecosistema bilingüe. El backend es un monolito modular NestJS con 25 módulos independientes que cubren auth, reservas, notificaciones, analíticas, facturación y más. La web tiene 60+ rutas construidas con Next.js 14 App Router, server actions y UI optimista. La app móvil usa Flutter con Clean Architecture y Riverpod.',
      } as LocalizedString,
      image: '/projects/travel-rd-placeholder.svg',
      placeholderGradient: 'from-blue-500 to-cyan-400',
      heroGradient: 'from-blue-600 via-cyan-500 to-teal-400',
      tags: ['NestJS', 'Next.js', 'Flutter', 'PostgreSQL', 'Stripe', 'Firebase', 'Redis', 'BullMQ'],
      category: 'web' as const,
      url: 'https://xplora-travel.net/trips',
      features: [
        {
          icon: '🗺️',
          title: { en: 'Interactive Maps', es: 'Mapas Interactivos' },
          desc: { en: 'OpenStreetMap with real-time driver tracking and route visualization.', es: 'OpenStreetMap con rastreo de conductores en tiempo real y visualización de rutas.' },
        },
        {
          icon: '💳',
          title: { en: 'Stripe Billing', es: 'Facturación Stripe' },
          desc: { en: 'Subscription plans, one-time payments and invoicing for agencies.', es: 'Planes de suscripción, pagos únicos y facturación para agencias.' },
        },
        {
          icon: '🔔',
          title: { en: 'Push Notifications', es: 'Notificaciones Push' },
          desc: { en: 'Real-time FCM notifications for reservation updates and alerts.', es: 'Notificaciones FCM en tiempo real para actualizaciones de reservas y alertas.' },
        },
        {
          icon: '📊',
          title: { en: 'Agency Analytics', es: 'Analíticas de Agencia' },
          desc: { en: 'Dashboard with revenue, bookings, and customer metrics per agency.', es: 'Panel con ingresos, reservas y métricas de clientes por agencia.' },
        },
        {
          icon: '🌐',
          title: { en: 'Bilingual (EN/ES)', es: 'Bilingüe (EN/ES)' },
          desc: { en: 'Full localization across web and mobile for English and Spanish.', es: 'Localización completa en web y móvil para inglés y español.' },
        },
        {
          icon: '⚡',
          title: { en: 'BullMQ Queues', es: 'Colas BullMQ' },
          desc: { en: 'Background jobs for email, notifications and async processing with Redis.', es: 'Jobs en background para emails, notificaciones y procesamiento asíncrono con Redis.' },
        },
      ],
      stack: [
        { layer: { en: 'Backend', es: 'Backend' }, techs: ['NestJS', 'Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'BullMQ', 'TypeORM', 'Docker'] },
        { layer: { en: 'Frontend', es: 'Frontend' }, techs: ['Next.js 14', 'React', 'Tailwind CSS', 'Zustand', 'Server Actions'] },
        { layer: { en: 'Mobile', es: 'Mobile' }, techs: ['Flutter', 'Dart', 'Riverpod', 'Clean Architecture', 'OpenStreetMap'] },
        { layer: { en: 'Services', es: 'Servicios' }, techs: ['Stripe', 'Firebase FCM', 'Azure Cloud', 'Vercel'] },
      ],
      screenshots: [
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-auth-login-2026-06-15-10_38_42.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-auth-register-2026-06-15-10_39_00.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-auth-forgot-password-2026-06-15-10_38_47.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-auth-disable-2fa-2026-06-15-10_38_53.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-trips-cmq70d9st000301nwtwf2nsn5-2026-06-15-10_37_29.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-trips-cmq70d9st000301nwtwf2nsn5-2026-06-15-10_37_39.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-trips-cmq70d9st000301nwtwf2nsn5-2026-06-15-10_37_52.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-trips-cmq70d9st000301nwtwf2nsn5-2026-06-15-10_37_59.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-trips-cmq70d9st000301nwtwf2nsn5-2026-06-15-10_38_09.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-trips-cmq70d9st000301nwtwf2nsn5-2026-06-15-10_38_34.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-overview-2026-06-15-10_39_15.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-overview-2026-06-15-10_39_20.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-overview-2026-06-15-10_45_14.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-calendar-2026-06-15-10_39_48.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-calendar-2026-06-15-10_39_56.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-trips-2026-06-15-10_39_32.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-trips-2026-06-15-10_39_38.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-trips-cmq70d9st000301nwtwf2nsn5-2026-06-15-10_45_41.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-trips-cmq70d9st000301nwtwf2nsn5-2026-06-15-10_46_06.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-trips-cmq70d9st000301nwtwf2nsn5-2026-06-15-10_46_26.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-my-trips-2026-06-15-10_40_05.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-my-trips-2026-06-15-10_40_10.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-my-trips-2026-06-15-10_40_29.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-my-trips-cmq70d9st000301nwtwf2nsn5-attendance-2026-06-15-10_40_19.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-my-trips-cmqfblsy2000g01od4rp3fb33-edit-2026-06-15-10_40_39.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-my-trips-cmqfblsy2000g01od4rp3fb33-edit-2026-06-15-10_40_46.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-private-trips-inbox-2026-06-15-10_41_30.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-analytics-2026-06-15-10_41_13.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-analytics-2026-06-15-10_41_25.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-cancellations-2026-06-15-10_42_13.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-customers-2026-06-15-10_42_18.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-customer-groups-2026-06-15-10_42_28.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-offers-2026-06-15-10_42_42.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-gallery-2026-06-15-10_42_52.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-reservations-2026-06-15-10_43_01.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-reservations-2026-06-15-10_46_15.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-support-2026-06-15-10_43_07.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-support-2026-06-15-10_47_18.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-support-2026-06-15-10_47_23.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-notifications-2026-06-15-10_43_13.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-notifications-2026-06-15-10_43_18.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-profile-2026-06-15-10_43_33.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-profile-2026-06-15-10_43_41.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-profile-2026-06-15-10_43_46.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-profile-2026-06-15-10_43_55.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-profile-2026-06-15-10_44_13.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-profile-2026-06-15-10_44_19.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-profile-2026-06-15-10_44_26.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-profile-2026-06-15-10_47_36.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-agency-cmplllra2000c01mmot2bkesq-2026-06-15-10_46_34.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-private-trips-2026-06-15-10_46_48.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-my-private-requests-2026-06-15-10_46_59.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-following-2026-06-15-10_47_03.png',
        '/projects/xplora-travel-images/web/screencapture-xplora-travel-net-dashboard-badges-2026-06-15-10_47_08.png',
      ],
    },
    {
      id: 'travel-rd-mobile',
      title: 'Xplora Travel Mobile',
      description: {
        en: 'Native cross-platform Flutter app for Xplora Travel with Clean Architecture, Riverpod, interactive maps, FCM push notifications, agency analytics dashboard, and offline image caching.',
        es: 'App Flutter multiplataforma para Xplora Travel con Clean Architecture, Riverpod, mapas interactivos, notificaciones push FCM, panel de analíticas para agencias y caché de imágenes offline.',
      } as LocalizedString,
      longDescription: {
        en: 'The Xplora Travel mobile app is the companion application for the Xplora Travel ecosystem, available for both iOS and Android. Built with Flutter and following Clean Architecture principles, it provides travelers and agencies with a seamless experience to browse destinations, book trips, track drivers in real time, and manage reservations. Offline-first caching ensures a smooth experience even with limited connectivity.',
        es: 'La app móvil de Xplora Travel es la aplicación complementaria del ecosistema Xplora Travel, disponible para iOS y Android. Construida con Flutter y siguiendo principios de Clean Architecture, ofrece a viajeros y agencias una experiencia fluida para explorar destinos, reservar viajes, rastrear conductores en tiempo real y gestionar reservas. El caché offline garantiza una experiencia suave incluso con conectividad limitada.',
      } as LocalizedString,
      image: '/projects/travel-rd-mobile-placeholder.svg',
      placeholderGradient: 'from-cyan-500 to-teal-400',
      heroGradient: 'from-cyan-600 via-teal-500 to-emerald-400',
      tags: ['Flutter', 'Dart', 'Riverpod', 'Clean Architecture', 'Firebase', 'OpenStreetMap'],
      category: 'mobile' as const,
      url: 'https://xplora-travel.net/trips',
      features: [
        {
          icon: '🏗️',
          title: { en: 'Clean Architecture', es: 'Clean Architecture' },
          desc: { en: 'Domain, data and presentation layers fully decoupled for scalability.', es: 'Capas de dominio, datos y presentación totalmente desacopladas para escalabilidad.' },
        },
        {
          icon: '📍',
          title: { en: 'Real-time Tracking', es: 'Rastreo en Tiempo Real' },
          desc: { en: 'Live driver location on interactive OpenStreetMap.', es: 'Ubicación del conductor en vivo sobre OpenStreetMap interactivo.' },
        },
        {
          icon: '🔔',
          title: { en: 'FCM Notifications', es: 'Notificaciones FCM' },
          desc: { en: 'Push alerts for booking confirmations, updates and reminders.', es: 'Alertas push para confirmaciones de reserva, actualizaciones y recordatorios.' },
        },
        {
          icon: '📈',
          title: { en: 'Analytics Dashboard', es: 'Panel de Analíticas' },
          desc: { en: 'Agency-specific metrics: revenue, trips completed, ratings.', es: 'Métricas por agencia: ingresos, viajes completados, calificaciones.' },
        },
        {
          icon: '📦',
          title: { en: 'Offline Caching', es: 'Caché Offline' },
          desc: { en: 'Images and data cached locally for low-connectivity scenarios.', es: 'Imágenes y datos cacheados localmente para escenarios de baja conectividad.' },
        },
        {
          icon: '🔐',
          title: { en: 'Secure Auth', es: 'Auth Segura' },
          desc: { en: 'JWT with refresh token rotation and biometric unlock support.', es: 'JWT con rotación de refresh tokens y soporte de desbloqueo biométrico.' },
        },
      ],
      stack: [
        { layer: { en: 'Framework', es: 'Framework' }, techs: ['Flutter', 'Dart'] },
        { layer: { en: 'State Management', es: 'Estado' }, techs: ['Riverpod', 'Clean Architecture', 'Repository Pattern'] },
        { layer: { en: 'Maps & Location', es: 'Mapas & Ubicación' }, techs: ['flutter_map', 'OpenStreetMap', 'Geolocator'] },
        { layer: { en: 'Services', es: 'Servicios' }, techs: ['Firebase FCM', 'Dio', 'Hive (offline cache)'] },
      ],
      screenshots: [
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 09.36.54.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 09.37.46.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.14.42.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.14.47.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.14.52.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.14.57.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.15.03.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.15.07.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.15.11.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.15.21.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.15.27.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.15.37.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.15.45.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.15.59.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.16.18.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.16.35.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.17.17.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.17.35.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.17.45.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.18.24.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.18.27.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.18.32.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.18.37.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.18.59.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.19.27.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.19.46.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.19.49.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.19.58.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.20.06.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.20.12.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.20.20.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.20.26.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.20.34.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.20.48.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.21.03.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.21.11.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.21.18.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.21.29.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.21.40.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.22.22.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.22.27.png',
        '/projects/xplora-travel-images/mobile/Simulator Screenshot - iPhone 17 - 2026-06-15 at 10.22.32.png',
      ],
    },
    {
      id: 'domino-app',
      title: 'Anotar Dominó - Capicúa',
      description: {
        en: 'Flutter app for iOS & Android to track dominó matches. Team/individual modes, special plays (Capicúa), match history, AdMob integration and dark/light themes.',
        es: 'App Flutter para iOS y Android para anotar partidas de dominó. Modos individual y parejas, jugadas especiales (Capicúa), historial, AdMob y temas oscuro/claro.',
      } as LocalizedString,
      longDescription: {
        en: 'Anotar Dominó - Capicúa is a Flutter mobile app that digitizes the experience of tracking dominó games, the most popular card game in the Dominican Republic. The app supports individual and team modes, tracks special plays like Capicúa (winning with double ends), maintains full match history, and integrates AdMob for monetization.',
        es: 'Anotar Dominó - Capicúa es una app Flutter que digitaliza la experiencia de anotar partidas de dominó, el juego de mesa más popular en República Dominicana. La app soporta modos individual y parejas, registra jugadas especiales como Capicúa (ganar con extremos dobles), mantiene historial completo e integra AdMob para monetización.',
      } as LocalizedString,
      image: '/projects/domino-placeholder.svg',
      placeholderGradient: 'from-amber-500 to-orange-400',
      heroGradient: 'from-amber-600 via-orange-500 to-red-400',
      tags: ['Flutter', 'Dart', 'AdMob', 'Clean Architecture', 'Provider'],
      category: 'mobile' as const,
      url: '#',
      appStore: 'https://apps.apple.com/do/app/anota-domin%C3%B3/id6750581858?l=en-GB',
      playStore: 'https://play.google.com/store/apps/details?id=com.mangeldevs.anotar_domino_juega_capicua&pcampaignid=web_share',
      features: [
        {
          icon: '👥',
          title: { en: 'Team & Individual Modes', es: 'Modos Parejas & Individual' },
          desc: { en: 'Play 1v1, 2v2 or free-for-all with custom player names.', es: 'Juega 1v1, 2v2 o todos contra todos con nombres personalizados.' },
        },
        {
          icon: '🏆',
          title: { en: 'Capicúa & Special Plays', es: 'Capicúa & Jugadas Especiales' },
          desc: { en: 'Automatic detection of Capicúa and other bonus plays with score multipliers.', es: 'Detección automática de Capicúa y otras jugadas con multiplicadores de puntaje.' },
        },
        {
          icon: '📋',
          title: { en: 'Match History', es: 'Historial de Partidas' },
          desc: { en: 'Full log of past matches with scores, winner and duration.', es: 'Registro completo de partidas anteriores con puntajes, ganador y duración.' },
        },
        {
          icon: '💰',
          title: { en: 'AdMob Integration', es: 'Integración AdMob' },
          desc: { en: 'Banner and interstitial ads for sustainable app monetization.', es: 'Anuncios banner e intersticiales para monetización sostenible de la app.' },
        },
        {
          icon: '🌙',
          title: { en: 'Dark / Light Themes', es: 'Temas Oscuro / Claro' },
          desc: { en: 'Automatic theme detection with manual override option.', es: 'Detección automática del tema con opción de cambio manual.' },
        },
      ],
      stack: [
        { layer: { en: 'Framework', es: 'Framework' }, techs: ['Flutter', 'Dart'] },
        { layer: { en: 'State & Architecture', es: 'Estado & Arquitectura' }, techs: ['Provider', 'Clean Architecture', 'Repository Pattern'] },
        { layer: { en: 'Monetization', es: 'Monetización' }, techs: ['Google AdMob', 'In-app purchases'] },
      ],
      screenshots: [
        '/projects/domino-images/Simulator Screenshot - iPhone 17 - 2026-06-14 at 23.02.06.png',
        '/projects/domino-images/Simulator Screenshot - iPhone 17 - 2026-06-14 at 23.02.08.png',
        '/projects/domino-images/Simulator Screenshot - iPhone 17 - 2026-06-14 at 23.02.19.png',
        '/projects/domino-images/Simulator Screenshot - iPhone 17 - 2026-06-14 at 23.02.23.png',
        '/projects/domino-images/Simulator Screenshot - iPhone 17 - 2026-06-14 at 23.02.27.png',
        '/projects/domino-images/Simulator Screenshot - iPhone 17 - 2026-06-14 at 23.02.33.png',
        '/projects/domino-images/Simulator Screenshot - iPhone 17 - 2026-06-14 at 23.02.37.png',
        '/projects/domino-images/Simulator Screenshot - iPhone 17 - 2026-06-14 at 23.02.43.png',
        '/projects/domino-images/Simulator Screenshot - iPhone 17 - 2026-06-14 at 23.02.46.png',
        '/projects/domino-images/Simulator Screenshot - iPhone 17 - 2026-06-14 at 23.02.49.png',
      ],
    },
    {
      id: 'appstore-resizer',
      title: 'App Store Resizer',
      description: {
        en: '100% client-side web tool to resize screenshots, generate app icons, and create image sets for App Store Connect (iOS) and Google Play. No server, no uploads.',
        es: 'Herramienta web 100% client-side para redimensionar screenshots, generar íconos y crear image sets para App Store Connect (iOS) y Google Play. Sin servidor ni subidas.',
      } as LocalizedString,
      longDescription: {
        en: 'App Store Resizer is a privacy-first developer tool that runs entirely in the browser. All image processing happens locally using the Canvas API — no images are ever sent to a server. It was built to solve a real pain point: preparing screenshots and icons for App Store Connect and Google Play requires specific sizes for dozens of device types, which is tedious to do manually. The tool automates this completely, from a single source image to a ready-to-submit ZIP.',
        es: 'App Store Resizer es una herramienta para desarrolladores que prioriza la privacidad y funciona completamente en el navegador. Todo el procesamiento de imágenes ocurre localmente usando Canvas API — ninguna imagen se envía a un servidor. Fue creada para resolver un problema real: preparar screenshots e íconos para App Store Connect y Google Play requiere tamaños específicos para docenas de tipos de dispositivos, lo que es tedioso de hacer manualmente.',
      } as LocalizedString,
      image: '/projects/appstore-resizer-placeholder.svg',
      placeholderGradient: 'from-sky-500 to-green-400',
      heroGradient: 'from-sky-600 via-blue-500 to-green-400',
      tags: ['Next.js', 'TypeScript', 'Canvas API', 'JSZip', 'Tailwind CSS', 'Vercel'],
      category: 'web' as const,
      url: 'https://app-store-resizer.vercel.app/',
      features: [
        {
          icon: '🔒',
          title: { en: '100% Client-Side', es: '100% Client-Side' },
          desc: { en: 'All processing in-browser via Canvas API. No uploads, no servers, full privacy.', es: 'Todo el procesamiento en el navegador vía Canvas API. Sin subidas, sin servidores, privacidad total.' },
        },
        {
          icon: '✂️',
          title: { en: 'Interactive Crop Editor', es: 'Editor de Recorte Interactivo' },
          desc: { en: 'Visually adjust crop for each device size before exporting.', es: 'Ajusta visualmente el recorte para cada tamaño de dispositivo antes de exportar.' },
        },
        {
          icon: '🎯',
          title: { en: 'Smart Auto-Detection', es: 'Auto-Detección Inteligente' },
          desc: { en: 'Detects the best platform and resolution match for your input image.', es: 'Detecta la mejor plataforma y resolución para tu imagen de entrada.' },
        },
        {
          icon: '📦',
          title: { en: 'Bulk ZIP Export', es: 'Exportación ZIP Masiva' },
          desc: { en: 'Download all assets in one organized ZIP, ready for Xcode or Android Studio.', es: 'Descarga todos los assets en un ZIP organizado, listo para Xcode o Android Studio.' },
        },
        {
          icon: '📱',
          title: { en: 'All iOS Sizes', es: 'Todos los Tamaños iOS' },
          desc: { en: 'iPhone, iPad, Apple Watch Ultra, macOS icons and App Store screenshots.', es: 'iPhone, iPad, Apple Watch Ultra, íconos macOS y screenshots de App Store.' },
        },
        {
          icon: '🤖',
          title: { en: 'Full Android Support', es: 'Soporte Android Completo' },
          desc: { en: 'mdpi to xxxhdpi launcher icons, Play Store banner and all screen sizes.', es: 'Íconos launcher mdpi a xxxhdpi, banner Play Store y todos los tamaños de pantalla.' },
        },
      ],
      stack: [
        { layer: { en: 'Frontend', es: 'Frontend' }, techs: ['Next.js', 'TypeScript', 'Tailwind CSS'] },
        { layer: { en: 'Image Processing', es: 'Procesamiento de Imagen' }, techs: ['Canvas API', 'Browser File API', 'Blob API'] },
        { layer: { en: 'Export', es: 'Exportación' }, techs: ['JSZip', 'FileSaver.js'] },
        { layer: { en: 'Deployment', es: 'Despliegue' }, techs: ['Vercel', 'Edge Network'] },
      ],
      screenshots: [
        '/projects/appstore-resizer-images/web/screencapture-app-store-resizer-vercel-app-2026-06-15-11_44_39.png',
        '/projects/appstore-resizer-images/web/screencapture-app-store-resizer-vercel-app-2026-06-15-11_44_45.png',
        '/projects/appstore-resizer-images/web/screencapture-app-store-resizer-vercel-app-2026-06-15-11_44_50.png',
      ],
    },
    {
      id: 'gestor-citas',
      title: 'Gestor de Citas — API',
      description: {
        en: 'Multi-tenant backend API for barbershop & salon appointment management. Built with Express.js: full auth, role-based users, appointment CRUD, FCM push notifications and Swagger docs.',
        es: 'API backend multi-tenant para gestión de citas en barberías y salones. Construido con Express.js: auth completa, usuarios por roles, CRUD de citas, notificaciones FCM y Swagger.',
      } as LocalizedString,
      longDescription: {
        en: 'Gestor de Citas is a production-ready backend API for managing barbershop and beauty salon appointments. Built as a multi-tenant system, each barbershop has its own isolated data space. The API handles the complete lifecycle: client registration, service catalog, appointment booking, status updates, and automated reminders via Firebase Cloud Messaging. A Swagger UI is integrated for easy exploration and client integration.',
        es: 'Gestor de Citas es una API backend lista para producción para gestionar citas en barberías y salones de belleza. Construida como sistema multi-tenant, cada barbería tiene su propio espacio de datos aislado. La API maneja el ciclo completo: registro de clientes, catálogo de servicios, reserva de citas, actualizaciones de estado y recordatorios automatizados vía Firebase Cloud Messaging. Incluye Swagger UI para exploración y documentación.',
      } as LocalizedString,
      image: '/projects/gestor-citas-placeholder.svg',
      placeholderGradient: 'from-emerald-600 to-green-400',
      heroGradient: 'from-emerald-700 via-green-500 to-teal-400',
      tags: ['Express.js', 'Node.js', 'JWT', 'FCM', 'Swagger', 'REST API', 'Multi-tenant'],
      category: 'web' as const,
      url: '#',
      features: [
        {
          icon: '🔐',
          title: { en: 'Complete Auth System', es: 'Sistema de Auth Completo' },
          desc: { en: 'Login with email or username, refresh tokens, logout and password recovery.', es: 'Login con email o username, refresh tokens, logout y recuperación de contraseña.' },
        },
        {
          icon: '🏢',
          title: { en: 'Multi-tenant', es: 'Multi-tenant' },
          desc: { en: 'Each barbershop has isolated data, staff and configuration.', es: 'Cada barbería tiene datos, personal y configuración aislados.' },
        },
        {
          icon: '📅',
          title: { en: 'Appointment CRUD', es: 'CRUD de Citas' },
          desc: { en: 'Full lifecycle: create, read, update, cancel with status tracking.', es: 'Ciclo completo: crear, leer, actualizar, cancelar con seguimiento de estado.' },
        },
        {
          icon: '💈',
          title: { en: 'Dynamic Pricing', es: 'Precios Dinámicos' },
          desc: { en: 'Service categories with configurable prices per salon and service type.', es: 'Categorías de servicios con precios configurables por salón y tipo de servicio.' },
        },
        {
          icon: '🔔',
          title: { en: 'FCM Notifications', es: 'Notificaciones FCM' },
          desc: { en: 'Real-time push alerts for appointment reminders and status changes.', es: 'Alertas push en tiempo real para recordatorios de citas y cambios de estado.' },
        },
        {
          icon: '📖',
          title: { en: 'Swagger UI Docs', es: 'Documentación Swagger UI' },
          desc: { en: 'Interactive API documentation for all endpoints with example payloads.', es: 'Documentación interactiva de todos los endpoints con payloads de ejemplo.' },
        },
      ],
      stack: [
        { layer: { en: 'API', es: 'API' }, techs: ['Express.js', 'Node.js', 'TypeScript'] },
        { layer: { en: 'Auth & Security', es: 'Auth & Seguridad' }, techs: ['JWT', 'bcrypt', 'Refresh Tokens', 'Role-based Access'] },
        { layer: { en: 'Database', es: 'Base de Datos' }, techs: ['PostgreSQL', 'Prisma ORM'] },
        { layer: { en: 'Services', es: 'Servicios' }, techs: ['Firebase FCM', 'Nodemailer', 'Swagger UI', 'Vercel'] },
      ],
      screenshots: [],
    },
    {
      id: 'barbershop-app',
      title: 'Barbershop Booking App',
      description: {
        en: 'Full-featured Flutter app for barbershop reservations with multi-role system (Client, Employee, Manager), OAuth, dynamic pricing by age group, walk-in appointments and real-time FCM notifications.',
        es: 'App Flutter completa para reservas de barbería con sistema multi-rol (Cliente, Empleado, Manager), OAuth, precios dinámicos por edad, citas walk-in y notificaciones FCM en tiempo real.',
      } as LocalizedString,
      longDescription: {
        en: 'Barbershop Booking App is the Flutter companion to the Gestor de Citas API. It provides three completely different experiences based on the user role: Clients browse services and book appointments, Employees manage their daily schedule and update appointment status, and Managers get a full business dashboard with walk-in creation, staff management, and analytics. Google and Apple OAuth are supported alongside traditional email/password login.',
        es: 'Barbershop Booking App es la app Flutter complementaria a la API Gestor de Citas. Provee tres experiencias completamente diferentes según el rol del usuario: los Clientes exploran servicios y reservan citas, los Empleados gestionan su agenda diaria y actualizan el estado de citas, y los Managers tienen un panel de negocio completo con creación de walk-ins, gestión de personal y analíticas.',
      } as LocalizedString,
      image: '/projects/barbershop-placeholder.svg',
      placeholderGradient: 'from-pink-600 to-orange-400',
      heroGradient: 'from-pink-700 via-rose-500 to-orange-400',
      tags: ['Flutter', 'Dart', 'Firebase', 'FCM', 'Google OAuth', 'Clean Architecture', 'Provider'],
      category: 'mobile' as const,
      url: '#',
      features: [
        {
          icon: '👥',
          title: { en: 'Multi-Role System', es: 'Sistema Multi-Rol' },
          desc: { en: 'Client, Employee and Manager roles with completely different UX per role.', es: 'Roles Cliente, Empleado y Manager con UX completamente diferente por rol.' },
        },
        {
          icon: '🔐',
          title: { en: 'OAuth Login', es: 'Login OAuth' },
          desc: { en: 'Google, Apple and Guest access with full role-based permission control.', es: 'Acceso con Google, Apple e invitado con control de permisos por rol.' },
        },
        {
          icon: '🚶',
          title: { en: 'Walk-In System', es: 'Sistema Walk-In' },
          desc: { en: 'Managers create instant appointments for unregistered clients with minimal info.', es: 'Los managers crean citas instantáneas para clientes no registrados con info mínima.' },
        },
        {
          icon: '💰',
          title: { en: 'Dynamic Pricing by Age', es: 'Precios Dinámicos por Edad' },
          desc: { en: 'Automatic price calculation for child, teen and adult service tiers.', es: 'Cálculo automático de precios para niveles infantil, adolescente y adulto.' },
        },
        {
          icon: '🔔',
          title: { en: 'Real-time Notifications', es: 'Notificaciones en Tiempo Real' },
          desc: { en: 'FCM alerts for new bookings, status changes and walk-in assignments.', es: 'Alertas FCM para nuevas reservas, cambios de estado y asignaciones walk-in.' },
        },
        {
          icon: '📊',
          title: { en: 'Business Analytics', es: 'Analíticas de Negocio' },
          desc: { en: 'Manager dashboard with revenue, staff performance and appointment metrics.', es: 'Panel de manager con ingresos, rendimiento del personal y métricas de citas.' },
        },
      ],
      stack: [
        { layer: { en: 'Framework', es: 'Framework' }, techs: ['Flutter', 'Dart'] },
        { layer: { en: 'Auth', es: 'Auth' }, techs: ['Google OAuth', 'Apple Sign-In', 'Firebase Auth'] },
        { layer: { en: 'State & Architecture', es: 'Estado & Arquitectura' }, techs: ['Provider', 'Clean Architecture', 'Repository Pattern'] },
        { layer: { en: 'Services', es: 'Servicios' }, techs: ['Firebase FCM', 'REST API (Dio)', 'Google Maps'] },
      ],
      screenshots: [],
    },
    {
      id: 'loancore',
      title: 'LoanCore SaaS',
      description: {
        en: 'Multi-tenant loan & membership management platform built on Clean Architecture, DDD and CQRS. Features dual-gate authorization, concurrent session control, integrated helpdesk chat, and a Next.js frontend with Shadcn UI.',
        es: 'Plataforma SaaS multi-tenant de gestión de préstamos y membresías bajo Clean Architecture, DDD y CQRS. Autorización dual, control de sesiones concurrentes, helpdesk integrado y frontend Next.js con Shadcn UI.',
      } as LocalizedString,
      longDescription: {
        en: 'LoanCore is a production SaaS platform used by financial cooperatives and lending companies in the Dominican Republic. Built on .NET Core with Clean Architecture, DDD and CQRS via MediatR, it handles the complete loan lifecycle: member onboarding, credit evaluation, loan disbursement, payment tracking, and collections. The dual-gate authorization system separates platform-level admin from tenant-level manager access. Concurrent session control prevents account sharing.',
        es: 'LoanCore es una plataforma SaaS en producción usada por cooperativas financieras y empresas de préstamos en República Dominicana. Construido sobre .NET Core con Clean Architecture, DDD y CQRS vía MediatR, maneja el ciclo completo del préstamo: incorporación de socios, evaluación crediticia, desembolso, seguimiento de pagos y cobranza. El sistema de autorización dual separa el acceso admin a nivel plataforma del acceso manager a nivel tenant.',
      } as LocalizedString,
      image: '/projects/loancore-placeholder.svg',
      placeholderGradient: 'from-violet-600 to-purple-400',
      heroGradient: 'from-violet-700 via-purple-500 to-indigo-400',
      tags: ['.NET Core', 'Clean Architecture', 'CQRS', 'DDD', 'Next.js', 'PostgreSQL', 'JWT', 'MediatR'],
      category: 'architecture' as const,
      url: 'https://portal.loancore.net/es',
      features: [
        {
          icon: '🏗️',
          title: { en: 'Clean Arch + DDD + CQRS', es: 'Clean Arch + DDD + CQRS' },
          desc: { en: 'Fully decoupled layers with domain events, aggregates and MediatR command/query separation.', es: 'Capas totalmente desacopladas con eventos de dominio, agregados y separación comando/query con MediatR.' },
        },
        {
          icon: '🔐',
          title: { en: 'Dual-Gate Authorization', es: 'Autorización Dual' },
          desc: { en: 'Platform-level super-admin and tenant-level manager with separate JWT scopes.', es: 'Super-admin a nivel plataforma y manager a nivel tenant con scopes JWT separados.' },
        },
        {
          icon: '🔄',
          title: { en: 'Session Control', es: 'Control de Sesiones' },
          desc: { en: 'Concurrent session detection and enforcement — prevents account sharing.', es: 'Detección y control de sesiones concurrentes — previene el compartir cuentas.' },
        },
        {
          icon: '💬',
          title: { en: 'Helpdesk Chat', es: 'Chat de Helpdesk' },
          desc: { en: 'Integrated support chat between tenants and platform admin.', es: 'Chat de soporte integrado entre tenants y el admin de plataforma.' },
        },
        {
          icon: '💳',
          title: { en: 'Full Loan Lifecycle', es: 'Ciclo Completo de Préstamo' },
          desc: { en: 'Member onboarding, credit evaluation, disbursement, payments and collections.', es: 'Incorporación de socios, evaluación crediticia, desembolso, pagos y cobranza.' },
        },
        {
          icon: '🎨',
          title: { en: 'Next.js + Shadcn UI', es: 'Next.js + Shadcn UI' },
          desc: { en: 'Modern frontend with server components, dark mode and accessible UI components.', es: 'Frontend moderno con server components, modo oscuro y componentes UI accesibles.' },
        },
      ],
      stack: [
        { layer: { en: 'Backend', es: 'Backend' }, techs: ['.NET Core', 'C#', 'MediatR', 'Clean Architecture', 'CQRS', 'DDD'] },
        { layer: { en: 'Database', es: 'Base de Datos' }, techs: ['PostgreSQL', 'Entity Framework Core', 'Redis (sessions)'] },
        { layer: { en: 'Frontend', es: 'Frontend' }, techs: ['Next.js', 'TypeScript', 'Shadcn UI', 'Tailwind CSS'] },
        { layer: { en: 'Auth & Security', es: 'Auth & Seguridad' }, techs: ['JWT', 'Refresh Tokens', 'Role-based Access', 'Concurrent Session Control'] },
      ],
      screenshots: [],
    },
  ] as ProjectDetail[],

  experience: [
    {
      role: { en: 'Founder & Lead Engineer', es: 'Fundador e ingeniero principal' } as LocalizedString,
      company: 'CoreWave Solutions Tech',
      period: '2025 – Present',
      location: 'República Dominicana',
      description: {
        en: 'Founded a software studio that builds and operates its own products: a multi-tenant point of sale with accounting (CoreWave POS), a school-transport SaaS with live GPS (TrackiGo), a multi-agent WhatsApp platform (CoreWave WA), and games and apps published on the App Store and Google Play. Runs its own infrastructure with Docker, Coolify and Cloudflare, and builds AI agents and multi-model orchestration into the products.',
        es: 'Fundé un estudio de software que construye y opera sus propios productos: un punto de venta multiempresa con contabilidad (CoreWave POS), un SaaS de transporte escolar con GPS en vivo (TrackiGo), una plataforma de WhatsApp multiagente (CoreWave WA) y juegos y apps publicados en App Store y Google Play. Opera su propia infraestructura con Docker, Coolify y Cloudflare, e integra agentes de IA y orquestación de modelos en los productos.',
      } as LocalizedString,
      tech: ['NestJS', 'Next.js', 'Flutter', 'PostgreSQL', 'Redis', 'Godot', 'Docker', 'Coolify', 'AI Agents', 'MCP'],
    },
    {
      role: { en: 'Senior Fullstack Engineer', es: 'Ingeniero Fullstack Senior' } as LocalizedString,
      company: 'Humano Seguros',
      period: 'Feb 2024 – Present',
      location: 'República Dominicana (Remoto)',
      description: {
        en: 'Improved the codebase by fixing critical bugs with TypeScript and Jest. Designed and integrated services for mobile, web, and desktop platforms on Azure Cloud. Built high-performance backend apps with .NET Core and improved scalability via microservices architecture.',
        es: 'Mejoré el código base corrigiendo errores críticos con TypeScript y Jest. Diseñé e integré servicios para plataformas móvil, web y escritorio en Azure Cloud. Construí apps backend de alto rendimiento con .NET Core y mejoré la escalabilidad con arquitectura de microservicios.',
      } as LocalizedString,
      tech: ['.NET Core', 'React 18', 'Angular', 'NestJS', 'Node.js', 'SQL Server', 'MongoDB', 'PostgreSQL', 'Azure Cloud', 'Docker'],
    },
    {
      role: { en: 'Backend / Frontend / Mobile Software Engineer', es: 'Ingeniero de Software Backend / Frontend / Móvil' } as LocalizedString,
      company: 'Caja de Ahorros de Panamá (via INSOLTECH)',
      period: '2025 – 2026',
      location: 'Panamá (Remoto)',
      description: {
        en: 'Worked on core-banking integration flows for the bank\'s new web and mobile platforms across backend, frontend and mobile. Built connections with external banks and third-party services in a single app, including Panama\'s national payment systems Yappy, Kuara and Xpress. Developed a money-transfer mobile app on a microservices architecture for reliability and scale.',
        es: 'Trabajé en los flujos de integración con la banca central (core banking) para las nuevas plataformas web y móviles del banco, en backend, frontend y móvil. Construí conexiones con entidades bancarias externas y servicios de terceros en una misma aplicación, incluidos los sistemas de pago nacionales Yappy, Kuara y Xpress. Desarrollé una app móvil de transferencias de dinero sobre una arquitectura de microservicios.',
      } as LocalizedString,
      tech: ['C#', '.NET Core', 'React', 'Angular', 'Node.js', 'Flutter', 'Swift', 'Java', 'RabbitMQ', 'Couchbase', 'Docker'],
    },
    {
      role: { en: 'Fullstack Engineer', es: 'Ingeniero Fullstack' } as LocalizedString,
      company: 'Wepsys SRL',
      period: 'Feb 2022 – Feb 2024',
      location: 'República Dominicana (Híbrido)',
      description: {
        en: 'Developed and maintained web apps with Angular and .NET Core. Implemented RabbitMQ messaging between microservices and modeled and automated business processes with BPMN.js, delivering high-performance, scalable solutions.',
        es: 'Desarrollé y mantuve aplicaciones web con Angular y .NET Core. Implementé mensajería con RabbitMQ entre microservicios y modelé y automaticé procesos de negocio con BPMN.js, con soluciones de alto rendimiento y escalables.',
      } as LocalizedString,
      tech: ['Angular', '.NET Core', 'Node.js', 'React', 'Flutter', 'Swift', 'Java', 'RabbitMQ', 'MongoDB', 'Docker'],
    },
    {
      role: { en: 'Backend Engineer / Dynamics 365 Developer', es: 'Ingeniero Backend / Desarrollador Dynamics 365' } as LocalizedString,
      company: 'LogicOne SRL',
      period: 'Aug 2017 – May 2022',
      location: 'República Dominicana (Presencial)',
      description: {
        en: 'Took part in the full migration to Microsoft services including Dynamics 365 CRM. Used Power BI for analytics and reporting and automated business processes. Built RESTful APIs as backend for web applications, improving scalability and cutting latency by 10%.',
        es: 'Colaboré en la migración completa a servicios Microsoft, incluido Dynamics 365 CRM. Usé Power BI para analítica y reportes y automaticé procesos de negocio. Desarrollé APIs RESTful como backend de aplicaciones web, mejorando la escalabilidad y reduciendo la latencia un 10%.',
      } as LocalizedString,
      tech: ['.NET Core', 'C#', 'Azure', 'Dynamics 365 CRM', 'Power BI', 'SQL Server', 'MySQL'],
    },
  ],

  testimonials: [] as { quote: LocalizedString; author: string; title: LocalizedString }[],
  certifications: [
    { name: 'JavaScript Moderno', issuer: 'Udemy', year: 2022, url: '#' },
    { name: 'React.js & Next.js', issuer: 'Udemy', year: 2022, url: '#' },
    { name: 'NestJS & Node.js', issuer: 'Udemy', year: 2023, url: '#' },
    { name: 'Flutter', issuer: 'Udemy', year: 2023, url: '#' },
    { name: 'Prompt Engineering', issuer: 'Platzi', year: 2024, url: '#' },
    { name: 'Unit Testing con C# y .NET', issuer: 'Platzi', year: 2024, url: '#' },
  ],

  education: [
    { institution: 'UNAPEC', degree: { en: 'Software Engineering', es: 'Ingeniería de Software' } as LocalizedString, year: '' },
    { institution: 'ITLA', degree: { en: 'Programming & SQL Server', es: 'Programación & SQL Server' } as LocalizedString, year: '' },
  ],

  metrics: {
    years: 9,
    projects: 25,
    technologies: 40,
  },
} as const
