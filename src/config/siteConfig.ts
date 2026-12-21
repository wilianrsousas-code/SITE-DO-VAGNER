/**
 * CONFIGURAÇÃO CENTRAL — VAGNER COSTA | CORRETOR DE IMÓVEIS
 *
 * Tudo o que aparece no site sai deste arquivo. Para mudar um texto, um preço
 * ou uma data, mude aqui.
 *
 * REGRA DOS PREÇOS: um preço de campanha só aparece no site enquanto a data de
 * hoje estiver entre `campaign.validFrom` e `campaign.validUntil`. Sem data, ou
 * com a data vencida, o site esconde os valores e a arte da campanha e mostra
 * "peça a tabela atual". Assim nenhum preço velho fica no ar.
 *
 * Procure por [CONFIRMAR] para ver o que ainda precisa de um dado real.
 */

export interface PriceCondition {
  label: string;
  originalPrice?: string;
  price: string;
  detail: string;
}

export interface Campaign {
  /** Nome da campanha, como aparece no material da construtora. */
  name: string;
  /** Primeiro dia da condição, no formato AAAA-MM-DD. Vazio = não confirmado. */
  validFrom: string;
  /** Último dia da condição, no formato AAAA-MM-DD. Vazio = não confirmado. */
  validUntil: string;
  /** Resumo curto dos valores, mostrado no card. */
  priceHighlight: string;
  conditions: PriceCondition[];
  /** Arte oficial da campanha (mostrada só enquanto a campanha vale). */
  artSrc?: string;
}

export interface DevelopmentGalleryImage {
  src: string;
  label: string;
}

export type RegionId = "sao-paulo" | "franco-da-rocha";

export interface DevelopmentItem {
  id: string;
  name: string;
  region: RegionId;
  builder: string;
  neighborhood: string;
  status: "disponivel" | "vendido";
  /** Tipo de unidade, como aparece no material da construtora. */
  propertyType: string;
  /** Uma linha sobre o empreendimento, sem preço. */
  summary: string;
  highlights: string[];
  programTags: string[];
  campaign?: Campaign;
  coverSrc?: string;
  gallery?: DevelopmentGalleryImage[];
  /** Aviso mostrado sobre as fotos (ex.: perspectivas da construtora). */
  imageNote?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface QuizOption {
  id: string;
  label: string;
  /** Como a resposta entra na mensagem de WhatsApp. */
  messageText: string;
}

export interface QuizQuestion {
  id: "tipo" | "regiao" | "prazo" | "fgts";
  question: string;
  options: QuizOption[];
}

export interface StepItem {
  title: string;
  description: string;
}

export const siteConfig = {
  brand: {
    name: "VAGNER COSTA",
    shortName: "Vagner Costa",
    roleTitle: "Corretor de Imóveis",
    creci: "CRECI 270 543-F",
    motto: "Realizando sonhos, mudando histórias.",
    logoFullSrc: "/images/vagner-costa-logo.webp",
    logoEmblemSrc: "/images/vagner-costa-emblem.webp",
    portraitSrc: "/images/vagner-costa-portrait.webp",
  },

  contact: {
    whatsappNumber: "5511933427170",
    whatsappDisplay: "(11) 93342-7170",
    defaultWhatsappMessage:
      "Olá, Vagner! Vi seu site e quero conversar sobre um imóvel.",
    instagramUrl: "https://www.instagram.com/vagner_costa_corretor/",
    instagramHandle: "@vagner_costa_corretor",
    /**
     * [CONFIRMAR] O e-mail antigo (ebenezer@contato.com.br) parecia não ser do
     * Vagner. Fica vazio até ter o e-mail certo; vazio, o site não mostra.
     */
    email: "",
  },

  hero: {
    kicker: "Casas e apartamentos · São Paulo e Franco da Rocha",
    headline: "Seu próximo imóvel começa com uma boa conversa.",
    subtitle:
      "Veja os empreendimentos que o Vagner atende ou monte sua busca em quatro perguntas. Ele volta pelo WhatsApp com as opções que cabem no seu momento e faz a simulação com você.",
    primaryCta: "Ver imóveis",
    secondaryCta: "Falar direto no WhatsApp",
  },

  quiz: {
    kicker: "Monte sua busca",
    title: "Quatro perguntas, e o Vagner já sabe por onde começar.",
    privacyNote:
      "Nada do que você marca aqui fica guardado no site. As respostas viram uma mensagem que você mesmo envia pelo WhatsApp.",
    questions: [
      {
        id: "tipo",
        question: "O que você procura?",
        options: [
          { id: "apto-planta", label: "Apartamento na planta", messageText: "um apartamento na planta" },
          { id: "apto-pronto", label: "Apartamento pronto", messageText: "um apartamento pronto" },
          { id: "casa-planta", label: "Casa na planta", messageText: "uma casa na planta" },
          { id: "casa-pronta", label: "Casa pronta", messageText: "uma casa pronta" },
        ],
      },
      {
        id: "regiao",
        question: "Em qual região?",
        options: [
          { id: "sp", label: "São Paulo (capital)", messageText: "em São Paulo (capital)" },
          { id: "franco", label: "Franco da Rocha", messageText: "em Franco da Rocha" },
          { id: "aberto", label: "Aceito sugestões", messageText: "e aceito sugestões de região" },
        ],
      },
      {
        id: "prazo",
        question: "Para quando?",
        options: [
          { id: "logo", label: "O quanto antes", messageText: "Quero me mudar o quanto antes" },
          { id: "meses", label: "Nos próximos meses", messageText: "Penso em comprar nos próximos meses" },
          { id: "pesquisa", label: "Só estou pesquisando", messageText: "Por enquanto estou pesquisando" },
        ],
      },
      {
        id: "fgts",
        question: "Pensa em usar o FGTS?",
        options: [
          { id: "sim", label: "Sim", messageText: "e penso em usar o FGTS" },
          { id: "nao", label: "Não", messageText: "e não vou usar o FGTS" },
          { id: "nao-sei", label: "Não sei se posso", messageText: "e não sei se posso usar o FGTS" },
        ],
      },
    ] as QuizQuestion[],
    sendLabel: "Enviar para o Vagner no WhatsApp",
  },

  developments: {
    kicker: "Empreendimentos",
    title: "Onde o Vagner atende hoje.",
    subtitle:
      "Valores de campanha mudam com frequência. Quando uma condição está valendo, ela aparece aqui com a data. Fora disso, peça a tabela atual.",
    regionLabels: {
      "sao-paulo": "São Paulo · Longitude",
      "franco-da-rocha": "Franco da Rocha · VIC",
    } as Record<RegionId, string>,
    items: [
      {
        id: "eco-vic-horizonte",
        propertyType: "Apartamento",
        name: "Eco Vic Horizonte",
        region: "franco-da-rocha",
        builder: "VIC",
        neighborhood: "Vila Santista · Franco da Rocha",
        status: "disponivel",
        summary:
          "Condomínio fechado na Av. Pref. Ângelo Celeguim, 1170, perto do centro, da estação de trem e do shopping.",
        highlights: [
          "Plantas com varanda ou com área privativa no térreo",
          "Portaria com biometria e vagas demarcadas",
          "Piscina, espaço gourmet, salão de festas, salão de jogos, fitness, pet place, redário e playground",
          "Lazer entregue decorado e mobiliado",
        ],
        programTags: ["Lançamento", "Lazer completo"],
        coverSrc: "/images/vic/horizonte/lazer-geral.webp",
        gallery: [
          { src: "/images/vic/horizonte/lazer-geral.webp", label: "Implantação e lazer" },
          { src: "/images/vic/horizonte/fachada-diurna.webp", label: "Fachada diurna" },
          { src: "/images/vic/horizonte/fachada-noturna.webp", label: "Fachada noturna" },
          { src: "/images/vic/horizonte/portaria.webp", label: "Portaria com biometria" },
          { src: "/images/vic/horizonte/piscina.webp", label: "Piscina adulto e infantil" },
          { src: "/images/vic/horizonte/espaco-gourmet.webp", label: "Espaço gourmet" },
          { src: "/images/vic/horizonte/salao-de-festas.webp", label: "Salão de festas" },
          { src: "/images/vic/horizonte/espaco-fitness.webp", label: "Espaço fitness" },
          { src: "/images/vic/horizonte/planta-tipo.webp", label: "Planta tipo com varanda" },
          { src: "/images/vic/horizonte/planta-terreo.webp", label: "Planta térreo com área privativa" },
        ],
      },
      {
        id: "longitude-estacao-freguesia",
        propertyType: "Apartamento",
        name: "Longitude Estação Freguesia",
        region: "sao-paulo",
        builder: "Longitude",
        neighborhood: "Freguesia do Ó · Zona Norte de São Paulo",
        status: "disponivel",
        summary: "Apartamentos com e sem varanda, com financiamento pela CAIXA.",
        highlights: [
          "Opções de planta com e sem varanda",
          "Minha Casa Minha Vida (CAIXA)",
          "Unidades HIS 1 e HIS 2 (Prefeitura de São Paulo)",
        ],
        programTags: ["Minha Casa Minha Vida", "HIS 1 e 2"],
        imageNote: "Imagens ilustrativas da Longitude",
        gallery: [
          { src: "https://cdn.longitude.com.br/2026/04/16/11/19/0fdf7ba5d431285b4607ea35b14377aae36d6788.webp", label: "Fachada" },
          { src: "https://cdn.longitude.com.br/2026/04/16/11/19/4f3fbb67257f6bd0bce137fe997a50c244716a71.webp", label: "Portaria" },
          { src: "https://cdn.longitude.com.br/2026/04/16/11/19/d6271669261d9d5ad67dbd3b5a8f2d36abd03cf4.webp", label: "Rooftop" },
          { src: "https://cdn.longitude.com.br/2026/04/16/11/19/3347d4cb36193364d175f26a42b969912d70af3e.webp", label: "Espaço de convivência" },
          { src: "https://cdn.longitude.com.br/2026/04/16/11/19/7864bc32fecc763b83171a18ff205dbd18f04eca.webp", label: "Academia" },
          { src: "https://cdn.longitude.com.br/2026/04/16/11/19/b189752c0a5adb55ed33938ffbff76ed4f55db09.webp", label: "Coworking" },
        ],
        campaign: {
          name: "Esquenta Blue Friday",
          validFrom: "", // [CONFIRMAR] primeiro dia da campanha
          validUntil: "", // [CONFIRMAR] último dia da campanha
          priceHighlight: "A partir de R$ 209 mil",
          artSrc: "/assets/aistudio/WhatsApp_Image_2026-11-01_at_21.38.57__1__ba228cae.jpeg",
          conditions: [
            { label: "Sem varanda", originalPrice: "de R$ 219 mil", price: "R$ 209 mil", detail: "Condição de campanha" },
            { label: "Sem varanda", originalPrice: "de R$ 229 mil", price: "R$ 215 mil", detail: "Condição de campanha" },
            { label: "Com varanda", originalPrice: "de R$ 229 mil", price: "R$ 219 mil", detail: "Condição de campanha" },
          ],
        },
      },
      {
        id: "longitude-tiete",
        propertyType: "Studio e apartamento",
        name: "Longitude Tietê",
        region: "sao-paulo",
        builder: "Longitude",
        neighborhood: "Vila Pirituba · Zona Norte de São Paulo",
        status: "disponivel",
        summary: "Studios e apartamentos sem varanda, com financiamento pela CAIXA.",
        highlights: [
          "Studios e apartamentos sem varanda",
          "Minha Casa Minha Vida (CAIXA)",
          "Unidades HIS 2 (Prefeitura de São Paulo)",
        ],
        programTags: ["Minha Casa Minha Vida", "HIS 2"],
        imageNote: "Imagens ilustrativas da Longitude",
        gallery: [
          { src: "https://cdn.longitude.com.br/2026/01/29/10/50/0ba5262bdbf688927ee530a01b091617e6b29352.webp", label: "Fachada" },
          { src: "https://cdn.longitude.com.br/2026/01/29/10/51/b2eea7840a1cc4eff719093694faaa24ba515988.webp", label: "Prédio no bairro" },
          { src: "https://cdn.longitude.com.br/2026/01/29/10/50/9cb79802de1aef8e6ea4ee4c3571d5ff672d6b89.webp", label: "Portaria" },
          { src: "https://cdn.longitude.com.br/2026/01/29/10/50/00f1a7a92ae92db38d55e232f588f3d6baae554c.webp", label: "Praça de convivência" },
          { src: "https://cdn.longitude.com.br/2026/01/29/10/50/00efd1d04e6b4bcb9533b4c0484955446777e51a.webp", label: "Lounge" },
          { src: "https://cdn.longitude.com.br/2026/01/29/10/50/05d77c02a80905845e6c55a44d9f2697bb848132.webp", label: "Brinquedoteca" },
        ],
        campaign: {
          name: "Esquenta Blue Friday",
          validFrom: "", // [CONFIRMAR]
          validUntil: "", // [CONFIRMAR]
          priceHighlight: "Studios R$ 189 mil · Aptos R$ 229 mil",
          artSrc: "/assets/aistudio/WhatsApp_Image_2026-11-01_at_21.38.57__2__0b804795.jpeg",
          conditions: [
            { label: "Studio (Mód 1)", price: "R$ 189 mil", detail: "Condição de campanha" },
            { label: "Apartamento sem varanda", originalPrice: "de R$ 244 mil", price: "R$ 229 mil", detail: "Condição de campanha" },
          ],
        },
      },
      {
        id: "longitude-rio-branco",
        propertyType: "Unidade residencial",
        name: "Longitude Rio Branco",
        region: "sao-paulo",
        builder: "Longitude",
        neighborhood: "Santa Ifigênia · Centro de São Paulo",
        status: "disponivel",
        summary: "Unidades com financiamento pela CAIXA, na região central de São Paulo.",
        highlights: [
          "Minha Casa Minha Vida (CAIXA)",
          "Unidades HIS 1 e HIS 2 (Prefeitura de São Paulo)",
        ],
        programTags: ["Minha Casa Minha Vida", "HIS 1 e 2"],
        imageNote: "Imagens ilustrativas da Longitude",
        gallery: [
          { src: "https://cdn.longitude.com.br/2025/10/23/17/28/e6ddccb6d1940b309924d4aadbb7ab30f0a3e3d7.webp", label: "Fachada" },
          { src: "https://cdn.longitude.com.br/2025/10/23/17/28/b38d22891d0bc46fc3dfab3bc6768236c221629b.webp", label: "Portaria" },
          { src: "https://cdn.longitude.com.br/2025/10/23/17/28/1a6ca69036cd1831195b4029b23d3d01be881aed.webp", label: "Piscina" },
          { src: "https://cdn.longitude.com.br/2025/10/23/17/28/1670475a7b8a82ba361cebad0017fe21e38ccd4e.webp", label: "Academia" },
          { src: "https://cdn.longitude.com.br/2025/10/23/17/28/66cd473dc903b544edab8ecdfc396c4b4338fa0f.webp", label: "Coworking" },
          { src: "https://cdn.longitude.com.br/2025/10/23/17/28/fb82e575f4d2a48f3ed9df392cea73d6c3b24b71.webp", label: "Salão de festas" },
        ],
        campaign: {
          name: "Esquenta Blue Friday",
          validFrom: "", // [CONFIRMAR]
          validUntil: "", // [CONFIRMAR]
          priceHighlight: "Unidades promocionais por R$ 249 mil",
          artSrc: "/assets/aistudio/WhatsApp_Image_2026-11-01_at_21.38.57_0ca626b0.jpeg",
          conditions: [
            {
              label: "Unidades promocionais",
              price: "R$ 249 mil",
              detail: "Compra sem entrada com financiamento 100% (consulte condições)",
            },
          ],
        },
      },
      {
        id: "longitude-estacao-tucuruvi",
        propertyType: "Studio",
        name: "Longitude Estação Tucuruvi",
        region: "sao-paulo",
        builder: "Longitude",
        neighborhood: "Tucuruvi · Zona Norte de São Paulo",
        status: "disponivel",
        summary: "Studios na Zona Norte, com financiamento pela CAIXA.",
        highlights: [
          "Studios no Tucuruvi",
          "Minha Casa Minha Vida (CAIXA)",
          "Unidades HIS 1 e HMP (Prefeitura de São Paulo)",
        ],
        programTags: ["Minha Casa Minha Vida", "HIS 1 · HMP"],
        imageNote: "Imagens ilustrativas da Longitude",
        gallery: [
          { src: "https://cdn.longitude.com.br/2026/09/25/17/39/d3f85c4c6a1889b42998e348ca4373fea9d47e59.webp", label: "Fachada" },
          { src: "https://cdn.longitude.com.br/2026/09/25/17/39/c4d73aa56a28968a7a88929287d74772e03f0760.webp", label: "Fachada, outro ângulo" },
          { src: "https://cdn.longitude.com.br/2026/07/22/17/07/238adbf69a9304af5f4006dba310e4b9c892002c.webp", label: "Portaria" },
          { src: "https://cdn.longitude.com.br/2026/07/29/14/42/69fa0fc8614cab612b2639d9f6efc1e03bb8714e.webp", label: "Academia" },
          { src: "https://cdn.longitude.com.br/2026/07/22/17/07/0fd8944d928e7a73c759b24072c2bcf40149d603.webp", label: "Churrasqueira" },
          { src: "https://cdn.longitude.com.br/2026/07/29/14/42/cb869ca41054cf440442d2451e8c189f7b180fa2.webp", label: "Playground" },
        ],
        campaign: {
          name: "Esquenta Blue Friday",
          validFrom: "", // [CONFIRMAR]
          validUntil: "", // [CONFIRMAR]
          priceHighlight: "Studios a partir de R$ 209 mil",
          artSrc: "/assets/aistudio/WhatsApp_Image_2026-11-01_at_21.38.58__1__affe1269.jpeg",
          conditions: [
            { label: "Studios", price: "A partir de R$ 209 mil", detail: "Condição de campanha (consulte condições)" },
          ],
        },
      },
      {
        id: "longitude-citta",
        propertyType: "Unidade residencial",
        name: "Longitude Città",
        region: "sao-paulo",
        builder: "Longitude",
        neighborhood: "Cidade Tiradentes · Zona Leste de São Paulo",
        status: "disponivel",
        summary: "Unidades residenciais com financiamento pela CAIXA.",
        highlights: [
          "Minha Casa Minha Vida (CAIXA)",
          "Unidades HIS 1, HIS 2 e HMP (Prefeitura de São Paulo)",
        ],
        programTags: ["Minha Casa Minha Vida", "HIS 1 e 2 · HMP"],
        imageNote: "Imagens ilustrativas da Longitude",
        gallery: [
          { src: "https://cdn.longitude.com.br/2025/09/08/15/29/bd7cf83429b39b9d047aaf2749bced19ddee26d9.webp", label: "Fachada" },
          { src: "https://cdn.longitude.com.br/2025/09/08/15/29/b9b1b153b399f70325530e6a33977c003dce38da.webp", label: "Portaria" },
          { src: "https://cdn.longitude.com.br/2025/09/08/15/29/e221e3648f89cacbad06dc28960a399ae162f686.webp", label: "Quadra" },
          { src: "https://cdn.longitude.com.br/2025/09/08/15/29/e63e30b09d767251576e2c9d185c1c82f9ca2b72.webp", label: "Bicicletário" },
          { src: "https://cdn.longitude.com.br/2025/09/08/15/29/e6671739b72dddfd8d1740696cef0a95a5d87541.webp", label: "Oficina de bricolagem" },
        ],
        campaign: {
          name: "Esquenta Blue Friday",
          validFrom: "", // [CONFIRMAR]
          validUntil: "", // [CONFIRMAR]
          priceHighlight: "A partir de R$ 199 mil",
          artSrc: "/assets/aistudio/WhatsApp_Image_2026-11-01_at_21.38.58_4e87baf2.jpeg",
          conditions: [
            { label: "Unidades residenciais", price: "A partir de R$ 199 mil", detail: "Parcelamento em até 60x (consulte condições)" },
          ],
        },
      },
      {
        id: "eco-vic-panorama",
        propertyType: "Apartamento",
        name: "Eco Vic Panorama",
        region: "franco-da-rocha",
        builder: "VIC",
        neighborhood: "Vila Olinda · Franco da Rocha",
        status: "vendido",
        summary: "Todas as unidades já foram vendidas.",
        highlights: [
          "Apartamentos de 47,22 m² a 55,16 m² com varanda",
          "Biometria na portaria e na entrada das torres",
        ],
        programTags: ["100% vendido"],
        coverSrc: "/images/vic/panorama/fachada-diurna.webp",
      },
    ] as DevelopmentItem[],
  },

  steps: {
    kicker: "Como funciona",
    title: "Do primeiro oi até as chaves.",
    items: [
      {
        title: "Conversa",
        description:
          "Você conta o que procura, e o Vagner apresenta as opções que fazem sentido para a sua região e o seu orçamento.",
      },
      {
        title: "Simulação",
        description:
          "Juntos, vocês simulam parcelas, entrada, FGTS e Minha Casa Minha Vida para o seu perfil.",
      },
      {
        title: "Aprovação",
        description:
          "O Vagner orienta a documentação e acompanha a análise de crédito no banco.",
      },
      {
        title: "Contrato e chaves",
        description:
          "Você assina sabendo o que está assinando, com acompanhamento até a entrega.",
      },
    ] as StepItem[],
  },

  faq: {
    kicker: "Dúvidas comuns",
    title: "Antes de comprar, é normal perguntar.",
    items: [
      {
        question: "O que é o Minha Casa Minha Vida?",
        answer:
          "É o programa habitacional do Governo Federal, com financiamento pela CAIXA. O enquadramento depende da renda da família e é definido pelo banco. Na simulação, o Vagner confere com você em qual faixa você se encaixa.",
      },
      {
        question: "Posso usar o FGTS?",
        answer:
          "Em muitos casos, sim, mas depende das regras do FGTS e da sua situação. Marque na busca que pensa em usar, e o Vagner confere com você.",
      },
      {
        question: "O que querem dizer HIS e HMP?",
        answer:
          "São categorias da Prefeitura de São Paulo: Habitação de Interesse Social (HIS 1 e HIS 2) e Habitação de Mercado Popular (HMP). Cada uma tem limites de renda próprios, e isso define quem pode comprar cada unidade.",
      },
      {
        question: "Os preços do site estão atualizados?",
        answer:
          "Um preço de campanha só aparece aqui enquanto a campanha está valendo, e sempre com a data. Quando não aparece preço, peça a tabela atual ao Vagner. Valores e condições dependem da disponibilidade de unidades e da análise de crédito.",
      },
      {
        question: "A simulação tem compromisso?",
        answer: "Não. Você conversa, entende os números e decide com calma.",
      },
    ] as FaqItem[],
  },

  about: {
    kicker: "Quem vai te atender",
    title: "Vagner Costa, corretor de imóveis.",
    paragraphs: [
      "Vagner apresenta casas e apartamentos, na planta e prontos, com simulações claras e acompanhamento em cada etapa da compra.",
      "Trabalha com empreendimentos da Longitude, em São Paulo, e da VIC, em Franco da Rocha. O foco é achar a condição de pagamento e a localização que fazem sentido para você.",
    ],
  },

  finalCta: {
    headline: "Pronto para dar o próximo passo?",
    description:
      "Mande uma mensagem. O Vagner responde e combina a simulação com você.",
    buttonLabel: "Chamar o Vagner no WhatsApp",
  },

  footer: {
    disclaimer:
      "Valores e condições sujeitos à disponibilidade de unidades e à análise de crédito. Imagens dos empreendimentos são ilustrativas e fornecidas pelas construtoras.",
    privacy:
      "Este site não coleta dados pessoais. O contato acontece pelo WhatsApp, por iniciativa sua.",
  },
};

/** Monta o link do WhatsApp com a mensagem já escrita. */
export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/** Converte "AAAA-MM-DD" em data local (fim do dia quando endOfDay). */
function parseDay(value: string, endOfDay: boolean): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = endOfDay
    ? new Date(year, month, day, 23, 59, 59)
    : new Date(year, month, day, 0, 0, 0);
  // Recusa datas impossíveis (ex.: 2026-11-31), que o JavaScript empurraria para o mês seguinte.
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) return null;
  return date;
}

/** A campanha só vale com as duas datas preenchidas e hoje dentro delas. */
export function isCampaignActive(
  campaign: Campaign | undefined,
  today: Date = new Date()
): boolean {
  if (!campaign) return false;
  const from = parseDay(campaign.validFrom, false);
  const until = parseDay(campaign.validUntil, true);
  if (!from || !until) return false;
  return today >= from && today <= until;
}

/** "2026-12-31" vira "31/12/2026". */
export function formatDay(value: string): string {
  const date = parseDay(value, false);
  return date ? date.toLocaleDateString("pt-BR") : "";
}
