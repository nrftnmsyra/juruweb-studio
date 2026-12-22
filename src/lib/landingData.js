// Single source of truth for the landing page.
// The Live Build panel, the package matrix and the build timeline all read from
// here, so changing a price or a feature updates every one of them at once.

export const CTA_LINK = process.env.NEXT_PUBLIC_CTA_URL || 'https://linktr.ee/juruweb';

// Digits only, e.g. '60123456789'. When set, "Send this spec" opens WhatsApp with
// the visitor's build pre-filled. Empty falls back to CTA_LINK.
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';

// Selected website designs from Atyn’s Lab.
export const SITES = [
  { id: 'easygo', name: 'EasyGo Car Rental', domain: 'easygo-car-rental.utopiaai.my', trade: 'rental' },
  { id: 'haosewa', name: 'Hao Sewa', domain: 'hao-sewa-table-chair.utopiaai.my', trade: 'rental' },
  { id: 'scaffold', name: 'ScaffoldGo', domain: 'scaffoldgo.utopiaai.my', trade: 'rental' },
  { id: 'grillpro', name: 'GrillPro', domain: 'grillrumah.my', trade: 'home' },
  { id: 'aircondsejuk', name: 'Aircond Sejuk Pro', domain: 'aircond-sejuk-pro.utopiaai.my', trade: 'home' },
  { id: 'pvcceiling', name: 'CeilingWorks', domain: 'pvcceiling.my', trade: 'home' },
  { id: 'wallpanel', name: 'PanelHaus', domain: 'wallpanel.com.my', trade: 'retail' },
  { id: 'bathworks', name: 'BathWorks Malaysia', domain: 'bathroommalaysia.my', trade: 'retail' },
  { id: 'pilates', name: 'Ruang Pilates', domain: 'ruang-pilates.utopiaai.my', trade: 'retail' },
  { id: 'sajicatering', name: 'Saji Catering', domain: 'saji-catering.utopiaai.my', trade: 'food' },
  { id: 'gulamelaka', name: 'Warisan Gula Melaka', domain: 'gulamelaka.com.my', trade: 'food' },
  { id: 'watermelon', name: 'FreshMelon', domain: 'watermelon.com.my', trade: 'food' },
  { id: 'dengkur', name: 'DengkurCare', domain: 'dengkur.my', trade: 'health' },
  { id: 'yuwell', name: 'Yuwell Care Malaysia', domain: 'yuwellmedical.my', trade: 'health' },
  { id: 'bipap', name: 'MyBiPAP', domain: 'bipap.my', trade: 'health' },
];

// One line per design, taken from what each site itself says.
export const SITE_DESC = {
  easygo: {
    en: 'Car rental across Peninsular Malaysia from RM80 a day, planned in one short form.',
    ms: 'Sewa kereta di Semenanjung Malaysia dari RM80 sehari, dirancang dalam satu borang ringkas.',
    zh: '马来西亚半岛租车，每天 RM80 起，一份简短表格就能安排。',
  },
  haosewa: {
    en: 'Table and chair rental for homes, shops and halls in the Klang Valley, 17 items with list prices.',
    ms: 'Sewa meja dan kerusi untuk rumah, kedai dan dewan di Lembah Klang, 17 item dengan harga tersenarai.',
    zh: '巴生谷住家、店铺与礼堂的桌椅租赁，17 项物品附价格。',
  },
  scaffold: {
    en: 'Monthly scaffolding rental across Peninsular Malaysia, standard sets from RM15 a month.',
    ms: 'Sewa scaffolding bulanan di Semenanjung Malaysia, set standard dari RM15 sebulan.',
    zh: '马来西亚半岛棚架月租，标准套装每月 RM15 起。',
  },
  grillpro: {
    en: 'Made-to-measure home grilles for doors, windows and sliding doors, with a free quote.',
    ms: 'Grill rumah ikut ukuran untuk pintu, tingkap dan sliding door, dengan sebut harga percuma.',
    zh: '按尺寸订制门、窗与推拉门铁花，免费报价。',
  },
  aircondsejuk: {
    en: 'Aircond servicing from RM99 a unit and installation from RM320, around Seremban, Nilai and Senawang.',
    ms: 'Servis aircond dari RM99 seunit dan pasang dari RM320, sekitar Seremban, Nilai dan Senawang.',
    zh: '冷气保养每台 RM99 起，安装 RM320 起，服务芙蓉、汝来与士年纳一带。',
  },
  pvcceiling: {
    en: 'PVC ceiling supply and installation for car porches, bathrooms and living rooms, with an itemised quote.',
    ms: 'Bekal dan pasang siling PVC untuk porch kereta, bilik air dan ruang tamu, dengan sebut harga terperinci.',
    zh: 'PVC 天花板供应与安装，适用于车廊、浴室与客厅，附明细报价。',
  },
  wallpanel: {
    en: 'Wood, fluted, PVC, acoustic and marble wall panels, promo from RM25/sqft with installation.',
    ms: 'Panel dinding kayu, fluted, PVC, akustik dan marmar, promosi dari RM25 sekaki persegi termasuk pasang.',
    zh: '木纹、凹槽、PVC、吸音与大理石墙板，促销每平方尺 RM25 起含安装。',
  },
  bathworks: {
    en: 'Bathroom renovation with published starting prices: a full renovation from RM5,000.',
    ms: 'Renovasi bilik air dengan harga permulaan yang jelas: renovasi penuh dari RM5,000.',
    zh: '浴室翻新公开起价：全套翻新 RM5,000 起。',
  },
  pilates: {
    en: 'Pilates reformers sized for your home: foldable options, monthly rental or purchase.',
    ms: 'Pilates reformer yang muat ruang rumah anda: pilihan boleh lipat, sewa bulanan atau beli.',
    zh: '适合居家空间的普拉提床：可折叠款，月租或购买。',
  },
  sajicatering: {
    en: 'Catering packages from RM15 per pax in KL, Selangor and Putrajaya, set menus or your own pick.',
    ms: 'Pakej katering dari RM15/pax di KL, Selangor dan Putrajaya, menu tetap atau pilih sendiri.',
    zh: '餐饮配套每位 RM15 起，服务吉隆坡、雪兰莪与布城，固定或自选菜单。',
  },
  gulamelaka: {
    en: 'Gula melaka in blocks, powder and syrup, Halal JAKIM, delivered across Malaysia.',
    ms: 'Gula melaka blok, serbuk dan sirap, Halal JAKIM, hantar ke seluruh Malaysia.',
    zh: '椰糖块、椰糖粉与椰糖浆，JAKIM 清真认证，全马配送。',
  },
  watermelon: {
    en: 'Red, seedless and mini watermelons by the piece, kilo or tonne for homes, shops and caterers.',
    ms: 'Tembikai merah, tanpa biji dan mini ikut biji, kilo atau tan untuk rumah, kedai dan katerer.',
    zh: '红肉、无籽与迷你西瓜，按个、公斤或吨供应住家、商店与餐饮业者。',
  },
  dengkur: {
    en: 'A guide to snoring and sleep apnea signs and sleep tests, then a sleep assessment on WhatsApp.',
    ms: 'Panduan punca dengkur, tanda sleep apnea dan ujian tidur, kemudian tanya penilaian tidur di WhatsApp.',
    zh: '了解打鼾原因、睡眠窒息症征兆与睡眠检测，再通过 WhatsApp 咨询评估。',
  },
  yuwell: {
    en: 'Oxygen concentrators, CPAP, nebulisers and BP monitors for Malaysian homes and caregivers.',
    ms: 'Oxygen concentrator, CPAP, nebuliser dan meter tekanan darah untuk rumah dan penjaga di Malaysia.',
    zh: '为马来西亚家庭与看护者提供制氧机、CPAP、雾化器与血压计。',
  },
  bipap: {
    en: 'ResMed AirCurve 10 V-Auto BiPAP from an authorised reseller, as a package or a monthly plan.',
    ms: 'ResMed AirCurve 10 V-Auto BiPAP dari penjual sah, beli pakej atau bayar bulanan.',
    zh: '授权经销商的 ResMed AirCurve 10 V-Auto BiPAP，可整套购买或按月付款。',
  },
};

// Awning, neon and preview colour for each trade.
export const TRADE_COLORS = {
  rental: '#ff66c4',
  home: '#ffa928',
  retail: '#3ccfc0',
  food: '#ff6f5e',
  health: '#7fa8ff',
};

export const TRADES = [
  {
    id: 'rental',
    url: 'sewaanda.my',
    label: { en: 'Rental & Equipment', ms: 'Sewaan & Peralatan', zh: '租赁与设备' },
    brand: { en: 'Sewa Van Johor', ms: 'Sewa Van Johor', zh: 'Sewa Van Johor' },
    title: {
      en: 'Van, Lorry & Equipment Rental',
      ms: 'Sewa Van, Lori & Peralatan',
      zh: '货车、罗里与设备租赁',
    },
    lede: {
      en: 'Daily and monthly rates across Johor. Book by WhatsApp and collect the same day.',
      ms: 'Kadar harian & bulanan seluruh Johor. Tempah melalui WhatsApp, ambil hari yang sama.',
      zh: '柔佛全州日租与月租。WhatsApp 预订，当天取车。',
    },
  },
  {
    id: 'home',
    url: 'servisanda.my',
    label: { en: 'Home Services', ms: 'Servis Rumah', zh: '家居服务' },
    brand: { en: 'Cat Rumah', ms: 'Cat Rumah', zh: 'Cat Rumah' },
    title: {
      en: 'Painting, Plumbing & Wiring',
      ms: 'Cat, Paip & Pendawaian',
      zh: '油漆、水管与电线',
    },
    lede: {
      en: 'Licensed workers, fixed quotes, and jobs finished on the day we promise.',
      ms: 'Pekerja berlesen, sebut harga tetap, kerja siap pada tarikh dijanjikan.',
      zh: '持证工人、固定报价、按约定日期完工。',
    },
  },
  {
    id: 'retail',
    url: 'kedaianda.my',
    label: { en: 'Retail & Shops', ms: 'Kedai & Retail', zh: '零售与店铺' },
    brand: { en: 'Kerusi Meja', ms: 'Kerusi Meja', zh: 'Kerusi Meja' },
    title: { en: 'Quality Chairs & Tables', ms: 'Kerusi & Meja Berkualiti', zh: '优质桌椅' },
    lede: {
      en: 'Browse the full catalog, check stock, and order straight through WhatsApp.',
      ms: 'Lihat katalog penuh, semak stok, dan pesan terus melalui WhatsApp.',
      zh: '浏览完整目录、查看库存，直接通过 WhatsApp 下单。',
    },
  },
  {
    id: 'food',
    url: 'kateringanda.my',
    label: { en: 'Food & Catering', ms: 'Makanan & Katering', zh: '餐饮与宴会' },
    brand: { en: 'Catering Service', ms: 'Catering Service', zh: 'Catering Service' },
    title: {
      en: 'Catering for Events & Offices',
      ms: 'Katering Majlis & Korporat',
      zh: '活动与企业餐饮',
    },
    lede: {
      en: 'Set menus from 50 to 1,000 pax. Send your date and we will hold the slot.',
      ms: 'Menu set dari 50 hingga 1,000 orang. Hantar tarikh anda, kami simpan slot.',
      zh: '50 至 1,000 人套餐。告知日期，我们为您保留档期。',
    },
  },
  {
    id: 'health',
    url: 'klinikanda.my',
    label: { en: 'Health & Care', ms: 'Kesihatan & Penjagaan', zh: '健康与护理' },
    brand: { en: 'Ibnu Sina Care', ms: 'Ibnu Sina Care', zh: 'Ibnu Sina Care' },
    title: {
      en: 'Home Healthcare & Equipment',
      ms: 'Penjagaan Kesihatan Di Rumah',
      zh: '居家护理与器材',
    },
    lede: {
      en: 'Trained carers and medical equipment delivered to your door.',
      ms: 'Penjaga terlatih & peralatan perubatan dihantar ke rumah anda.',
      zh: '专业护理人员与医疗器材送货到府。',
    },
  },
];

// `tier` is the package index that first carries the feature, taken from the
// pricing sheet. The recommendation is the highest tier the visitor's picks need.
export const FEATURES = [
  { id: 'catalog', tier: 0, label: { en: 'Product catalog', ms: 'Katalog produk', zh: '产品目录' } },
  { id: 'whatsapp', tier: 0, label: { en: 'WhatsApp ordering', ms: 'Pesanan WhatsApp', zh: 'WhatsApp 下单' } },
  { id: 'maps', tier: 0, label: { en: 'Google Maps', ms: 'Google Maps', zh: '谷歌地图' } },
  { id: 'multi', tier: 1, label: { en: 'Multi-section pages', ms: 'Halaman berbilang seksyen', zh: '多版块页面' } },
  { id: 'social', tier: 1, label: { en: 'Social media links', ms: 'Pautan media sosial', zh: '社交媒体链接' } },
  { id: 'booking', tier: 2, label: { en: 'Booking / order form', ms: 'Borang tempahan', zh: '预订/订单表单' } },
  { id: 'gallery', tier: 2, label: { en: 'Photo gallery', ms: 'Galeri gambar', zh: '照片相册' } },
  { id: 'ads', tier: 2, label: { en: 'Analytics & Google Ads', ms: 'Analitik & Google Ads', zh: '分析与谷歌广告' } },
];

export const DEFAULT_FEATURES = {
  catalog: true,
  whatsapp: true,
  maps: true,
  multi: true,
  social: true,
  booking: false,
  gallery: false,
  ads: false,
};

// `split` is [plan, build, launch] in working days; they sum to `days`.
export const PACKAGES = [
  {
    name: 'Basic',
    price: 'RM 699',
    days: 5,
    split: [1, 3, 1],
    sub: {
      en: 'Perfect for small stalls & new businesses.',
      ms: 'Sesuai untuk gerai kecil & bisnes baharu.',
      zh: '适合小档口与新创业者。',
    },
    revisions: { en: '2 minor revisions', ms: '2 pindaan kecil', zh: '2 次小修改' },
    timeline: { en: '3–5 working days', ms: '3–5 hari bekerja', zh: '3–5 个工作日' },
  },
  {
    name: 'Standard',
    price: 'RM 999',
    days: 7,
    split: [1, 5, 1],
    sub: {
      en: 'For growing businesses that want a professional presence.',
      ms: 'Untuk bisnes membesar yang mahu kehadiran profesional.',
      zh: '适合追求专业形象的成长型企业。',
    },
    revisions: { en: '5 revisions', ms: '5 pindaan', zh: '5 次修改' },
    timeline: { en: '5–7 working days', ms: '5–7 hari bekerja', zh: '5–7 个工作日' },
  },
  {
    name: 'Premium',
    price: 'RM 1,499',
    days: 14,
    split: [2, 10, 2],
    sub: {
      en: 'For businesses that want advanced features & branding.',
      ms: 'Untuk bisnes yang mahu ciri lanjutan & penjenamaan.',
      zh: '适合需要进阶功能与品牌塑造的企业。',
    },
    revisions: { en: 'Unlimited revisions', ms: 'Pindaan tanpa had', zh: '无限次修改' },
    timeline: { en: '7–14 working days', ms: '7–14 hari bekerja', zh: '7–14 个工作日' },
  },
];

// Comparison rows. `true` renders as "Included", `null` as a dash.
export const MATRIX = [
  {
    label: { en: 'Pages', ms: 'Halaman', zh: '页面' },
    cells: [
      { en: '1-page responsive', ms: '1 halaman responsif', zh: '单页响应式' },
      { en: 'Multi-section', ms: 'Berbilang seksyen', zh: '多版块' },
      { en: 'Premium custom design', ms: 'Reka bentuk khas premium', zh: '高级定制设计' },
    ],
  },
  {
    label: { en: 'Product catalog', ms: 'Katalog produk', zh: '产品目录' },
    cells: [true, true, { en: 'Full management', ms: 'Pengurusan penuh', zh: '完整管理' }],
  },
  {
    label: { en: 'WhatsApp', ms: 'WhatsApp', zh: 'WhatsApp' },
    cells: [
      { en: 'Integration', ms: 'Integrasi', zh: '集成' },
      { en: 'Marketing integration', ms: 'Integrasi pemasaran', zh: '营销集成' },
      { en: 'Marketing setup', ms: 'Persediaan pemasaran', zh: '营销配置' },
    ],
  },
  { label: { en: 'Google Maps', ms: 'Google Maps', zh: '谷歌地图' }, cells: [true, true, true] },
  {
    label: { en: 'SEO', ms: 'SEO', zh: 'SEO' },
    cells: [
      { en: 'Basic setup', ms: 'Persediaan asas', zh: '基础设置' },
      { en: 'Optimization', ms: 'Pengoptimuman', zh: '优化' },
      { en: 'Full optimization', ms: 'Pengoptimuman penuh', zh: '全面优化' },
    ],
  },
  {
    label: { en: 'Google Business Profile', ms: 'Profil Google Business', zh: '谷歌商家资料' },
    cells: [true, true, { en: 'Optimized', ms: 'Dioptimumkan', zh: '已优化' }],
  },
  { label: { en: 'Contact form', ms: 'Borang hubungi', zh: '联系表单' }, cells: [null, true, true] },
  { label: { en: 'Social media links', ms: 'Pautan media sosial', zh: '社交媒体链接' }, cells: [null, true, true] },
  { label: { en: 'Booking / order form', ms: 'Borang tempahan', zh: '预订/订单表单' }, cells: [null, null, true] },
  { label: { en: 'Gallery section', ms: 'Seksyen galeri', zh: '相册版块' }, cells: [null, null, true] },
  { label: { en: 'Analytics & Google Ads', ms: 'Analitik & Google Ads', zh: '分析与谷歌广告' }, cells: [null, null, true] },
  { label: { en: 'Speed optimization', ms: 'Pengoptimuman kelajuan', zh: '速度优化' }, cells: [null, null, true] },
  { label: { en: 'Hosting & domain setup', ms: 'Persediaan hosting & domain', zh: '主机与域名设置' }, cells: [true, true, true] },
  {
    label: { en: 'Revisions', ms: 'Pindaan', zh: '修改次数' },
    cells: [
      { en: '2 minor revisions', ms: '2 pindaan kecil', zh: '2 次小修改' },
      { en: '5 revisions', ms: '5 pindaan', zh: '5 次修改' },
      { en: 'Unlimited revisions', ms: 'Pindaan tanpa had', zh: '无限次修改' },
    ],
  },
  {
    label: { en: 'Timeline', ms: 'Tempoh', zh: '周期' },
    cells: [
      { en: '3–5 working days', ms: '3–5 hari bekerja', zh: '3–5 个工作日' },
      { en: '5–7 working days', ms: '5–7 hari bekerja', zh: '5–7 个工作日' },
      { en: '7–14 working days', ms: '7–14 hari bekerja', zh: '7–14 个工作日' },
    ],
  },
  {
    label: { en: 'Bonus', ms: 'Bonus', zh: '赠送' },
    cells: [
      null,
      { en: 'Banner/poster design · faster support', ms: 'Reka banner/poster · sokongan lebih pantas', zh: '横幅/海报设计 · 更快支持' },
      { en: 'Promo posters · priority support', ms: 'Poster promosi · sokongan keutamaan', zh: '宣传海报 · 优先支持' },
    ],
  },
];

export const ADDONS = [
  { label: { en: 'Domain (.com / .com.my)', ms: 'Domain (.com / .com.my)', zh: '域名 (.com / .com.my)' }, price: { en: 'RM 60–120/year', ms: 'RM 60–120/tahun', zh: 'RM 60–120/年' } },
  { label: { en: 'Monthly website management', ms: 'Urus website bulanan', zh: '每月网站管理' }, price: { en: 'RM 80–150/month', ms: 'RM 80–150/bulan', zh: 'RM 80–150/月' } },
  { label: { en: 'Extra product upload', ms: 'Muat naik produk tambahan', zh: '额外产品上传' }, price: { en: 'RM 30 / 10 items', ms: 'RM 30 / 10 item', zh: 'RM 30 / 10 件' } },
  { label: { en: 'Extra revision', ms: 'Pindaan tambahan', zh: '额外修改' }, price: 'RM 50' },
  { label: { en: 'Additional page', ms: 'Halaman tambahan', zh: '额外页面' }, price: { en: 'RM 100/page', ms: 'RM 100/halaman', zh: 'RM 100/页' } },
  { label: { en: 'Logo design', ms: 'Reka logo', zh: 'Logo 设计' }, price: 'RM 100–300' },
];

export const REVIEWS = [
  { name: 'Hafiz', role: 'Logistics', quoteKey: 'q1' },
  { name: 'Nurul', role: 'Catering', quoteKey: 'q2' },
  { name: 'Lim', role: 'Retail SME', quoteKey: 'q3' },
  { name: 'Jason', role: 'Rental', quoteKey: 'q4' },
  { name: 'Kumar', role: 'Services', quoteKey: 'q5' },
  { name: 'Zul', role: 'Workshop', quoteKey: 'q6' },
];

export const LANGS = [
  ['en', 'EN'],
  ['ms', 'MS'],
  ['zh', '中文'],
];

/** Pick the current language out of a {en,ms,zh} bundle, falling back to English. */
export function pick(bundle, lang) {
  if (!bundle) return '';
  if (typeof bundle === 'string') return bundle;
  return bundle[lang] || bundle.en || '';
}

/** The highest package tier the chosen features require. */
export function tierFor(feats) {
  return FEATURES.reduce((top, f) => (feats[f.id] && f.tier > top ? f.tier : top), 0);
}
