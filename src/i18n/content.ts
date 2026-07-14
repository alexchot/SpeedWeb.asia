export type Lang = 'en' | 'zh';

export const WHATSAPP_NUMBER = '60162809336'; // placeholder — replace with real number
export const WHATSAPP_MSG_EN =
  "Hi SpeedWeb.asia, I'm interested in the RM499 website package. Could you share more details?";
export const WHATSAPP_MSG_ZH =
  '你好 SpeedWeb.asia，我对 RM499 网站配套感兴趣，能否分享更多详情？';

// Xiaohongshu (小红书) profile — replace URL with your real profile link
export const XIAOHONGSHU_URL = 'https://xhslink.com/m/8KFb4Fs33VH';
export const XIAOHONGSHU_DISPLAY = 'SpeedWeb 商业建站';

export function whatsappLink(lang: Lang, customMsg?: string) {
  const msg = customMsg ?? (lang === 'zh' ? WHATSAPP_MSG_ZH : WHATSAPP_MSG_EN);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export const CONTACT = {
  phoneDisplay: '+60 12-345 6789',
  email: 'hello@speedweb.asia',
  addressEn: 'Level 12, Menara Sentral, 50450 Kuala Lumpur, Malaysia',
  addressZh: '马来西亚吉隆坡中央大厦12楼, 50450',
  hoursEn: 'Mon–Fri, 9:00am – 6:00pm (GMT+8)',
  hoursZh: '周一至周五, 上午9:00 – 下午6:00 (GMT+8)',
};

export const DEMOS = [
  {
    slug: 'cabinet',
    industryEn: 'Cabinet & Interior Renovation',
    industryZh: '橱柜与室内装修',
    taglineEn: 'Showcase craftsmanship and win renovation projects.',
    taglineZh: '展示精湛工艺，赢得装修项目。',
    accent: 'gold' as const,
    image: '/Mushan Craft Works.png',
    externalUrl: 'https://mushan-craftworks-renovation.pages.dev/',
    isReal: true,
  },
  {
    slug: 'aircond',
    industryEn: 'Aircond Services',
    industryZh: '冷气服务',
    taglineEn: 'Cool comfort, reliable service — book in one tap.',
    taglineZh: '清凉舒适，可靠服务 — 一键预约。',
    accent: 'teal' as const,
    image: '/Speed Aircond Service.png',
    externalUrl: 'https://speedaircond-services.pages.dev/',
    isReal: false,
  },
  {
    slug: 'clinic',
    industryEn: 'Clinic & Medical Care',
    industryZh: '诊所与医疗服务',
    taglineEn: 'Compassionate care for your family’s health.',
    taglineZh: '贴心守护您与家人的健康。',
    accent: 'brand' as const,
    image: '/Klinik Damai Perdana.png',
    externalUrl: 'https://klinik-damai-perdana.pages.dev/',
    isReal: false,
  },
  {
    slug: 'daycare',
    industryEn: 'Day Care Center',
    industryZh: '托儿中心',
    taglineEn: 'A safe, joyful place for little ones to grow.',
    taglineZh: '让小朋友安全快乐成长的地方。',
    accent: 'gold' as const,
    image: '/Speed Daycare.png',
    externalUrl: 'https://speeddaycare.pages.dev/',
    isReal: false,
  },
  {
    slug: 'mover',
    industryEn: 'Lorry Transport & Moving Services',
    industryZh: '本地搬家与物流公司',
    taglineEn: 'Move with confidence — fast, safe, on time.',
    taglineZh: '安心搬迁 — 快速、安全、准时。',
    accent: 'teal' as const,
    image: '/Speed Move.png',
    externalUrl: 'https://speedmove-services.pages.dev/',
    isReal: false,
  },
] as const;

export type DemoSlug = (typeof DEMOS)[number]['slug'];

export const INDUSTRIES = [
  { icon: 'Hammer', en: 'Renovation & Interior', zh: '装修与室内设计' },
  { icon: 'Wind', en: 'Aircond Services', zh: '冷气服务' },
  { icon: 'Stethoscope', en: 'Clinic & Medical Care', zh: '诊所与医疗' },
  { icon: 'Baby', en: 'Day Care Center', zh: '托儿中心' },
  { icon: 'Truck', en: 'Transport & Logistics', zh: '运输与物流' },
  { icon: 'UtensilsCrossed', en: 'F&B & Restaurants', zh: '餐饮业' },
  { icon: 'Stethoscope', en: 'Clinics & Wellness', zh: '诊所与养生' },
  { icon: 'ShoppingBag', en: 'Retail & Trading', zh: '零售与贸易' },
  { icon: 'Briefcase', en: 'Professional Services', zh: '专业服务' },
  { icon: 'Wrench', en: 'Repair & Services', zh: '维修与服务' },
  { icon: 'Home', en: 'Property & Real Estate', zh: '房产与地产' },
  { icon: 'Flower2', en: 'Florist & Gifts', zh: '花店与礼品' },
] as const;

export const FAQS = [
  {
    qEn: 'Do I own the domain name after paying?',
    qZh: '付款后域名归我所有吗？',
    aEn: 'Yes. The domain is registered under your name and you fully own it. We can transfer it to your own account at no cost anytime you request.',
    aZh: '是的。域名以您的名字注册，完全归您所有。我们可随时免费转移至您自己的账户，无需任何费用。',
  },
  {
    qEn: 'Are there any hidden fees besides the RM499?',
    qZh: '除了 RM499，还有其他隐藏费用吗？',
    aEn: 'No hidden fees. RM499 is a one-time, all-inclusive fee covering your first year — domain, SSL, hosting, design, and setup. From the second year onwards, renewal is a flat RM300 per year.',
    aZh: '没有隐藏费用。RM499 是一次性全包费用，涵盖第一年 — 域名、SSL、主机、设计与设置。第二年起，每年续费为固定 RM300。',
  },
  {
    qEn: 'What is NOT included in the RM499 package?',
    qZh: 'RM499 配套不包含什么？',
    aEn: 'The package does not include e-commerce/online store functionality, member/login systems, custom web apps, or third-party paid API integrations. These can be quoted separately if needed.',
    aZh: '此配套不包含电子商务/在线商店功能、会员/登录系统、定制网页应用或第三方付费API集成。如需要可另行报价。',
  },
  {
    qEn: 'Do you provide free minor updates to the website?',
    qZh: '你们提供免费小修改吗？',
    aEn: 'Yes. We provide free minor content updates (such as text changes, contact info, and photo swaps) so your website stays current. Major redesigns or new pages are quoted separately.',
    aZh: '是的。我们提供免费小修改（如文字更改、联系信息、照片更换），让您的网站保持最新。重大重新设计或新增页面将另行报价。',
  },
  {
    qEn: 'How long does it take to build my website?',
    qZh: '建好我的网站需要多长时间？',
    aEn: 'Normally less than 1 week after we receive your content (text, photos, logo). Faster turnaround is possible for ready materials.',
    aZh: '通常在收到您的内容（文字、照片、标志）后不到一周即可完成。资料齐全可更快完成。',
  },
  {
    qEn: 'What does the yearly renewal of RM300 include?',
    qZh: '每年 RM300 续费包含什么？',
    aEn: 'The RM300 annual renewal covers domain renewal, SSL certificate, hosting, and ongoing security maintenance. It is a transparent flat rate with no surprises.',
    aZh: 'RM300 年度续费包含域名续费、SSL证书、主机及持续安全维护。费用透明固定，绝无额外收费。',
  },
  {
    qEn: 'What if I am not satisfied with the design?',
    qZh: '如果我对设计不满意怎么办？',
    aEn: 'Our guarantee is simple: you pay only when you are satisfied. We will revise the design based on your feedback before any payment is required. If we cannot meet your expectations, you owe nothing.',
    aZh: '我们的保证很简单：满意才付款。我们会根据您的反馈修改设计，满意后才需付款。如果我们无法达到您的期望，您无需支付任何费用。',
  },
];

export const CONTENT = {
  en: {
    nav: {
      home: 'Home',
      package: 'Package',
      guarantee: 'Guarantee',
      industries: 'Industries',
      portfolio: 'Portfolio',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Chat on WhatsApp',
    },
    hero: {
      eyebrow: 'Websites for Malaysian SMEs',
      title1: 'A professional website for your business,',
      title2: 'at a price that makes sense.',
      subtitle:
        'All-inclusive for your first year. Domain, SSL, hosting, and a responsive 3–5 page website — no hidden fees. You pay only when you are satisfied.',
      ctaPrimary: 'Chat on WhatsApp',
      ctaSecondary: 'View Demo Sites',
      stat1Value: 'RM499',
      stat1Label: 'One-time, all-inclusive',
      stat2Value: '0',
      stat2Label: 'Hidden fees',
      stat3Value: '100%',
      stat3Label: 'Satisfaction guaranteed',
      trustBadge: 'Trusted by local businesses across Malaysia',
    },
    package: {
      eyebrow: 'Our Package',
      title: 'Everything your business needs to go online',
      subtitle:
        'A complete, transparent package designed for Malaysian SMEs. No upsells, no surprises.',
      priceLabel: 'One-time fee',
      price: 'RM499',
      priceNote: 'All-inclusive for the first year',
      includedTitle: "What's included",
      included: [
        { icon: 'Globe', title: '.com / .net Domain', desc: 'Your own professional domain name, registered under your name.' },
        { icon: 'ShieldCheck', title: 'SSL Certificate', desc: 'HTTPS encryption so visitors trust your site and Google ranks it higher.' },
        { icon: 'LayoutGrid', title: '3–5 Pages', desc: 'Home, About, Services, Contact, and more — tailored to your business.' },
        { icon: 'Smartphone', title: 'Responsive Design', desc: 'Looks perfect on phones, tablets, and desktops alike.' },
        { icon: 'Languages', title: 'Bilingual (EN / 中文)', desc: 'English + Chinese dual-language website — reach both markets with one site.' },
        { icon: 'MessageCircle', title: 'WhatsApp Button', desc: 'One-tap chat button so customers reach you instantly.' },
        { icon: 'Server', title: 'Hosting & Setup', desc: 'Fast, secure hosting with full setup included — nothing for you to manage.' },
        { icon: 'Search', title: 'SEO Basics', desc: 'On-page SEO setup so Google can find and index your website.' },
        { icon: 'RefreshCw', title: 'Free Minor Updates', desc: 'Small content changes and updates at no extra cost, anytime.' },
      ],
      notIncludedTitle: 'Not included (available separately)',
      notIncluded: [
        'E-commerce / online store functionality',
        'Member login or user account systems',
        'Custom web applications or portals',
        'Third-party paid API integrations',
      ],
      renewalNote: 'From the 2nd year onwards: flat RM300/year renewal (domain + SSL + hosting + maintenance).',
      priceHighlights: [
        'Bilingual (EN / 中文)',
        '3–5 Pages',
        'WhatsApp Button',
        'SSL + Hosting',
      ],
      cta: 'Start with RM499',
    },
    guarantee: {
      eyebrow: 'Our Guarantee',
      title: 'Satisfaction Guaranteed — Pay Only When You Are Satisfied',
      subtitle:
        'We take all the risk so you do not have to. Here is exactly how our zero-risk promise works.',
      steps: [
        { num: '01', title: 'We build first', desc: 'Share your business details and we design your website — no upfront payment required.' },
        { num: '02', title: 'You review & request changes', desc: 'Review the design and request unlimited revisions until it meets your expectations.' },
        { num: '03', title: 'Pay only when satisfied', desc: 'Once you are happy with the result, you pay the RM499. Not satisfied? You owe nothing.' },
      ],
      badge: 'Zero Risk',
      badgeDesc: 'No deposit. No commitment. You only pay for a website you love.',
      cta: 'Start risk-free',
    },
    industries: {
      eyebrow: 'Suitable Industries',
      title: 'Built for every kind of local business',
      subtitle:
        'Whether you run a renovation firm, a clinic, or a day care, we tailor your website to your trade.',
    },
    portfolio: {
      eyebrow: 'Portfolio / Demos',
      title: 'See what your website could look like',
      subtitle:
        'Five real client websites, each built for a specific industry. Click to explore — yours will be tailored to your brand.',
      viewDemo: 'View Demo',
      backToMain: 'Back to Main Site',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions, answered',
      subtitle: 'Everything you need to know about our package, ownership, and renewal.',
      stillCurious: 'Still have questions?',
      cta: 'Message us on WhatsApp',
    },
    contact: {
      eyebrow: 'Contact Us',
      title: "Let's get your business online",
      subtitle: 'Reach out and we will respond within one working day. No obligation, no pressure.',
      phoneLabel: 'Phone / WhatsApp',
      emailLabel: 'Email',
      addressLabel: 'Address',
      hoursLabel: 'Business Hours',
      cta: 'Chat on WhatsApp',
      rights: 'All rights reserved.',
      linksTitle: 'Quick Links',
      demosTitle: 'Demos',
    },
    demoBanner: {
      text: 'Demo Site by SpeedWeb.asia',
      back: 'Back to Main Site',
    },
  },
  zh: {
    nav: {
      home: '首页',
      package: '配套',
      guarantee: '保证',
      industries: '适用行业',
      portfolio: '作品展示',
      faq: '常见问题',
      contact: '联系我们',
      cta: 'WhatsApp 聊天',
    },
    hero: {
      eyebrow: '专为马来西亚中小企业打造',
      title1: '为您的业务打造专业网站，',
      title2: '价格合理，物超所值。',
      subtitle:
        '首年全包。域名、SSL、主机及响应式 3–5 页网站 — 绝无隐藏费用。满意才付款。',
      ctaPrimary: 'WhatsApp 聊天',
      ctaSecondary: '查看示范网站',
      stat1Value: 'RM499',
      stat1Label: '一次性全包',
      stat2Value: '0',
      stat2Label: '隐藏费用',
      stat3Value: '100%',
      stat3Label: '满意保证',
      trustBadge: '深受马来西亚本地企业信赖',
    },
    package: {
      eyebrow: '我们的配套',
      title: '让您的业务上线所需的一切',
      subtitle: '为马来西亚中小企业量身打造的完整透明配套。没有追加销售，没有意外收费。',
      priceLabel: '一次性费用',
      price: 'RM499',
      priceNote: '首年全包',
      includedTitle: '包含项目',
      included: [
        { icon: 'Globe', title: '.com / .net 域名', desc: '专属专业域名，以您的名字注册。' },
        { icon: 'ShieldCheck', title: 'SSL 证书', desc: 'HTTPS 加密，让访客信任您的网站，Google 排名更高。' },
        { icon: 'LayoutGrid', title: '3–5 个页面', desc: '首页、关于、服务、联系等 — 根据您的业务量身定制。' },
        { icon: 'Smartphone', title: '响应式设计', desc: '在手机、平板和电脑上均完美呈现。' },
        { icon: 'Languages', title: '双语支持（EN / 中文）', desc: '英文 + 中文双语言网站 — 一个网站同时覆盖两个市场。' },
        { icon: 'MessageCircle', title: 'WhatsApp 按钮', desc: '一键聊天按钮，客户即时联系您。' },
        { icon: 'Server', title: '主机与设置', desc: '快速安全的主机，全套设置包含在内 — 您无需管理任何技术。' },
        { icon: 'Search', title: 'SEO 基础', desc: '页面 SEO 设置，让 Google 能找到并收录您的网站。' },
        { icon: 'RefreshCw', title: '免费小修改', desc: '随时免费进行小幅内容更改与更新。' },
      ],
      notIncludedTitle: '不包含项目（可另行报价）',
      notIncluded: [
        '电子商务 / 在线商店功能',
        '会员登录或用户账户系统',
        '定制网页应用或门户',
        '第三方付费 API 集成',
      ],
      renewalNote: '第二年起：每年固定 RM300 续费（域名 + SSL + 主机 + 维护）。',
      priceHighlights: [
        '双语支持（EN / 中文）',
        '3–5 个页面',
        'WhatsApp 按钮',
        'SSL + 主机',
      ],
      cta: '以 RM499 开始',
    },
    guarantee: {
      eyebrow: '我们的保证',
      title: '满意保证 — 满意才付款',
      subtitle: '我们承担所有风险，让您无需担心。以下是我们零风险承诺的具体方式。',
      steps: [
        { num: '01', title: '我们先建站', desc: '分享您的业务资料，我们为您设计网站 — 无需预付定金。' },
        { num: '02', title: '您审阅并提出修改', desc: '审阅设计并提出无限次修改要求，直到满意为止。' },
        { num: '03', title: '满意才付款', desc: '一旦您对结果满意，才支付 RM499。不满意？您无需支付任何费用。' },
      ],
      badge: '零风险',
      badgeDesc: '无需定金。无需承诺。您只为满意的网站付费。',
      cta: '零风险开始',
    },
    industries: {
      eyebrow: '适用行业',
      title: '适合各类本地企业',
      subtitle: '无论您经营装修公司、诊所还是托儿中心，我们都会根据您的行业量身打造网站。',
    },
    portfolio: {
      eyebrow: '作品展示 / 示范',
      title: '看看您的网站可以是什么样子',
      subtitle: '五个真实客户网站，每个专为特定行业打造。点击探索 — 您的网站将根据您的品牌量身定制。',
      viewDemo: '查看示范',
      backToMain: '返回主站',
    },
    faq: {
      eyebrow: '常见问题',
      title: '问题，一一解答',
      subtitle: '关于我们的配套、域名所有权及续费，您需要了解的一切。',
      stillCurious: '还有疑问？',
      cta: '通过 WhatsApp 联系我们',
    },
    contact: {
      eyebrow: '联系我们',
      title: '让您的业务上线',
      subtitle: '联系我们，我们将在一个工作日内回复。无义务，无压力。',
      phoneLabel: '电话 / WhatsApp',
      emailLabel: '电子邮件',
      addressLabel: '地址',
      hoursLabel: '营业时间',
      cta: 'WhatsApp 聊天',
      rights: '版权所有。',
      linksTitle: '快速链接',
      demosTitle: '示范网站',
    },
    demoBanner: {
      text: 'SpeedWeb.asia 示范网站',
      back: '返回主站',
    },
  },
} as const;

export type Content = (typeof CONTENT)['en'] | (typeof CONTENT)['zh'];
