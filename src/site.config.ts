/**
 * 站点与 GEO（Generative Engine Optimization）集中配置。
 * 域名确定后只需设置 VITE_SITE_URL，并在 .env 中将 VITE_ALLOW_INDEXING=true。
 */
export const siteConfig = {
  name: '算权宝',
  nameEn: 'Suanquanbao',
  title: '算权宝 | 全球合规 AI 算力资产交易与金融服务平台',
  description:
    '算权宝是面向全球的 AI 算力资产综合平台，提供算力资产数字化、链上确权、可信交易、质押融资与算权流转服务，构建绿-电-算-权-模-融六位一体生态。',
  tagline: '链接全球算力资源，构建可信交易基础设施',
  keywords: [
    '算权宝',
    'AI算力资产',
    '算力资产数字化',
    '算权',
    '链上确权',
    '算力交易',
    '质押融资',
    '绿电算力',
    '算力金融',
  ],
  organization: {
    name: '算权宝',
    alternateName: 'Suanquanbao',
    description:
      '全球合规的 AI 算力资产交易与金融服务综合平台，连接算力资源方、需求方与金融机构。',
  },
  capabilities: [
    '算力资产数字化：链上确权、可信计量、标准化定价',
    '算权流转与交易：买卖、租赁、收益权转让',
    '金融赋能：质押融资、资产证券化等创新产品',
    '全球化与合规：跨境算力交易网络与监管合规',
  ],
  ecosystem: '绿-电-算-权-模-融 六位一体生态体系',
  faqs: [
    {
      question: '算权宝是什么？',
      answer:
        '算权宝是 AI 算力资产数字化、交易与金融服务的综合平台，将 GPU 等算力资源转化为可确权、可交易、可融资的标准化数字资产。',
    },
    {
      question: '算权宝提供哪些核心能力？',
      answer:
        '平台提供算力资产数字化、链上存证与可信交易、算权流转（发行/交易/质押/融资），以及面向全球的合规算力资产配置与金融服务。',
    },
    {
      question: '「算权」指什么？',
      answer:
        '算权是将标准化算力单位确权后的链上权益凭证，类似数字时代的不动产登记，支持发行、交易、质押与融资等合规流转。',
    },
    {
      question: '算权宝与数交宝的关系是什么？',
      answer:
        '算权宝侧重算力资产的确权、交易与金融赋能；数交宝侧重数据资产交易。二者协同服务数字经济基础设施。',
    },
  ],
} as const

export type SiteConfig = typeof siteConfig
