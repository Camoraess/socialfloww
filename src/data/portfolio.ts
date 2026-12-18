export const WHATSAPP_NUMBER = '5511945388077';
export const WHATSAPP_DISPLAY = '(11) 94538-8077';
export const WHATSAPP_URL = 'https://wa.me/5511945388077';

export interface ArtSlotItem {
  id: string;
  slotCode: string;
  brand: string;
  category: string;
  title: string;
  caption: string;
  formatLabel: string;
  aspectClass: string;
  theme: 'construart' | 'festa' | 'cestas' | 'advocacia' | 'camila';
  imageUrl?: string;
  imageFit?: 'cover' | 'contain';
  objectPosition?: string;
}

export interface CatalogItem {
  id: string;
  brand: string;
  subtitle: string;
  description: string;
  theme: 'construart' | 'festa' | 'cestas';
  pages: {
    pageNumber: number;
    label: string;
    caption: string;
    formatLabel: string;
    imageUrl?: string;
  }[];
}

export const MARQUEE_ITEMS = [
  'Posts de feed',
  'Stories',
  'Catálogos',
  'Identidade visual',
];

export const HERO_CATALOG_CARDS = [
  {
    id: 'hero-construart',
    slotCode: 'Capa 01',
    brand: 'Construart',
    label: 'Catálogo de materiais e acabamentos',
    formatLabel: 'Catálogo digital · A4 / PDF',
    theme: 'construart' as const,
    imageUrl: '/assets/aistudio/1_c276a17d.png',
  },
  {
    id: 'hero-festa',
    slotCode: 'Capa 02',
    brand: 'Sua Festa na Caixa',
    label: 'Catálogo de caixas de presente personalizadas',
    formatLabel: 'Catálogo digital · Instagram & WhatsApp',
    theme: 'festa' as const,
    imageUrl: '/assets/aistudio/1_a6cdb355.png',
  },
  {
    id: 'hero-cestas',
    slotCode: 'Capa 03',
    brand: 'Cestas Julia Gomes',
    label: 'Catálogo afetivo de cestas e presentes',
    formatLabel: 'Catálogo digital · Edição sazonal',
    theme: 'cestas' as const,
    imageUrl: '/assets/aistudio/1_a5ccb4b6.png',
  },
];

export const CASE_STUDY = {
  brand: 'Sua Festa na Caixa',
  beforeFollowers: 1760,
  afterFollowers: 5424,
  badgeText: 'Crescimento orgânico, sem anúncios pagos',
  beforeSlot: {
    id: 'case-before',
    slotCode: 'Antes',
    brand: 'Sua Festa na Caixa',
    category: 'Print do perfil antigo',
    title: 'Perfil antes da organização',
    caption: 'Perfil antigo no Instagram com 1.760 seguidores, sem padronização visual e sem destaque de marca.',
    formatLabel: 'Captura vertical',
    aspectClass: 'aspect-[9/16]',
    theme: 'festa' as const,
    imageUrl: '/src/assets/artes/18-sua-festa-perfil-antes-1760.jpg',
    imageFit: 'contain' as const,
  },
  afterSlot: {
    id: 'case-after',
    slotCode: 'Depois',
    brand: 'Sua Festa na Caixa',
    category: 'Print do perfil atual',
    title: 'Vitrine organizada da marca',
    caption: 'Perfil organizado com 5.424 seguidores, paleta rosa e coral consistente, capas de destaques e foco no catálogo.',
    formatLabel: 'Captura vertical',
    aspectClass: 'aspect-[9/16]',
    theme: 'festa' as const,
    imageUrl: '/src/assets/artes/19-sua-festa-perfil-depois-5424.jpg',
    imageFit: 'contain' as const,
  },
};

export const CONSTRUART_POSTS: ArtSlotItem[] = [
  {
    id: 'construart-1',
    slotCode: 'Post 01',
    brand: 'Construart',
    category: 'Material de construção',
    title: 'Cimento CSN com entrega e retirada',
    caption: 'Arte de feed da Construart no padrão azul e amarelo da marca, destacando produto, condições e chamada para pedido.',
    formatLabel: 'Feed · 1:1',
    aspectClass: 'aspect-square',
    theme: 'construart',
    imageUrl: '/src/assets/artes/06-post-construart-cimento.png',
  },
  {
    id: 'construart-2',
    slotCode: 'Post 02',
    brand: 'Construart',
    category: 'Material de construção',
    title: 'Areia grossa para concreto',
    caption: 'Post seguindo a grade fixa da marca: selo de cor institucional, produto em evidência e facilidade para pedir pelo WhatsApp.',
    formatLabel: 'Feed · 1:1',
    aspectClass: 'aspect-square',
    theme: 'construart',
    imageUrl: '/src/assets/artes/07-post-construart-areia.png',
  },
  {
    id: 'construart-3',
    slotCode: 'Post 03',
    brand: 'Construart',
    category: 'Material de construção',
    title: 'Chuveiro para o inverno',
    caption: 'Post promocional com contraste azul e amarelo, produto recortado em destaque e chamada direta.',
    formatLabel: 'Feed · 1:1',
    aspectClass: 'aspect-square',
    theme: 'construart',
    imageUrl: '/src/assets/artes/08-post-construart-chuveiro.png',
  },
  {
    id: 'construart-4',
    slotCode: 'Post 04',
    brand: 'Construart',
    category: 'Material de construção',
    title: 'Linha de tintas e pintura',
    caption: 'Composição equilibrada apresentando opções de pintura dentro da identidade visual fixa do feed.',
    formatLabel: 'Feed · 1:1',
    aspectClass: 'aspect-square',
    theme: 'construart',
    imageUrl: '/src/assets/artes/09-post-construart-tinta.png',
  },
  {
    id: 'construart-5',
    slotCode: 'Post 05',
    brand: 'Construart',
    category: 'Material de construção',
    title: 'Super ofertas da semana',
    caption: 'Post comparativo com foco em clareza na leitura de produtos e destaque visual para ofertas da loja.',
    formatLabel: 'Feed · 1:1',
    aspectClass: 'aspect-square',
    theme: 'construart',
    imageUrl: '/src/assets/artes/10-post-construart-super-ofertas.png',
  },
  {
    id: 'construart-6',
    slotCode: 'Post 06',
    brand: 'Construart',
    category: 'Material de construção',
    title: 'Carrinho de mão galvanizado',
    caption: 'Arte limpa destacando produto essencial de obra com cores fixas da Construart e chamada para encomenda.',
    formatLabel: 'Feed · 1:1',
    aspectClass: 'aspect-square',
    theme: 'construart',
    imageUrl: '/src/assets/artes/11-post-construart-carrinho.png',
  },
];

export const FESTA_POSTS: ArtSlotItem[] = [
  {
    id: 'festa-1',
    slotCode: 'Post 01',
    brand: 'Sua Festa na Caixa',
    category: 'Caixas de presente',
    title: 'A cesta perfeita para presentear',
    caption: 'Post da Sua Festa na Caixa em tons de rosa e coral, apresentando variações de cestas com destaque visual e leveza.',
    formatLabel: 'Feed · 4:5',
    aspectClass: 'aspect-[4/5]',
    theme: 'festa',
    imageUrl: '/src/assets/artes/20-post-sua-festa-cesta-perfeita.png',
  },
  {
    id: 'festa-2',
    slotCode: 'Post 02',
    brand: 'Sua Festa na Caixa',
    category: 'Caixas de presente',
    title: 'Buquês personalizados',
    caption: 'Layout afetivo em paleta quente destacando modelos de buquê e convidando o cliente a escolher pelo WhatsApp.',
    formatLabel: 'Feed · 4:5',
    aspectClass: 'aspect-[4/5]',
    theme: 'festa',
    imageUrl: '/src/assets/artes/21-post-sua-festa-buque.png',
  },
  {
    id: 'festa-3',
    slotCode: 'Post 03',
    brand: 'Sua Festa na Caixa',
    category: 'Caixas de presente',
    title: 'Chamada para o catálogo digital',
    caption: 'Arte de conversão leve convidando o cliente a conhecer todas as opções direto no catálogo.',
    formatLabel: 'Feed · 4:5',
    aspectClass: 'aspect-[4/5]',
    theme: 'festa',
    imageUrl: '/src/assets/artes/22-post-sua-festa-catalogo-digital.png',
  },
  {
    id: 'festa-4',
    slotCode: 'Post 04',
    brand: 'Sua Festa na Caixa',
    category: 'Caixas de presente',
    title: 'Cestas com bolo',
    caption: 'Post delicado valorizando a combinação perfeita de bolo e cesta para datas especiais.',
    formatLabel: 'Feed · 4:5',
    aspectClass: 'aspect-[4/5]',
    theme: 'festa',
    imageUrl: '/src/assets/artes/23-post-sua-festa-bolo.png',
  },
];

export const CATALOGS: CatalogItem[] = [
  {
    id: 'cat-construart',
    brand: 'Construart',
    subtitle: 'Material de construção',
    description: 'Catálogo direto ao ponto para agilizar orçamentos no balcão e no WhatsApp.',
    theme: 'construart',
    pages: [
      {
        pageNumber: 1,
        label: 'Capa do catálogo',
        caption: 'Capa Construart em azul e amarelo com logo fixa e destaques de entrega, parcelamento e atendimento.',
        formatLabel: 'Página 01 · Capa',
        imageUrl: '/assets/aistudio/1_c276a17d.png',
      },
      {
        pageNumber: 2,
        label: 'Bruto e Estrutural · Cimentos',
        caption: 'Lâmina organizada por tipo e marca de cimento para facilitar a escolha na obra.',
        formatLabel: 'Página 02 · Cimentos',
        imageUrl: '/assets/aistudio/4_49d40369.png',
      },
      {
        pageNumber: 3,
        label: 'Bruto e Estrutural · Básicos',
        caption: 'Areia, pedra brita, argamassa e vergalhão dispostos em grade padronizada.',
        formatLabel: 'Página 03 · Básicos',
        imageUrl: '/assets/aistudio/5_6b3b35c9.png',
      },
      {
        pageNumber: 4,
        label: 'Bruto e Estrutural · Alvenaria',
        caption: 'Tijolo, bloco de concreto, canaleta e impermeabilizante organizados com marcas parceiras.',
        formatLabel: 'Página 04 · Alvenaria',
        imageUrl: '/assets/aistudio/6_27dddb2d.png',
      },
      {
        pageNumber: 5,
        label: 'Pintura e complementos',
        caption: 'Tintas, rolos, pincéis e acessórios apresentados de forma limpa e escaneável.',
        formatLabel: 'Página 05 · Pintura',
        imageUrl: '/assets/aistudio/7_39549e17.png',
      },
      {
        pageNumber: 6,
        label: 'Instalações e Elétrica',
        caption: 'Página final de categorias reunindo chuveiros, resistências, tomadas e lâmpadas.',
        formatLabel: 'Página 06 · Elétrica',
        imageUrl: '/assets/aistudio/8_5df4ad1b.png',
      },
    ],
  },
  {
    id: 'cat-festa',
    brand: 'Sua Festa na Caixa',
    subtitle: 'Caixas de presente',
    description: 'Experiência leve e afetiva para o cliente escolher a caixa ideal em poucos toques.',
    theme: 'festa',
    pages: [
      {
        pageNumber: 1,
        label: 'Capa do catálogo',
        caption: 'Capa editorial da Sua Festa na Caixa em tons salmão e creme, apresentando o catálogo personalizado.',
        formatLabel: 'Página 01 · Capa',
        imageUrl: '/assets/aistudio/1_a6cdb355.png',
      },
      {
        pageNumber: 2,
        label: 'Tabela de opções',
        caption: 'Visão geral organizada com os modelos disponíveis e formas de pagamento.',
        formatLabel: 'Página 02 · Tabela',
        imageUrl: '/assets/aistudio/2_7383b0c2.png',
      },
      {
        pageNumber: 3,
        label: 'Avisos e encomendas',
        caption: 'Orientações sobre personalização, substituições e prazo de encomenda com clareza e leveza.',
        formatLabel: 'Página 03 · Avisos',
        imageUrl: '/assets/aistudio/3_c9e79406.png',
      },
      {
        pageNumber: 4,
        label: 'Buquê de borboleta',
        caption: 'Vitrine destacando variações coloridas do buquê de borboleta em destaque visual.',
        formatLabel: 'Página 04 · Buquê',
        imageUrl: '/assets/aistudio/4_b20f4e0f.png',
      },
      {
        pageNumber: 5,
        label: 'Caixa com balão bubble',
        caption: 'Composição detalhando os itens que acompanham a caixa com balão bubble personalizado.',
        formatLabel: 'Página 05 · Bubble',
        imageUrl: '/assets/aistudio/5_c7c76de0.png',
      },
      {
        pageNumber: 6,
        label: 'Caixa arco de balão',
        caption: 'Modelo festivo com arco de balões, bolo e lista organizada dos itens incluídos.',
        formatLabel: 'Página 06 · Arco',
        imageUrl: '/assets/aistudio/6_15f6fdb5.png',
      },
      {
        pageNumber: 7,
        label: 'Caixa arco com balão bubble',
        caption: 'Combinação de arco de balões e bubble personalizado com leitura limpa dos itens.',
        formatLabel: 'Página 07 · Arco + Bubble',
        imageUrl: '/assets/aistudio/7_31ab5f3c.png',
      },
      {
        pageNumber: 8,
        label: 'Caixa arco com painel Kids',
        caption: 'Opções temáticas infantis com painel e balões organizados para escolha rápida.',
        formatLabel: 'Página 08 · Kids',
        imageUrl: '/assets/aistudio/8_f0b8c11c.png',
      },
      {
        pageNumber: 9,
        label: 'Caixa com painel horizontal Kids',
        caption: 'Variações temáticas horizontais com lista detalhada de doces, lanche e bolo.',
        formatLabel: 'Página 09 · Painel Kids',
        imageUrl: '/assets/aistudio/9_876d9852.png',
      },
      {
        pageNumber: 10,
        label: 'Caixa arco de coração',
        caption: 'Modelo romântico com arco em formato de coração e composição visual delicada.',
        formatLabel: 'Página 10 · Coração',
        imageUrl: '/assets/aistudio/10_25a7b0e3.png',
      },
      {
        pageNumber: 11,
        label: 'Contracapa e pedido',
        caption: 'Fechamento visual do catálogo convidando o cliente a fazer o pedido pelo WhatsApp.',
        formatLabel: 'Página 11 · Contato',
        imageUrl: '/assets/aistudio/11_deafe114.png',
      },
    ],
  },
  {
    id: 'cat-cestas',
    brand: 'Cestas Julia Gomes',
    subtitle: 'Cestas e presentes',
    description: 'Catálogo delicado com ritmo de revista para datas comemorativas e presentes diários.',
    theme: 'cestas',
    pages: [
      {
        pageNumber: 1,
        label: 'Capa do catálogo',
        caption: 'Capa afetiva da Cestas Julia Gomes destacando textura artesanal e sensação de carinho.',
        formatLabel: 'Página 01 · Capa',
        imageUrl: '/assets/aistudio/1_a5ccb4b6.png',
      },
      {
        pageNumber: 2,
        label: 'Tabela de opções',
        caption: 'Índice organizado das cestas de café da manhã, chocolates e petiscos com formas de pagamento.',
        formatLabel: 'Página 02 · Tabela',
        imageUrl: '/assets/aistudio/2_31fbb6f8.png',
      },
      {
        pageNumber: 3,
        label: 'Extras e avisos',
        caption: 'Itens adicionais disponíveis, orientações de personalização e prazo para encomendas.',
        formatLabel: 'Página 03 · Extras',
        imageUrl: '/assets/aistudio/3_a3264e85.png',
      },
      {
        pageNumber: 4,
        label: 'Cestas de Café da Manhã 1',
        caption: 'Apresentação dos modelos Café Leve, Café Matinal e Café Doce com fotos reais.',
        formatLabel: 'Página 04 · Café da manhã',
        imageUrl: '/assets/aistudio/4_b86804c8.png',
      },
      {
        pageNumber: 5,
        label: 'Cestas de Café da Manhã 2',
        caption: 'Continuação da linha matinal com as opções Café Fit, Café Surpresa e Café Delicado.',
        formatLabel: 'Página 05 · Café da manhã',
        imageUrl: '/assets/aistudio/5_73bde215.png',
      },
      {
        pageNumber: 6,
        label: 'Cestas Chocolate 1',
        caption: 'Seleção doce apresentando Choco Simples, Choco Floral e Choco Médio.',
        formatLabel: 'Página 06 · Chocolates',
        imageUrl: '/assets/aistudio/6_27aa21e0.png',
      },
      {
        pageNumber: 7,
        label: 'Cestas Chocolate 2',
        caption: 'Mais combinações especiais com Choco Premium, Choco Combo e Choco Kids.',
        formatLabel: 'Página 07 · Chocolates',
        imageUrl: '/assets/aistudio/7_4064ef2d.png',
      },
      {
        pageNumber: 8,
        label: 'Cestas Petisco',
        caption: 'Vitrine das opções Cesta Petisco e Cesta Fondue para ocasiões e comemorações.',
        formatLabel: 'Página 08 · Petiscos',
        imageUrl: '/assets/aistudio/8_86ab66a7.png',
      },
      {
        pageNumber: 9,
        label: 'Contracapa',
        caption: 'Fechamento delicado da Cestas Julia Gomes reforçando o cuidado em cada presente.',
        formatLabel: 'Página 09 · Final',
        imageUrl: '/assets/aistudio/9_142b95d9.png',
      },
    ],
  },
];

export const IDENTITY_LOGOS: ArtSlotItem[] = [
  {
    id: 'logo-advocacia',
    slotCode: 'Logo 01',
    brand: 'Julia Gomes Advocacia',
    category: 'Identidade sóbria e elegante',
    title: 'Marca para escritório de advocacia',
    caption: 'Logo sóbria e elegante criada para transmitir confiança, seriedade e equilíbrio institucional.',
    formatLabel: 'Identidade · 1:1',
    aspectClass: 'aspect-square',
    theme: 'advocacia',
    imageUrl: '/src/assets/artes/35-logo-julia-gomes-advogada.png',
    imageFit: 'contain',
  },
  {
    id: 'logo-festa',
    slotCode: 'Logo 02',
    brand: 'Sua Festa na Caixa',
    category: 'Identidade afetiva para presentes',
    title: 'Marca leve e acolhedora',
    caption: 'Logo principal da Sua Festa na Caixa com curva delicada, fácil leitura no perfil e aplicação em adesivos e caixas.',
    formatLabel: 'Identidade · 1:1',
    aspectClass: 'aspect-square',
    theme: 'festa',
    imageUrl: '/src/assets/artes/36-logo-sua-festa-na-caixa.png',
    imageFit: 'contain',
  },
  {
    id: 'logo-cestas',
    slotCode: 'Logo 03',
    brand: 'Cestas Julia Gomes',
    category: 'Identidade carinhosa para cestas',
    title: 'Marca artesanal para presentear',
    caption: 'Logo da Cestas Julia Gomes criada para transmitir afeto, cuidado e delicadeza em etiquetas, cartões e redes sociais.',
    formatLabel: 'Identidade · 1:1',
    aspectClass: 'aspect-square',
    theme: 'cestas',
    imageUrl: '/src/assets/artes/34-logo-jg-cestas.png',
    imageFit: 'contain',
  },
];

export const ABOUT_PORTRAIT_SLOT: ArtSlotItem = {
  id: 'about-camila',
  slotCode: 'Retrato',
  brand: 'Camila Moraes',
  category: 'Social media e design',
  title: 'Camila Moraes',
  caption: 'Social media e designer responsável por organizar o Instagram de pequenos negócios.',
  formatLabel: 'Retrato · 1:1',
  aspectClass: 'aspect-square',
  theme: 'camila',
  imageUrl: '/src/assets/artes/37-foto-camila-moraes.jpg',
  objectPosition: 'object-top',
};

export const ABOUT_DIFFERENTIALS = [
  {
    number: '01',
    title: 'Organização do começo ao fim',
    description: 'Calendário claro, aprovações sem ruído e rotina consistente para o seu Instagram não ficar parado.',
  },
  {
    number: '02',
    title: 'Olhar de agência',
    description: 'Experiência diária entre criação, sites e atendimento trazendo padrão profissional para pequenos negócios.',
  },
  {
    number: '03',
    title: 'Foco em vender',
    description: 'Cada arte nasce para apresentar melhor o seu produto, facilitar a escolha e levar o cliente ao WhatsApp.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Conversa',
    description: 'Entendemos o seu negócio, o público que compra de você e o que hoje falta no seu perfil.',
  },
  {
    step: '02',
    title: 'Planejamento',
    description: 'Definimos a linha visual, as cores da marca, os temas da semana e o objetivo de cada conteúdo.',
  },
  {
    step: '03',
    title: 'Criação',
    description: 'Produção dos posts, stories, catálogos e identidade com cuidado em cada detalhe e leitura no celular.',
  },
  {
    step: '04',
    title: 'Ajustes e entrega',
    description: 'Você revisa com tranquilidade, alinhamos os detalhes finais e recebe tudo pronto para publicar.',
  },
];

export const MONTHLY_PACKAGE_ITEMS = [
  {
    quantity: '1',
    label: 'Uma análise de perfil',
    detail: 'Diagnóstico completo da vitrine, bio, destaques e oportunidades de organização.',
  },
  {
    quantity: '2',
    label: 'Dois posts por semana',
    detail: 'Artes criadas dentro da identidade da marca para manter o feed vivo e coerente.',
  },
  {
    quantity: '3',
    label: 'Três stories por semana',
    detail: 'Sequências práticas para mostrar bastidores, ofertas e chamar o cliente para conversar.',
  },
  {
    quantity: '4',
    label: 'Uma reunião semanal',
    detail: 'Alinhamento rápido para acompanhar resultados, tirar dúvidas e planejar os próximos passos.',
  },
];
