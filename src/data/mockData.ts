import { Category, Professional, ServiceRequest, ChatSession, Coupon, Notification } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'empreiteiros', name: 'Empreiteiros', icon: 'HardHat', count: 42, popular: true },
  { id: 'pedreiros', name: 'Pedreiros', icon: 'Hammer', count: 128, popular: true },
  { id: 'pintores', name: 'Pintores', icon: 'Paintbrush', count: 95, popular: true },
  { id: 'eletricistas', name: 'Eletricistas', icon: 'Zap', count: 110, popular: true },
  { id: 'encanadores', name: 'Encanadores', icon: 'Droplet', count: 84, popular: true },
  { id: 'jardineiros', name: 'Jardineiros', icon: 'Trees', count: 62 },
  { id: 'faxineiras', name: 'Faxineiras / Diaristas', icon: 'Sparkles', count: 140, popular: true },
  { id: 'gesseiros', name: 'Gesseiros', icon: 'Layers', count: 48 },
  { id: 'marceneiros', name: 'Marceneiros', icon: 'Ruler', count: 56 },
  { id: 'serralheiros', name: 'Serralheiros', icon: 'Shield', count: 39 },
  { id: 'azulejistas', name: 'Azulejistas', icon: 'Grid', count: 67 },
  { id: 'instaladores', name: 'Instaladores', icon: 'Wrench', count: 88 },
  { id: 'montadores', name: 'Montadores de Móveis', icon: 'Box', count: 92, popular: true },
  { id: 'servicos_gerais', name: 'Serviços Gerais', icon: 'Briefcase', count: 115 },
  { id: 'reformas', name: 'Reformas Gerais', icon: 'Home', count: 130, popular: true },
  { id: 'ar_condicionado', name: 'Ar-condicionado', icon: 'Wind', count: 73 },
  { id: 'piscinas', name: 'Piscinas', icon: 'Waves', count: 28 },
  { id: 'telhados', name: 'Telhados', icon: 'Home', count: 45 },
];

export const MOCK_PROFESSIONALS: Professional[] = [
  {
    id: 'pro-1',
    name: 'Carlos Eduardo Silva',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300',
    title: 'Mestre de Obras e Empreiteiro Especializado',
    categories: ['empreiteiros', 'pedreiros', 'reformas'],
    rating: 4.9,
    reviewCount: 87,
    completedJobs: 142,
    verified: true,
    city: 'São Paulo',
    neighborhood: 'Pinheiros',
    distanceKm: 2.4,
    lat: -23.5617,
    lng: -46.6822,
    experienceYears: 14,
    hourlyRate: 110,
    avgPriceRange: 'R$ 100 - R$ 150 / hora',
    bio: 'Mais de 14 anos de experiência em engenharia prática, construção civil, reformas estruturais de alto padrão em apartamentos e residências. Equipe completa de pedreiros e gesseiros.',
    phone: '(11) 98877-6655',
    whatsapp: '5511988776655',
    skills: ['Avenaria Estrutural', 'Fundação', 'Piso Elevado', 'Gerenciamento de Obra', 'Instalação Hidráulica'],
    availableForEmergency: true,
    approvalStatus: 'approved',
    documentsSubmitted: true,
    ratingBreakdown: {
      punctuality: 4.9,
      quality: 5.0,
      communication: 4.8,
      value: 4.8,
    },
    portfolio: [
      {
        id: 'p1',
        title: 'Reformas Integrada Moema',
        description: 'Reforma completa de apartamento 120m², troca de piso, integração de varanda e alvenaria.',
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800',
        category: 'reformas',
      },
      {
        id: 'p2',
        title: 'Construção de Casa Moderna em Condomínio',
        description: 'Execução de alvenaria estrutural, laje nervurada e acabamento em cimento queimado.',
        image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800',
        category: 'empreiteiros',
      },
      {
        id: 'p3',
        title: 'Instalação de Porcelanato Retificado',
        description: 'Assentamento de piso grande formato 120x120cm em área social com junta fina.',
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800',
        category: 'pedreiros',
      }
    ],
    reviews: [
      {
        id: 'r1',
        clientName: 'Mariana Costa',
        clientAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        date: '12 de Julho de 2026',
        comment: 'O Carlos e sua equipe entregaram a reforma da minha cozinha 3 dias antes do prazo! Organizados, limpos e extremamente atenciosos com o acabamento.',
        serviceProvided: 'Reforma de Cozinha e Alvenaria',
        photos: ['https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=600'],
      },
      {
        id: 'r2',
        clientName: 'Roberto Almeida',
        clientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        date: '28 de Junho de 2026',
        comment: 'Profissional diferenciado no mercado da construção. Transparente nos orçamentos e não cobra nada sem avisar antes. Recomendo muito!',
        serviceProvided: 'Empreitada Residencial',
      }
    ]
  },
  {
    id: 'pro-2',
    name: 'Juliana Mendes Faria',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    title: 'Pintora Profissional e Efeitos Decorativos',
    categories: ['pintores', 'servicos_gerais'],
    rating: 5.0,
    reviewCount: 64,
    completedJobs: 98,
    verified: true,
    city: 'São Paulo',
    neighborhood: 'Vila Madalena',
    distanceKm: 1.8,
    lat: -23.5532,
    lng: -46.6911,
    experienceYears: 8,
    hourlyRate: 85,
    avgPriceRange: 'R$ 70 - R$ 95 / hora',
    bio: 'Especialista em pintura residencial interior e exterior, aplicação de cimento queimado, textura gel, marmorato, papel de parede e pintura em grandes superfícies com airless.',
    phone: '(11) 97766-5544',
    whatsapp: '5511977665544',
    skills: ['Cimento Queimado', 'Pintura Airless', 'Pintura Epóxi', 'Lavagem de Fachadas', 'Tratamento de Trincas'],
    availableForEmergency: false,
    approvalStatus: 'approved',
    documentsSubmitted: true,
    ratingBreakdown: {
      punctuality: 5.0,
      quality: 5.0,
      communication: 5.0,
      value: 4.9,
    },
    portfolio: [
      {
        id: 'p4',
        title: 'Pintura Aconchegante Vila Nova Conceição',
        description: 'Aplicação de paleta terracota fosca com isolamento perfeito de pisos e móveis.',
        image: 'https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?auto=format&fit=crop&q=80&w=800',
        category: 'pintores',
      },
      {
        id: 'p5',
        title: 'Efeito Marmorato em Parede de Destaque',
        description: 'Pintura especial efeito mármore nero com polimento e impermeabilização.',
        image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&q=80&w=800',
        category: 'pintores',
      }
    ],
    reviews: [
      {
        id: 'r3',
        clientName: 'Fernando Ramos',
        clientAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        date: '02 de Julho de 2026',
        comment: 'A Juliana é uma artista! Deixou a parede de cimento queimado perfeita na sala. Sem sujeira e com acabamento impecável nos rodapés.',
        serviceProvided: 'Pintura Decorativa',
      }
    ]
  },
  {
    id: 'pro-3',
    name: 'Ricardo Oliveira (EletroFix)',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300',
    title: 'Eletricista Credenciado NBR-5410',
    categories: ['eletricistas', 'servicos_gerais', 'ar_condicionado'],
    rating: 4.8,
    reviewCount: 112,
    completedJobs: 210,
    verified: true,
    city: 'São Paulo',
    neighborhood: 'Jardins',
    distanceKm: 3.1,
    lat: -23.5688,
    lng: -46.6622,
    experienceYears: 12,
    hourlyRate: 95,
    avgPriceRange: 'R$ 80 - R$ 120 / hora',
    bio: 'Eletricista residencial e predial com registro no CFT. Instalação de quadros elétricos de disjuntores, carregadores de carro elétrico (EV), automação inteligente residencial e manutenção 24h.',
    phone: '(11) 96655-4433',
    whatsapp: '5511966554433',
    skills: ['Quadro Elétrico NR-10', 'Automação Tuya/Zigbee', 'Wallbox EV Charger', 'Iluminação LED Sanca', 'Aterramento '],
    availableForEmergency: true,
    approvalStatus: 'approved',
    documentsSubmitted: true,
    ratingBreakdown: {
      punctuality: 4.8,
      quality: 4.9,
      communication: 4.7,
      value: 4.8,
    },
    portfolio: [
      {
        id: 'p6',
        title: 'Modernização de Quadro de Distribuição',
        description: 'Troca de fiação antiga e instalação de disjuntores DIN com proteção DR e DPS.',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800',
        category: 'eletricistas',
      }
    ],
    reviews: [
      {
        id: 'r4',
        clientName: 'Beatriz Vasconcelos',
        clientAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        date: '15 de Julho de 2026',
        comment: 'Atendeu um chamado de emergência de disjuntor caindo num domingo de noite! Descobriu o curto-circuito em 20 minutos. Nota 10!',
        serviceProvided: 'Reparo elétrico urgente',
      }
    ]
  },
  {
    id: 'pro-4',
    name: 'Marcos Encanamentos & Caça-Vazamentos',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300',
    title: 'Encanador e Mestre Hidráulico',
    categories: ['encanadores', 'piscinas'],
    rating: 4.9,
    reviewCount: 95,
    completedJobs: 175,
    verified: true,
    city: 'São Paulo',
    neighborhood: 'Moema',
    distanceKm: 4.2,
    lat: -23.6011,
    lng: -46.6620,
    experienceYears: 16,
    hourlyRate: 100,
    avgPriceRange: 'R$ 90 - R$ 130 / hora',
    bio: 'Localização não destrutiva de vazamentos por ultra-som geofone. Troca de tubulações em PPR, PEX e PVC, instalação de pressurizadores, aquecedores a gás e desentupimento técnico.',
    phone: '(11) 95544-3322',
    whatsapp: '5511955443322',
    skills: ['Caça-Vazamento Geofone', 'Tubulação PEX & PPR', 'Aquecedor a Gás', 'Desentupimento', 'Pressurizadores'],
    availableForEmergency: true,
    approvalStatus: 'approved',
    documentsSubmitted: true,
    ratingBreakdown: {
      punctuality: 5.0,
      quality: 4.9,
      communication: 4.8,
      value: 4.8,
    },
    portfolio: [
      {
        id: 'p7',
        title: 'Instalação de Rede PEX para Água Quente',
        description: 'Instalação completa de tubulação flexível em reforma de banheiro master.',
        image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
        category: 'encanadores',
      }
    ],
    reviews: [
      {
        id: 'r5',
        clientName: 'Gabriel Martins',
        clientAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        date: '20 de Julho de 2026',
        comment: 'Achei que teria que quebrar a parede da sala inteira, mas com o aparelho o Marcos achou o ponto exato do vazamento no banheiro. Economizei milhares de reais.',
        serviceProvided: 'Detecção de Vazamento com Geofone',
      }
    ]
  },
  {
    id: 'pro-5',
    name: 'Ana Paula Resende & Equipe',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300',
    title: 'Limpeza Residencial e Pós-Obra Especializada',
    categories: ['faxineiras', 'diaristas', 'servicos_gerais'],
    rating: 4.95,
    reviewCount: 158,
    completedJobs: 310,
    verified: true,
    city: 'São Paulo',
    neighborhood: 'Itaim Bibi',
    distanceKm: 3.8,
    lat: -23.5833,
    lng: -46.6788,
    experienceYears: 7,
    hourlyRate: 65,
    avgPriceRange: 'R$ 180 - R$ 280 / diária',
    bio: 'Serviços de diaristas e equipe treinada para limpeza profunda pós-obra, pré-mudança, limpeza de estofados e manutenção quinzenal em apartamentos e casas de alto padrão.',
    phone: '(11) 94433-2211',
    whatsapp: '5511944332211',
    skills: ['Pós-Obra Detalhada', 'Higienização de Vidros', 'Organização Personalizada', 'Limpeza de Estofados'],
    availableForEmergency: false,
    approvalStatus: 'approved',
    documentsSubmitted: true,
    ratingBreakdown: {
      punctuality: 5.0,
      quality: 5.0,
      communication: 4.9,
      value: 4.9,
    },
    portfolio: [
      {
        id: 'p8',
        title: 'Limpeza Pós-Obra Triplex Jardins',
        description: 'Remoção de respingos de tinta, rejunte, limpeza fina de caixilhos e vidros.',
        image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800',
        category: 'faxineiras',
      }
    ],
    reviews: [
      {
        id: 'r6',
        clientName: 'Patricia Siqueira',
        clientAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        date: '25 de Julho de 2026',
        comment: 'Sensacional. A casa ficou cheirosa, brilhando e impecável após a reforma. O cuidado com os espelhos e porcelanato foi fantástico.',
        serviceProvided: 'Limpeza Pós-Obra',
      }
    ]
  },
  {
    id: 'pro-6',
    name: 'Luciano Gesso & Drywall',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300',
    title: 'Gesseiro e Especialista em Sancas e Rebaixamento',
    categories: ['gesseiros', 'reformas'],
    rating: 4.85,
    reviewCount: 43,
    completedJobs: 79,
    verified: true,
    city: 'São Paulo',
    neighborhood: 'Perdizes',
    distanceKm: 4.9,
    lat: -23.5355,
    lng: -46.6711,
    experienceYears: 10,
    hourlyRate: 80,
    avgPriceRange: 'R$ 75 - R$ 110 / m²',
    bio: 'Montagem de teto rebaixado em gesso acartonado (drywall), sancas abertas e fechadas com rasgo de luz, cortineiro embutido, divisórias acústicas e placas 3D em gesso.',
    phone: '(11) 93322-1100',
    whatsapp: '5511933221100',
    skills: ['Drywall RU & RF', 'Sanca Iluminada', 'Placas 3D Gesso', 'Isolamento Acústico ST', 'Cortineiro'],
    availableForEmergency: false,
    approvalStatus: 'approved',
    documentsSubmitted: true,
    ratingBreakdown: {
      punctuality: 4.8,
      quality: 4.9,
      communication: 4.8,
      value: 4.8,
    },
    portfolio: [
      {
        id: 'p9',
        title: 'Forro Drywall com Rasgo de Luz em L',
        description: 'Execução de projeto luminotécnico em drywall com nichos para iluminação fita LED.',
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
        category: 'gesseiros',
      }
    ],
    reviews: [
      {
        id: 'r7',
        clientName: 'Vinicius Prado',
        clientAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        date: '18 de Julho de 2026',
        comment: 'O alinhamento do gesso ficou perfeito, retinho de ponta a ponta. A fita de LED encaixou como uma luva. Recomendo de olhos fechados!',
        serviceProvided: 'Forro de Gesso Drywall',
      }
    ]
  },
  {
    id: 'pro-7',
    name: 'Marcenaria Design & Arte',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=300',
    title: 'Marceneiro e Móveis Planejados de Alto Padrão',
    categories: ['marceneiros', 'montadores'],
    rating: 4.9,
    reviewCount: 51,
    completedJobs: 88,
    verified: true,
    city: 'São Paulo',
    neighborhood: 'Vila Olímpia',
    distanceKm: 5.5,
    lat: -23.5955,
    lng: -46.6855,
    experienceYears: 15,
    hourlyRate: 120,
    avgPriceRange: 'Sob Consulta / Projeto',
    bio: 'Projetos sob medida em MDF ultra, lâmina de madeira natural, serralharia fina integrada e laca automotiva. Cozinhas gourmet, closets e painéis ripados.',
    phone: '(11) 92211-0099',
    whatsapp: '5511922110099',
    skills: ['MDF Naval e Ultra', 'Laca Automotiva', 'Painel Ripado', 'Amortecedores Blum', 'Fitas LED Embutidas'],
    availableForEmergency: false,
    approvalStatus: 'approved',
    documentsSubmitted: true,
    ratingBreakdown: {
      punctuality: 4.9,
      quality: 5.0,
      communication: 4.9,
      value: 4.7,
    },
    portfolio: [
      {
        id: 'p10',
        title: 'Cozinha Planejada Cinza Sagrado e Madeira',
        description: 'Armários planejados com ferragens Blum de toque, cristaleira em perfil de alumínio e vidro refletivo.',
        image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
        category: 'marceneiros',
      }
    ],
    reviews: [
      {
        id: 'r8',
        clientName: 'Claudia Hoffman',
        clientAvatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        date: '10 de Julho de 2026',
        comment: 'Excelente acabamento nas gavetas e puxadores ocultos. Ficou idêntico ao render 3D da minha arquiteta.',
        serviceProvided: 'Móveis Planejados para Cozinha',
      }
    ]
  },
  {
    id: 'pro-8',
    name: 'Alexandre Ar-Condicionado & Climatização',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
    title: 'Técnico Especialista em Inverter e VRF',
    categories: ['ar_condicionado', 'instaladores'],
    rating: 4.92,
    reviewCount: 78,
    completedJobs: 160,
    verified: true,
    city: 'São Paulo',
    neighborhood: 'Santana',
    distanceKm: 6.2,
    lat: -23.5022,
    lng: -46.6255,
    experienceYears: 11,
    hourlyRate: 90,
    avgPriceRange: 'R$ 250 - R$ 450 por instalação',
    bio: 'Instalação, higienização com laudo bactericida, carga de gás ecológico R410a/R32 e infraestrutura embutida para aparelhos Split, Multi-Split e VRF.',
    phone: '(11) 91100-9988',
    whatsapp: '5511911009988',
    skills: ['Bomba de Vácuo Térmica', 'Limpeza Antibacteriana', 'Carga de Gás R32/R410', 'Infra Tubulação Cobre'],
    availableForEmergency: true,
    approvalStatus: 'approved',
    documentsSubmitted: true,
    ratingBreakdown: {
      punctuality: 5.0,
      quality: 4.9,
      communication: 4.9,
      value: 4.8,
    },
    portfolio: [
      {
        id: 'p11',
        title: 'Instalação Multi-Split 3 Ambientes',
        description: 'Infraestrutura oculta em duto flexível e acoplamento em condensadora externa.',
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
        category: 'ar_condicionado',
      }
    ],
    reviews: [
      {
        id: 'r9',
        clientName: 'Daniel Nogueira',
        clientAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        date: '22 de Julho de 2026',
        comment: 'Fez a higienização de 4 aparelhos no meu escritório. O cheiro de mofo sumiu completamente e usou protetor plástico para não sujar o chão.',
        serviceProvided: 'Higienização de Ar-Condicionado',
      }
    ]
  }
];

export const MOCK_SERVICE_REQUESTS: ServiceRequest[] = [
  {
    id: 'req-101',
    clientId: 'client-user',
    clientName: 'Dr. Lucas Mendes',
    clientAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    clientPhone: '(11) 99988-7766',
    clientAddress: 'Av. Brigadeiro Faria Lima, 2200 - Itaim Bibi, São Paulo - SP',
    category: 'eletricistas',
    title: 'Troca de fiação e instalação de iluminação LED na varanda gourmet',
    description: 'Preciso trocar os disjuntores da varanda, puxar um ponto adicional de tomada 220V para churrasqueira elétrica e instalar pendente sobre a mesa.',
    urgency: 'media',
    preferredDate: '2026-08-05',
    budgetMin: 300,
    budgetMax: 700,
    status: 'orcamento_recebido',
    createdAt: '2026-07-28 14:30',
    providerId: 'pro-3',
    providerName: 'Ricardo Oliveira (EletroFix)',
    photos: [
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600'
    ],
    proposals: [
      {
        id: 'prop-1',
        providerId: 'pro-3',
        providerName: 'Ricardo Oliveira (EletroFix)',
        providerAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300',
        amount: 480,
        estimatedDays: 1,
        notes: 'Incluso cabo PP blindado, disjuntor DR individual Siemens e mão de obra de passagem pela tubulação existente.',
        createdAt: '2026-07-29 09:15',
        status: 'pending',
      }
    ]
  },
  {
    id: 'req-102',
    clientId: 'client-user',
    clientName: 'Dr. Lucas Mendes',
    clientAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    clientPhone: '(11) 99988-7766',
    clientAddress: 'Av. Brigadeiro Faria Lima, 2200 - Itaim Bibi, São Paulo - SP',
    category: 'pintores',
    title: 'Pintura completa de apartamento 85m²',
    description: 'Pintura de paredes em branco neve acetinado Suvinil e teto em branco fosco. Apartamento vazio.',
    urgency: 'baixa',
    preferredDate: '2026-08-12',
    budgetMin: 1500,
    budgetMax: 2500,
    status: 'agendado',
    createdAt: '2026-07-20 10:00',
    providerId: 'pro-2',
    providerName: 'Juliana Mendes Faria',
    agreedPrice: 2100,
    scheduledDate: '2026-08-12',
    paymentStatus: 'pendente',
    proposals: []
  },
  {
    id: 'req-103',
    clientId: 'client-user',
    clientName: 'Dr. Lucas Mendes',
    clientAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    clientPhone: '(11) 99988-7766',
    clientAddress: 'Av. Brigadeiro Faria Lima, 2200 - Itaim Bibi, São Paulo - SP',
    category: 'montadores',
    title: 'Montagem de Guarda-Roupa Casal 6 Portas',
    description: 'Montagem de guarda-roupa comprado na Tok&Stok na caixa lacrada.',
    urgency: 'alta',
    preferredDate: '2026-07-15',
    status: 'concluido',
    createdAt: '2026-07-14 11:20',
    providerId: 'pro-7',
    providerName: 'Marcenaria Design & Arte',
    agreedPrice: 280,
    paymentStatus: 'pago',
    proposals: []
  }
];

export const MOCK_CHAT_SESSIONS: ChatSession[] = [
  {
    id: 'chat-1',
    requestId: 'req-101',
    clientId: 'client-user',
    clientName: 'Dr. Lucas Mendes',
    clientAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    providerId: 'pro-3',
    providerName: 'Ricardo Oliveira (EletroFix)',
    providerAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300',
    lastMessage: 'Enviei o orçamento detalhado de R$ 480,00 com cabo blindado. Pode conferir!',
    lastMessageTime: '09:15',
    unreadCount: 1,
    messages: [
      {
        id: 'm1',
        requestId: 'req-101',
        senderId: 'client-user',
        senderName: 'Dr. Lucas Mendes',
        senderRole: 'client',
        text: 'Olá Ricardo, boa tarde! Gostaria de saber se você consegue atender a troca do disjuntor nessa semana.',
        timestamp: 'Ontem, 16:40'
      },
      {
        id: 'm2',
        requestId: 'req-101',
        senderId: 'pro-3',
        senderName: 'Ricardo Oliveira (EletroFix)',
        senderRole: 'provider',
        text: 'Olá Dr. Lucas! Consigo sim. Analisei as fotos e a varanda precisará de um cabo de 4mm² por conta da churrasqueira elétrica.',
        timestamp: 'Ontem, 17:05'
      },
      {
        id: 'm3',
        requestId: 'req-101',
        senderId: 'pro-3',
        senderName: 'Ricardo Oliveira (EletroFix)',
        senderRole: 'provider',
        text: 'Enviei o orçamento detalhado de R$ 480,00 com cabo blindado. Pode conferir!',
        timestamp: '09:15',
        isProposal: true,
        proposalData: {
          id: 'prop-1',
          providerId: 'pro-3',
          providerName: 'Ricardo Oliveira (EletroFix)',
          providerAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300',
          amount: 480,
          estimatedDays: 1,
          notes: 'Incluso cabo PP blindado, disjuntor DR individual Siemens e mão de obra de passagem.',
          createdAt: '2026-07-29 09:15',
          status: 'pending',
        }
      }
    ]
  },
  {
    id: 'chat-2',
    requestId: 'req-102',
    clientId: 'client-user',
    clientName: 'Dr. Lucas Mendes',
    clientAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    providerId: 'pro-2',
    providerName: 'Juliana Mendes Faria',
    providerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    lastMessage: 'Perfeito! Já agendei a compra da tinta Suvinil Branco Neve.',
    lastMessageTime: 'Segunda-feira',
    unreadCount: 0,
    messages: [
      {
        id: 'm4',
        requestId: 'req-102',
        senderId: 'pro-2',
        senderName: 'Juliana Mendes Faria',
        senderRole: 'provider',
        text: 'Combinado para dia 12 de Agosto às 08h30. Já agendei a compra da tinta Suvinil Branco Neve.',
        timestamp: 'Segunda-feira 11:10'
      }
    ]
  }
];

export const MOCK_COUPONS: Coupon[] = [
  {
    code: 'CONECTA10',
    discountPercentage: 10,
    maxDiscount: 100,
    description: '10% de desconto no seu primeiro orçamento pelo aplicativo!',
    validUntil: '2026-12-31'
  },
  {
    code: 'PRIMEIRAOBRA',
    discountPercentage: 15,
    maxDiscount: 200,
    description: '15% OFF em serviços de Reformas e Empreiteiros',
    validUntil: '2026-09-30'
  },
  {
    code: 'VERIFICADO50',
    discountPercentage: 5,
    maxDiscount: 50,
    description: 'Desconto exclusivo para contratação de Profissionais Verificados',
    validUntil: '2026-10-31'
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    title: 'Novo Orçamento Recebido! ⚡',
    message: 'O profissional Ricardo Oliveira enviou um orçamento para a sua solicitação de Eletricista.',
    timestamp: 'Há 15 minutos',
    read: false,
    type: 'quote',
    linkTab: 'chat'
  },
  {
    id: 'notif-2',
    title: 'Selo de Verificação Concedido! 🏅',
    message: 'Seus documentos de identificação foram aprovados com sucesso.',
    timestamp: 'Há 2 horas',
    read: false,
    type: 'admin'
  },
  {
    id: 'notif-3',
    title: 'Lembrete de Agendamento 📅',
    message: 'Você tem um serviço de pintura agendado com Juliana Mendes para 12/08.',
    timestamp: 'Ontem',
    read: true,
    type: 'booking'
  }
];
