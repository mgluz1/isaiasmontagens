export const BRAND = {
  name: 'Isael Montagens',
  slogan: 'Seu projeto em boas mãos!',
  phoneDisplay: '(62) 9 8137-5102',
  phoneRaw: '5562981375102',
  whatsappBase: 'https://wa.me/5562981375102',
  instagram: 'https://www.instagram.com/isaelmontagens',
  instagramHandle: '@isaelmontagens',
  tiktok: 'https://www.tiktok.com/@isaelmontagens',
  facebook: 'https://www.facebook.com/isaeladd.cardoso',
  localCities: [
    'Goiânia',
    'Aparecida de Goiânia',
    'Trindade',
    'Goianira',
    'Senador Canedo',
  ],
} as const

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_MESSAGES = {
  general:
    'Olá! Encontrei a Isael Montagens pelo site e gostaria de solicitar um orçamento para montagem de móveis em Goiânia e região.',
  montagem:
    'Olá! Gostaria de um orçamento para montagem ou desmontagem de móveis.',
  instalacoes:
    'Olá! Gostaria de um orçamento para instalação (painel, TV, WPC, coifa, fechadura ou quadros).',
  assistencia:
    'Olá! Preciso de assistência técnica em móveis (regulagem de portas, corrediças ou dobradiças).',
  industrial:
    'Olá! Gostaria de solicitar um orçamento empresarial para montagem ou desmontagem de porta-paletes.',
} as const

export interface ServiceCategory {
  id: string
  title: string
  summary: string
  items: string[]
  whatsappText: string
  ctaLabel: string
  featuredPhoto: string
  featuredCaption: string
  secondaryPhoto: string
  secondaryCaption: string
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'montagem',
    title: 'Montagem e desmontagem de móveis',
    summary:
      'Execução limpa, firme e nivelada para móveis novos comprados na internet, lojas físicas ou mudanças residenciais e comerciais.',
    items: [
      'Guarda-roupas, camas, beliches e cômodas',
      'Móveis de sala, quarto, cozinha e escritório',
      'Móveis planejados e cozinhas planejadas ou moduladas',
      'Desmontagem cuidadosa para mudanças e remontagem',
    ],
    whatsappText: WHATSAPP_MESSAGES.montagem,
    ctaLabel: 'Orçar montagem ou mudança',
    featuredPhoto: '/fotos-39/foto-28.jpg',
    featuredCaption: 'Cozinha modulada amadeirada com módulos superiores e balcão alinhados.',
    secondaryPhoto: '/fotos-39/foto-16.jpg',
    secondaryCaption: 'Guarda-roupa grafite e amadeirado com espelho e quatro gavetas reguladas.',
  },
  {
    id: 'instalacoes',
    title: 'Instalações e acabamentos',
    summary:
      'Fixação com nível a laser e buchas dimensionadas para cada tipo de parede — alvenaria, pedra natural, porcelanato ou drywall.',
    items: [
      'Painéis ripados, racks suspensos e suportes de TV',
      'Instalação de placas ripadas em WPC',
      'Instalação de coifas e depuradores',
      'Instalação de fechaduras digitais e cortinas',
      'Fixação de quadros, espelhos, prateleiras e suportes',
    ],
    whatsappText: WHATSAPP_MESSAGES.instalacoes,
    ctaLabel: 'Orçar instalação no ambiente',
    featuredPhoto: '/fotos-39/foto-29.jpg',
    featuredCaption: 'Painel ripado amadeirado com LED embutido, TV centralizada e rack iluminado.',
    secondaryPhoto: '/fotos-39/foto-37.jpg',
    secondaryCaption: 'Fixação de TV e rack flutuante em parede de tijolinho branco.',
  },
  {
    id: 'assistencia',
    title: 'Assistência técnica em móveis',
    summary:
      'Antes de trocar um móvel que raspou, cedeu ou desalinhou, a regulagem correta e a troca das ferragens devolvem firmeza de novo.',
    items: [
      'Troca de corrediças telescópicas e dobradiças',
      'Regulagem fina de portas de abrir e portas de correr',
      'Reaperto estrutural, nivelamento de pés e travamento',
      'Ajustes e pequenos reparos em móveis residenciais e de escritório',
    ],
    whatsappText: WHATSAPP_MESSAGES.assistencia,
    ctaLabel: 'Solicitar reparo ou regulagem',
    featuredPhoto: '/fotos-39/foto-17.jpg',
    featuredCaption: 'Portas de correr alinhadas no trilho com deslizamento leve e silencioso.',
    secondaryPhoto: '/fotos-39/foto-10.jpg',
    secondaryCaption: 'Cômoda ripada com frente de gavetas esquadrejadas e folga uniforme.',
  },
]

export type GalleryCategory =
  | 'Todos'
  | 'Painéis & Salas'
  | 'Cozinhas'
  | 'Quartos & Armários'
  | 'Acabamentos'
  | 'Volume & Comercial'

export interface GalleryItem {
  id: string
  src: string
  title: string
  category: Exclude<GalleryCategory, 'Todos'>
  detail: string
  featured?: boolean
  aspect?: 'tall' | 'wide' | 'square'
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Todos',
  'Painéis & Salas',
  'Cozinhas',
  'Quartos & Armários',
  'Acabamentos',
  'Volume & Comercial',
]

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'painel-led-dourado',
    src: '/fotos-39/foto-29.jpg',
    title: 'Painel ripado amadeirado com LED e rack curvo',
    category: 'Painéis & Salas',
    detail: 'Fixação de painel ripado em pé-direito amplo, suporte de TV e rack com iluminação embutida.',
    featured: true,
    aspect: 'tall',
  },
  {
    id: 'quadro-pedra-iluminada',
    src: '/fotos-39/foto-05.jpg',
    title: 'Quadro emoldurado em parede de pedra iluminada',
    category: 'Acabamentos',
    detail: 'Fixação segura e nivelada em revestimento de pedra natural.',
    featured: true,
    aspect: 'tall',
  },
  {
    id: 'cozinha-amadeirada',
    src: '/fotos-39/foto-28.jpg',
    title: 'Cozinha modulada amadeirada completa',
    category: 'Cozinhas',
    detail: 'Montagem completa com paneleiro, módulos aéreos, torre quente e gaveteiro alinhados.',
    featured: true,
    aspect: 'square',
  },
  {
    id: 'sala-tijolinho',
    src: '/fotos-39/foto-37.jpg',
    title: 'TV e rack suspenso em parede de tijolinho',
    category: 'Painéis & Salas',
    detail: 'Fixação flutuante de rack e suporte de TV em revestimento rústico branco.',
    featured: true,
    aspect: 'tall',
  },
  {
    id: 'sala-madeira-quadros',
    src: '/fotos-39/foto-06.jpg',
    title: 'Fixação de quadros em painel amadeirado',
    category: 'Acabamentos',
    detail: 'Centralização e fixação segura de molduras clássicas em parede revestida.',
    aspect: 'square',
  },
  {
    id: 'guarda-roupa-grafite',
    src: '/fotos-39/foto-16.jpg',
    title: 'Guarda-roupa grafite e madeira com espelho',
    category: 'Quartos & Armários',
    detail: 'Portas batentes com frestas uniformes, espelho fixado e gavetas reguladas.',
    aspect: 'tall',
  },
  {
    id: 'bar-pedra-quadro',
    src: '/fotos-39/foto-14.jpg',
    title: 'Quadro em parede de pedra natural e aparador',
    category: 'Acabamentos',
    detail: 'Fixação precisa em pedra natural sobre área de bar e adegas.',
    aspect: 'square',
  },
  {
    id: 'cimento-queimado-tv',
    src: '/fotos-39/foto-02.jpg',
    title: 'Prateleira, TV e rack em cimento queimado',
    category: 'Painéis & Salas',
    detail: 'Conjunto suspenso alinhado em parede texturizada.',
    aspect: 'tall',
  },
  {
    id: 'cozinha-cinza-madeira',
    src: '/fotos-39/foto-35.jpg',
    title: 'Armário de cozinha cinza e madeira',
    category: 'Cozinhas',
    detail: 'Montagem de grande porte com portas, nicho para micro-ondas e gavetas.',
    aspect: 'wide',
  },
  {
    id: 'comoda-ripada',
    src: '/fotos-39/foto-10.jpg',
    title: 'Cômoda ripada moderna',
    category: 'Quartos & Armários',
    detail: 'Montagem e alinhamento fino de gavetas e porta ripada.',
    aspect: 'square',
  },
  {
    id: 'painel-ripado-bege',
    src: '/fotos-39/foto-04.jpg',
    title: 'Painel ripado bege com prateleira e rack',
    category: 'Painéis & Salas',
    detail: 'Fixação estrutural na parede e montagem do rack suspenso ripado.',
    aspect: 'tall',
  },
  {
    id: 'guarda-roupa-6-portas',
    src: '/fotos-39/foto-03.jpg',
    title: 'Guarda-roupa 6 portas amadeirado',
    category: 'Quartos & Armários',
    detail: 'Esquadro completo e regulagem das seis portas em linha contínua.',
    aspect: 'tall',
  },
  {
    id: 'alojamento-beliches',
    src: '/fotos-39/foto-33.jpg',
    title: 'Montagem em série para alojamento empresarial',
    category: 'Volume & Comercial',
    detail: 'Execução padronizada de múltiplas estruturas de beliches em galpão.',
    aspect: 'square',
  },
  {
    id: 'guarda-roupa-correr-branco',
    src: '/fotos-39/foto-17.jpg',
    title: 'Guarda-roupa 3 portas de correr branco',
    category: 'Quartos & Armários',
    detail: 'Trilhos nivelados, portas de correr reguladas e gaveteiros inferiores.',
    aspect: 'tall',
  },
  {
    id: 'mesa-jantar',
    src: '/fotos-39/foto-30.jpg',
    title: 'Mesa de jantar com cadeiras estofadas',
    category: 'Painéis & Salas',
    detail: 'Montagem estrutural firme sem balanço nos pés ou encostos.',
    aspect: 'square',
  },
  {
    id: 'painel-branco-ripado',
    src: '/fotos-39/foto-20.jpg',
    title: 'Painel ripado branco e amadeirado',
    category: 'Painéis & Salas',
    detail: 'Instalação completa de painel com prateleira superior, TV e rack suspenso.',
    aspect: 'tall',
  },
  {
    id: 'quadro-corredor',
    src: '/fotos-39/foto-15.jpg',
    title: 'Quadro em parede texturizada com sanca',
    category: 'Acabamentos',
    detail: 'Instalação limpa sem marcas no papel de parede.',
    aspect: 'square',
  },
  {
    id: 'rack-offwhite',
    src: '/fotos-39/foto-11.jpg',
    title: 'Rack off-white com prateleira de vidro',
    category: 'Painéis & Salas',
    detail: 'Montagem com regulagem das quatro portas e apoio nivelado.',
    aspect: 'wide',
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Descreva o que precisa montar ou instalar',
    description:
      'Chame no WhatsApp contando qual é o móvel, instalação ou projeto industrial e em qual cidade está.',
  },
  {
    step: '02',
    title: 'Envie foto, link ou informações do projeto',
    description:
      'Uma foto da caixa, do anúncio da loja ou do ambiente já ajuda a avaliar o tempo e os materiais necessários.',
  },
  {
    step: '03',
    title: 'Receba o orçamento e combine os detalhes',
    description:
      'Orçamento claro antes da execução, alinhando data, horário e eventuais ferragens ou buchas específicas.',
  },
  {
    step: '04',
    title: 'Execução agendada no nível e no esquadro',
    description:
      'Montagem completa com regulagem fina de portas e gavetas, deixando o móvel pronto para uso.',
  },
]

export const INDUSTRIAL_STEPS = [
  {
    step: '01',
    title: 'Levantamento do escopo',
    text: 'Recebemos tipo de operação (montagem, desmontagem ou remanejamento), cidade/UF e quantidade estimada de posições ou estruturas.',
  },
  {
    step: '02',
    title: 'Avaliação de viabilidade e logística',
    text: 'Analisamos cronograma, deslocamento e particularidades do galpão, supermercado ou centro de distribuição.',
  },
  {
    step: '03',
    title: 'Orçamento sob medida',
    text: 'Proposta detalhada conforme o escopo informado e a disponibilidade de agenda para a região.',
  },
  {
    step: '04',
    title: 'Execução acordada em obra',
    text: 'Atuação organizada conforme combinado com a operação da empresa, respeitando prazos e fluxo do espaço.',
  },
]

export const FAQ_ITEMS = [
  {
    question: 'Como funciona para solicitar um orçamento?',
    answer:
      'É direto pelo WhatsApp (62) 9 8137-5102. Basta informar qual móvel ou instalação você precisa e, se possível, enviar o link do produto ou uma foto da caixa ou parede. Com isso, passamos o valor e a disponibilidade.',
  },
  {
    question: 'Quais cidades são atendidas nos serviços residenciais e comerciais?',
    answer:
      'O atendimento local cobre Goiânia, Aparecida de Goiânia, Trindade, Goianira, Senador Canedo e região metropolitana.',
  },
  {
    question: 'Quais tipos de móveis e instalações o Isael realiza?',
    answer:
      'Montagem e desmontagem de guarda-roupas, camas, cômodas, mesas, racks, móveis de escritório, cozinhas planejadas e moduladas. Nas instalações: painéis e suportes de TV, placas ripadas em WPC, coifas, fechaduras digitais, cortinas, quadros e prateleiras.',
  },
  {
    question: 'Vocês fazem desmontagem e remontagem para mudança?',
    answer:
      'Sim. Realizamos desmontagem cuidadosa para preservar encaixes e ferragens, e a remontagem no novo endereço mediante avaliação prévia dos móveis.',
  },
  {
    question: 'Vocês prestam assistência técnica e reparos em móveis já montados?',
    answer:
      'Sim, especificamente em móveis: troca de corrediças e dobradiças, regulagem de portas empenadas ou desalinhadas, reaperto estrutural e pequenos ajustes. Não realizamos conserto de eletrodomésticos.',
  },
  {
    question: 'Como funciona o atendimento para porta-paletes fora de Goiás?',
    answer:
      'Projetos de montagem e desmontagem de porta-paletes para supermercados, atacadistas, galpões e centros de distribuição podem ser atendidos em todo o Brasil, sempre mediante análise prévia de escopo, logística, disponibilidade e orçamento aprovado.',
  },
]
