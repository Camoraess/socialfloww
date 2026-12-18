export type BrandId = 'all' | 'construart' | 'festa' | 'cestas';
export type ClientBrandId = Exclude<BrandId, 'all'>;

export type PostStatus =
  | 'ideia'
  | 'producao'
  | 'aprovacao'
  | 'agendado'
  | 'publicado';

export type PostFormat = 'Reels' | 'Carrossel' | 'Post único' | 'Stories';
export type SocialNetwork = 'Instagram' | 'Stories' | 'WhatsApp' | 'TikTok';

export type IdeaCategory =
  | 'Educativo'
  | 'Venda/Oferta'
  | 'Bastidores'
  | 'Engajamento';

export interface PostChecklist {
  artApproved: boolean;
  captionReviewed: boolean;
  bioLinkOk: boolean;
  timeChecked: boolean;
}

export interface AdjustmentNote {
  id: string;
  text: string;
  createdAt: string;
}

export interface SocialPost {
  id: string;
  brandId: ClientBrandId;
  title: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  network: SocialNetwork;
  format: PostFormat;
  status: PostStatus;
  caption: string;
  hashtags: string;
  imageUrl: string;
  imageFit?: 'cover' | 'contain';
  checklist: PostChecklist;
  adjustmentNotes: AdjustmentNote[];
  approvedAt?: string;
}

export interface ContentIdea {
  id: string;
  brandId: ClientBrandId;
  title: string;
  category: IdeaCategory;
  hook: string;
  referenceUrl?: string;
  audioNote?: string;
  createdAt: string; // YYYY-MM-DD
}

export interface BrandMeta {
  id: ClientBrandId;
  name: string;
  shortName: string;
  handle: string;
  accentHex: string;
  softBgClass: string;
  logoUrl?: string;
}

export const BRANDS: BrandMeta[] = [
  {
    id: 'construart',
    name: 'Construart',
    shortName: 'Construart',
    handle: '@construart.materiais',
    accentHex: '#2563EB',
    softBgClass: 'bg-blue-500/12 text-blue-700 dark:text-blue-300',
    logoUrl: '/assets/aistudio/1_c276a17d.png',
  },
  {
    id: 'festa',
    name: 'Sua Festa na Caixa',
    shortName: 'Sua Festa',
    handle: '@suafestanacaixa',
    accentHex: '#C4604F',
    softBgClass: 'bg-[#C4604F]/12 text-[#A94B3B] dark:text-[#F4A696]',
    logoUrl: '/src/assets/artes/36-logo-sua-festa-na-caixa.png',
  },
  {
    id: 'cestas',
    name: 'Cestas Julia Gomes',
    shortName: 'Julia Gomes',
    handle: '@cestas.juliagomes',
    accentHex: '#B4606A',
    softBgClass: 'bg-rose-500/12 text-rose-800 dark:text-rose-300',
    logoUrl: '/src/assets/artes/34-logo-jg-cestas.png',
  },
];

export const BRAND_MAP: Record<ClientBrandId, BrandMeta> = {
  construart: BRANDS[0],
  festa: BRANDS[1],
  cestas: BRANDS[2],
};

export interface StatusMeta {
  id: PostStatus;
  label: string;
  dotClass: string;
  badgeClass: string;
  ringClass: string;
}

export const STATUS_LIST: StatusMeta[] = [
  {
    id: 'ideia',
    label: 'Ideia',
    dotClass: 'bg-slate-400 dark:bg-slate-400',
    badgeClass:
      'bg-slate-200/80 text-slate-700 border-slate-300/80 dark:bg-slate-700/50 dark:text-slate-200 dark:border-slate-600/70',
    ringClass: 'ring-slate-400/40',
  },
  {
    id: 'producao',
    label: 'Arte/Vídeo',
    dotClass: 'bg-amber-500 dark:bg-amber-400',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-300/80 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-500/40',
    ringClass: 'ring-amber-400/40',
  },
  {
    id: 'aprovacao',
    label: 'Aprovação',
    dotClass: 'bg-blue-500 dark:bg-blue-400',
    badgeClass:
      'bg-blue-100 text-blue-800 border-blue-300/80 dark:bg-blue-500/20 dark:text-blue-200 dark:border-blue-500/40',
    ringClass: 'ring-blue-400/40',
  },
  {
    id: 'agendado',
    label: 'Agendado',
    dotClass: 'bg-emerald-500 dark:bg-emerald-400',
    badgeClass:
      'bg-emerald-100 text-emerald-800 border-emerald-300/80 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-500/40',
    ringClass: 'ring-emerald-400/40',
  },
  {
    id: 'publicado',
    label: 'Publicado',
    dotClass: 'bg-purple-500 dark:bg-purple-400',
    badgeClass:
      'bg-purple-100 text-purple-800 border-purple-300/80 dark:bg-purple-500/20 dark:text-purple-200 dark:border-purple-500/40',
    ringClass: 'ring-purple-400/40',
  },
];

export const STATUS_MAP: Record<PostStatus, StatusMeta> = {
  ideia: STATUS_LIST[0],
  producao: STATUS_LIST[1],
  aprovacao: STATUS_LIST[2],
  agendado: STATUS_LIST[3],
  publicado: STATUS_LIST[4],
};

export const POST_FORMATS: PostFormat[] = [
  'Reels',
  'Carrossel',
  'Post único',
  'Stories',
];

export const SOCIAL_NETWORKS: SocialNetwork[] = [
  'Instagram',
  'Stories',
  'WhatsApp',
  'TikTok',
];

export const IDEA_CATEGORIES: IdeaCategory[] = [
  'Educativo',
  'Venda/Oferta',
  'Bastidores',
  'Engajamento',
];

export const CHECKLIST_LABELS: { key: keyof PostChecklist; label: string }[] = [
  { key: 'artApproved', label: 'Arte aprovada' },
  { key: 'captionReviewed', label: 'Legenda revisada' },
  { key: 'bioLinkOk', label: 'Link na bio ok' },
  { key: 'timeChecked', label: 'Horário conferido' },
];

export const BRAND_IMAGE_LIBRARY: Record<ClientBrandId, { label: string; url: string }[]> = {
  construart: [
    { label: 'Cimento CSN', url: '/src/assets/artes/06-post-construart-cimento.png' },
    { label: 'Areia grossa', url: '/src/assets/artes/07-post-construart-areia.png' },
    { label: 'Chuveiro inverno', url: '/src/assets/artes/08-post-construart-chuveiro.png' },
    { label: 'Tintas e pintura', url: '/src/assets/artes/09-post-construart-tinta.png' },
    { label: 'Super ofertas', url: '/src/assets/artes/10-post-construart-super-ofertas.png' },
    { label: 'Carrinho de mão', url: '/src/assets/artes/11-post-construart-carrinho.png' },
    { label: 'Capa do catálogo', url: '/assets/aistudio/1_c276a17d.png' },
  ],
  festa: [
    { label: 'Cesta perfeita', url: '/src/assets/artes/20-post-sua-festa-cesta-perfeita.png' },
    { label: 'Buquês personalizados', url: '/src/assets/artes/21-post-sua-festa-buque.png' },
    { label: 'Catálogo digital', url: '/src/assets/artes/22-post-sua-festa-catalogo-digital.png' },
    { label: 'Cestas com bolo', url: '/src/assets/artes/23-post-sua-festa-bolo.png' },
    { label: 'Capa do catálogo', url: '/assets/aistudio/1_a6cdb355.png' },
  ],
  cestas: [
    { label: 'Capa do catálogo', url: '/assets/aistudio/1_a5ccb4b6.png' },
    { label: 'Cestas café da manhã', url: '/assets/aistudio/4_b86804c8.png' },
    { label: 'Cestas chocolate', url: '/assets/aistudio/6_27aa21e0.png' },
    { label: 'Cestas petiscos', url: '/assets/aistudio/8_86ab66a7.png' },
    { label: 'Tabela de valores', url: '/assets/aistudio/2_31fbb6f8.png' },
  ],
};

function offsetDateIso(baseDate: Date, offsetDays: number): string {
  const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createSeedPosts(baseDate: Date = new Date()): SocialPost[] {
  return [
    {
      id: 'post-festa-hoje-1',
      brandId: 'festa',
      title: 'A cesta perfeita para presentear hoje',
      date: offsetDateIso(baseDate, 0),
      time: '11:30',
      network: 'Instagram',
      format: 'Post único',
      status: 'aprovacao',
      caption:
        'Surpreender quem você ama nunca foi tão leve. Nossa vitrine tem caixas e cestas pensadas em cada detalhe, com laço, carinho e entrega combinada pelo WhatsApp.\n\nQuer reservar a sua para essa semana? Toque no link da bio e fale com a gente.',
      hashtags: '#SuaFestaNaCaixa #CestaPersonalizada #PresenteAfetivo #PresenteCriativo #SurpresaEspecial',
      imageUrl: '/src/assets/artes/20-post-sua-festa-cesta-perfeita.png',
      checklist: {
        artApproved: true,
        captionReviewed: true,
        bioLinkOk: true,
        timeChecked: false,
      },
      adjustmentNotes: [],
    },
    {
      id: 'post-cestas-hoje-2',
      brandId: 'cestas',
      title: 'Cestas de Café da Manhã: Café Leve a Doce',
      date: offsetDateIso(baseDate, 0),
      time: '18:00',
      network: 'Instagram',
      format: 'Carrossel',
      status: 'agendado',
      caption:
        'Acordar alguém especial com cheiro de café e carinho não tem preço.\n\n• Café Leve — R$ 75\n• Café Matinal — R$ 110\n• Café Doce — R$ 145\n\nEncomendas com 2 dias de antecedência. Chame no WhatsApp (11) 99294-1388 e personalize seu presente.',
      hashtags: '#CestasJuliaGomes #CestaCafeDaManha #PresenteEspecial #CestaArtesanal #CarinhoEmCesta',
      imageUrl: '/assets/aistudio/4_b86804c8.png',
      imageFit: 'cover',
      checklist: {
        artApproved: true,
        captionReviewed: true,
        bioLinkOk: true,
        timeChecked: true,
      },
      adjustmentNotes: [],
      approvedAt: offsetDateIso(baseDate, -1),
    },
    {
      id: 'post-construart-1',
      brandId: 'construart',
      title: 'Cimento CSN com entrega e retirada',
      date: offsetDateIso(baseDate, 1),
      time: '09:00',
      network: 'Instagram',
      format: 'Post único',
      status: 'aprovacao',
      caption:
        'Obra sem atraso começa com material de confiança. Na Construart você encontra Cimento CSN com pronta entrega e opção de retirada no balcão.\n\nFaça seu orçamento rápido pelo WhatsApp.',
      hashtags: '#Construart #MaterialDeConstrucao #CimentoCSN #Reforma #ObraSemDorDeCabeca',
      imageUrl: '/src/assets/artes/06-post-construart-cimento.png',
      checklist: {
        artApproved: true,
        captionReviewed: false,
        bioLinkOk: true,
        timeChecked: false,
      },
      adjustmentNotes: [],
    },
    {
      id: 'post-cestas-2',
      brandId: 'cestas',
      title: 'Linha Chocolates: do Simples ao Kids',
      date: offsetDateIso(baseDate, 2),
      time: '15:00',
      network: 'Instagram',
      format: 'Carrossel',
      status: 'producao',
      caption:
        'Para quem não resiste a um chocolate especial: temos opções a partir de R$ 65 (Choco Simples), R$ 80 (Floral), R$ 95 (Médio), R$ 115 (Premium), R$ 150 (Combo) e R$ 160 (Kids).\n\nQual combina mais com quem você quer presentear?',
      hashtags: '#CestasDeChocolate #CestasJuliaGomes #PresenteDoce #ChocoCombo #SurpresaDeAmor',
      imageUrl: '/assets/aistudio/6_27aa21e0.png',
      checklist: {
        artApproved: false,
        captionReviewed: true,
        bioLinkOk: true,
        timeChecked: false,
      },
      adjustmentNotes: [],
    },
    {
      id: 'post-festa-2',
      brandId: 'festa',
      title: 'Buquês personalizados com borboletas',
      date: offsetDateIso(baseDate, 3),
      time: '17:30',
      network: 'Stories',
      format: 'Stories',
      status: 'agendado',
      caption:
        'Sequência de 3 stories mostrando as cores disponíveis do buquê de borboleta + enquete "Qual cor você escolheria?" + sticker de link para o WhatsApp.',
      hashtags: '#BuquePersonalizado #SuaFestaNaCaixa #StoriesQueVendem',
      imageUrl: '/src/assets/artes/21-post-sua-festa-buque.png',
      checklist: {
        artApproved: true,
        captionReviewed: true,
        bioLinkOk: true,
        timeChecked: true,
      },
      adjustmentNotes: [],
      approvedAt: offsetDateIso(baseDate, -1),
    },
    {
      id: 'post-construart-2',
      brandId: 'construart',
      title: 'Super ofertas da semana na Construart',
      date: offsetDateIso(baseDate, 4),
      time: '10:00',
      network: 'WhatsApp',
      format: 'Post único',
      status: 'producao',
      caption:
        'Preparamos uma seleção com preços especiais para quem está na fase de acabamento ou manutenção. Envie sua lista no WhatsApp e economize tempo e frete.',
      hashtags: '#OfertasConstruart #ReformaInteligente #MateriaisDeConstrucao',
      imageUrl: '/src/assets/artes/10-post-construart-super-ofertas.png',
      checklist: {
        artApproved: false,
        captionReviewed: true,
        bioLinkOk: false,
        timeChecked: false,
      },
      adjustmentNotes: [
        {
          id: 'note-init-1',
          text: 'Confirmar preço final do carrinho de mão antes de fechar a arte.',
          createdAt: offsetDateIso(baseDate, -1),
        },
      ],
    },
    {
      id: 'post-cestas-3',
      brandId: 'cestas',
      title: 'Tabela de valores atualizada no destaque',
      date: offsetDateIso(baseDate, 5),
      time: '12:00',
      network: 'Stories',
      format: 'Stories',
      status: 'aprovacao',
      caption:
        'Salve nos destaques a nova tabela com todas as opções de Café da Manhã, Chocolates, Petiscos (R$ 150) e Fondue (R$ 300), além dos extras personalizados.',
      hashtags: '#TabelaDeValores #CestasJuliaGomes #Encomendas',
      imageUrl: '/assets/aistudio/2_31fbb6f8.png',
      imageFit: 'contain',
      checklist: {
        artApproved: true,
        captionReviewed: true,
        bioLinkOk: true,
        timeChecked: false,
      },
      adjustmentNotes: [],
    },
    {
      id: 'post-festa-3',
      brandId: 'festa',
      title: 'Chamada para o catálogo digital',
      date: offsetDateIso(baseDate, 6),
      time: '19:00',
      network: 'Instagram',
      format: 'Reels',
      status: 'ideia',
      caption:
        'Vídeo curto folheando o catálogo digital da Sua Festa na Caixa no celular, mostrando como é fácil escolher o modelo ideal em poucos toques.',
      hashtags: '#CatalogoDigital #SuaFestaNaCaixa #PresentePratico',
      imageUrl: '/src/assets/artes/22-post-sua-festa-catalogo-digital.png',
      checklist: {
        artApproved: false,
        captionReviewed: false,
        bioLinkOk: true,
        timeChecked: false,
      },
      adjustmentNotes: [],
    },
    {
      id: 'post-construart-3',
      brandId: 'construart',
      title: 'Linha de tintas e acessórios para pintura',
      date: offsetDateIso(baseDate, 7),
      time: '08:30',
      network: 'Instagram',
      format: 'Carrossel',
      status: 'agendado',
      caption:
        'Pintar a casa muda todo o clima do ambiente. Confira tintas, rolos e pincéis com orientação de rendimento direto com nossa equipe.',
      hashtags: '#PinturaResidencial #Construart #Tintas #RenoveSuaCasa',
      imageUrl: '/src/assets/artes/09-post-construart-tinta.png',
      checklist: {
        artApproved: true,
        captionReviewed: true,
        bioLinkOk: true,
        timeChecked: true,
      },
      adjustmentNotes: [],
    },
    {
      id: 'post-cestas-4',
      brandId: 'cestas',
      title: 'Cesta Petisco & Cesta Fondue para celebrar',
      date: offsetDateIso(baseDate, 9),
      time: '18:30',
      network: 'Instagram',
      format: 'Post único',
      status: 'ideia',
      caption:
        'Nem só de café da manhã se faz um presente inesquecível! Conheça nossa Cesta Petisco (R$ 150) e a Cesta Fondue (R$ 300) para noites especiais.',
      hashtags: '#CestaPetisco #CestaFondue #CestasJuliaGomes #NoiteEspecial',
      imageUrl: '/assets/aistudio/8_86ab66a7.png',
      checklist: {
        artApproved: false,
        captionReviewed: false,
        bioLinkOk: false,
        timeChecked: false,
      },
      adjustmentNotes: [],
    },
    {
      id: 'post-festa-4',
      brandId: 'festa',
      title: 'Cestas com bolo para comemorar',
      date: offsetDateIso(baseDate, -2),
      time: '14:00',
      network: 'Instagram',
      format: 'Post único',
      status: 'publicado',
      caption:
        'Bolo gostoso + caixa montada com carinho = reação garantida. Veja como nossas clientes surpreendem aniversariantes sem precisar sair de casa.',
      hashtags: '#CestaComBolo #AniversarioSurpresa #SuaFestaNaCaixa',
      imageUrl: '/src/assets/artes/23-post-sua-festa-bolo.png',
      checklist: {
        artApproved: true,
        captionReviewed: true,
        bioLinkOk: true,
        timeChecked: true,
      },
      adjustmentNotes: [],
      approvedAt: offsetDateIso(baseDate, -3),
    },
    {
      id: 'post-construart-4',
      brandId: 'construart',
      title: 'Areia grossa para concreto e obra',
      date: offsetDateIso(baseDate, -1),
      time: '09:30',
      network: 'Instagram',
      format: 'Post único',
      status: 'publicado',
      caption:
        'Qualidade na base evita dor de cabeça no futuro. Areia grossa selecionada com entrega rápida para a sua obra.',
      hashtags: '#AreiaGrossa #Obra #Construart #ConstrucaoCivil',
      imageUrl: '/src/assets/artes/07-post-construart-areia.png',
      checklist: {
        artApproved: true,
        captionReviewed: true,
        bioLinkOk: true,
        timeChecked: true,
      },
      adjustmentNotes: [],
      approvedAt: offsetDateIso(baseDate, -2),
    },
    {
      id: 'post-construart-5',
      brandId: 'construart',
      title: 'Chuveiro ideal para dias frios',
      date: offsetDateIso(baseDate, -3),
      time: '11:00',
      network: 'Instagram',
      format: 'Post único',
      status: 'publicado',
      caption:
        'Conforto no banho com ótimo custo-benefício. Tire dúvidas sobre voltagem e resistência com nossos vendedores pelo WhatsApp.',
      hashtags: '#ChuveiroEletrico #Construart #Eletrica',
      imageUrl: '/src/assets/artes/08-post-construart-chuveiro.png',
      checklist: {
        artApproved: true,
        captionReviewed: true,
        bioLinkOk: true,
        timeChecked: true,
      },
      adjustmentNotes: [],
      approvedAt: offsetDateIso(baseDate, -4),
    },
    {
      id: 'post-cestas-5',
      brandId: 'cestas',
      title: 'Lançamento do novo catálogo afetivo',
      date: offsetDateIso(baseDate, -1),
      time: '16:30',
      network: 'Instagram',
      format: 'Carrossel',
      status: 'publicado',
      caption:
        'Nosso catálogo está de cara nova! Mais organizado, leve e com todas as cestas e valores na palma da mão.',
      hashtags: '#CatalogoJuliaGomes #CestasArtesanais #Presentes',
      imageUrl: '/assets/aistudio/1_a5ccb4b6.png',
      checklist: {
        artApproved: true,
        captionReviewed: true,
        bioLinkOk: true,
        timeChecked: true,
      },
      adjustmentNotes: [],
      approvedAt: offsetDateIso(baseDate, -2),
    },
  ];
}

export function createSeedIdeas(baseDate: Date = new Date()): ContentIdea[] {
  return [
    {
      id: 'idea-1',
      brandId: 'cestas',
      title: 'Montando uma Café Doce em 30 segundos',
      category: 'Bastidores',
      hook: '“Você já viu tudo o que vai dentro de uma cesta de R$ 145?”',
      audioNote: 'Áudio leve de violão/café da manhã em alta',
      createdAt: offsetDateIso(baseDate, -1),
    },
    {
      id: 'idea-2',
      brandId: 'construart',
      title: '3 erros ao calcular quantidade de cimento',
      category: 'Educativo',
      hook: '“Antes de comprar cimento para a reforma, confira essa conta rápida.”',
      createdAt: offsetDateIso(baseDate, -2),
    },
    {
      id: 'idea-3',
      brandId: 'festa',
      title: 'Enquete nos Stories: balão bubble ou arco?',
      category: 'Engajamento',
      hook: '“Se você ganhasse uma caixa surpresa hoje, qual escolheria?”',
      createdAt: offsetDateIso(baseDate, 0),
    },
    {
      id: 'idea-4',
      brandId: 'cestas',
      title: 'Extras que deixam o presente único',
      category: 'Venda/Oferta',
      hook: '“A partir de R$ 2 você personaliza sua cesta com balão, foto ou caneca!”',
      referenceUrl: 'https://instagram.com/cestas.juliagomes',
      createdAt: offsetDateIso(baseDate, 0),
    },
    {
      id: 'idea-5',
      brandId: 'festa',
      title: 'Reação real ao abrir a caixa de aniversário',
      category: 'Bastidores',
      hook: '“O motivo pelo qual a gente ama preparar cada encomenda.”',
      audioNote: 'Som ambiente emocional + legenda limpa',
      createdAt: offsetDateIso(baseDate, -3),
    },
    {
      id: 'idea-6',
      brandId: 'construart',
      title: 'Checklist rápido antes de começar a pintura',
      category: 'Educativo',
      hook: '“Salva esse post para não esquecer nenhum item na hora de pintar.”',
      createdAt: offsetDateIso(baseDate, -2),
    },
    {
      id: 'idea-7',
      brandId: 'festa',
      title: 'Antes e depois do nosso Instagram organizado',
      category: 'Engajamento',
      hook: '“De 1.760 para 5.424 seguidores organizando a vitrine e os posts.”',
      createdAt: offsetDateIso(baseDate, -4),
    },
    {
      id: 'idea-8',
      brandId: 'construart',
      title: 'Combo obra rápida pelo WhatsApp',
      category: 'Venda/Oferta',
      hook: '“Areia, cimento e carrinho de mão: peça sua cotação em 1 mensagem.”',
      createdAt: offsetDateIso(baseDate, -1),
    },
  ];
}
