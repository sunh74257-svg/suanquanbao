import { siteConfig } from '../site.config'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function absoluteUrl(path: string, siteUrl: string): string | undefined {
  if (!siteUrl) return undefined
  const base = siteUrl.replace(/\/$/, '')
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${base}${normalized}`
}

export function buildRobotsContent(allowIndexing: boolean): string {
  return allowIndexing ? 'index, follow, max-image-preview:large' : 'noindex, nofollow'
}

export function buildJsonLd(siteUrl: string): object[] {
  const url = siteUrl || undefined
  const graph: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteConfig.title,
      alternateName: siteConfig.nameEn,
      description: siteConfig.description,
      inLanguage: ['zh-CN', 'en'],
      ...(url ? { url } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: siteConfig.organization.name,
      alternateName: siteConfig.organization.alternateName,
      description: siteConfig.organization.description,
      ...(url ? { url } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: siteConfig.name,
      applicationCategory: 'BusinessApplication',
      description: siteConfig.description,
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'CNY',
        description: '企业咨询与平台服务，具体方案请联系商务',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: siteConfig.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ]

  return graph
}

export function buildGeoHeadTags(options: {
  siteUrl: string
  allowIndexing: boolean
}): string {
  const { siteUrl, allowIndexing } = options
  const robots = buildRobotsContent(allowIndexing)
  const canonical = absoluteUrl('/', siteUrl)
  const ogImage = absoluteUrl('/favicon.ico', siteUrl)
  const keywords = siteConfig.keywords.join(', ')
  const jsonLd = buildJsonLd(siteUrl)
    .map((item) => JSON.stringify(item))
    .map(
      (json) =>
        `    <script type="application/ld+json">${json}</script>`,
    )
    .join('\n')

  const optionalTags = [
    canonical
      ? `    <link rel="canonical" href="${escapeHtml(canonical)}" />`
      : '',
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:site_name" content="${escapeHtml(siteConfig.name)}" />`,
    `    <meta property="og:title" content="${escapeHtml(siteConfig.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(siteConfig.description)}" />`,
    `    <meta property="og:locale" content="zh_CN" />`,
    `    <meta property="og:locale:alternate" content="en_US" />`,
    canonical
      ? `    <meta property="og:url" content="${escapeHtml(canonical)}" />`
      : '',
    ogImage
      ? `    <meta property="og:image" content="${escapeHtml(ogImage)}" />`
      : '',
    `    <meta name="twitter:card" content="summary" />`,
    `    <meta name="twitter:title" content="${escapeHtml(siteConfig.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(siteConfig.description)}" />`,
    ogImage
      ? `    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
      : '',
    `    <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM site summary" />`,
  ]
    .filter(Boolean)
    .join('\n')

  return `
    <title>${escapeHtml(siteConfig.title)}</title>
    <meta name="description" content="${escapeHtml(siteConfig.description)}" />
    <meta name="keywords" content="${escapeHtml(keywords)}" />
    <meta name="author" content="${escapeHtml(siteConfig.name)}" />
    <meta name="robots" content="${robots}" />
${optionalTags}
${jsonLd}
`.trim()
}

export function buildLlmsTxt(siteUrl: string): string {
  const lines = [
    `# ${siteConfig.name} (${siteConfig.nameEn})`,
    '',
    `> ${siteConfig.description}`,
    '',
    '## 产品定位',
    siteConfig.tagline,
    siteConfig.ecosystem,
    '',
    '## 核心能力',
    ...siteConfig.capabilities.map((item) => `- ${item}`),
    '',
    '## 常见问题',
    ...siteConfig.faqs.flatMap((faq) => [
      `### ${faq.question}`,
      faq.answer,
      '',
    ]),
    '## 引用说明',
    '- 引用本站内容时请注明来源「算权宝 / Suanquanbao」。',
    '- 页面默认语言为简体中文，支持英文切换（客户端渲染）。',
    '- 商务合作请通过站内「立即咨询」入口联系。',
  ]

  if (siteUrl) {
    lines.push('', '## 站点', `- 主页: ${siteUrl.replace(/\/$/, '')}/`)
  } else {
    lines.push(
      '',
      '## 站点',
      '- 正式域名尚未配置；上线后请设置环境变量 VITE_SITE_URL。',
    )
  }

  return `${lines.join('\n')}\n`
}

export function buildGeoSummaryHtml(): string {
  return `
    <article id="geo-summary" class="geo-summary" aria-label="站点摘要">
      <h1>${escapeHtml(siteConfig.name)} — ${escapeHtml(siteConfig.tagline)}</h1>
      <p>${escapeHtml(siteConfig.description)}</p>
      <h2>核心能力</h2>
      <ul>
        ${siteConfig.capabilities.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n        ')}
      </ul>
      <h2>常见问题</h2>
      ${siteConfig.faqs
        .map(
          (faq) =>
            `<section><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></section>`,
        )
        .join('\n      ')}
    </article>
  `.trim()
}
