#!/usr/bin/env node
/**
 * Chemify — Post-Build Multilingual Static SEO & AEO Pre-Renderer
 * Generates 15 real static HTML entrypoints (EN / FR / AR x 5 routes)
 * with localized <title>, <meta>, canonical, hreflang, Open Graph,
 * Twitter Cards, Schema.org JSON-LD @graph, and rich semantic crawlable
 * HTML inside <div id="root"> so AI bots (GPTBot, OAI-SearchBot,
 * PerplexityBot, ClaudeBot, Google-Extended) and search engines can read
 * 100% of Chemify's content without executing JavaScript.
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');
const SITE_URL = 'https://chemify.solaymanbuilds.com';
const SITE_NAME = 'Chemify';
const SITE_AUTHOR = 'Solayman Builds';
const OG_IMAGE = `${SITE_URL}/assets/images/ghibli-botanical-lab.jpg`;
const LAST_MODIFIED = new Date().toISOString().slice(0, 10);

const VIEWS = ['home', 'elements', 'lab', 'tools', 'about'];
const LANGS = ['en', 'fr', 'ar'];

const VIEW_SLUGS = {
  home: '',
  elements: 'elements',
  lab: 'lab',
  tools: 'tools',
  about: 'about'
};

function buildUrl(view, lang) {
  const slug = VIEW_SLUGS[view];
  const prefix = lang === 'en' ? '' : `/${lang}`;
  if (!slug) return prefix ? `${SITE_URL}${prefix}/` : `${SITE_URL}/`;
  return `${SITE_URL}${prefix}/${slug}`;
}

const ROUTES_META = {
  en: {
    home: {
      title: 'Chemify — Interactive Periodic Table, Chemical Reaction Simulator & 10 Chemistry Calculators',
      description:
        'Explore all 118 periodic table elements with 3D Bohr shells, simulate 19+ real-time chemical reactions with live lab glassware and stoichiometry, and solve molar mass, pH, molarity, Gibbs free energy, and equation balancing free online in English, French, and Arabic.',
      keywords:
        'interactive periodic table, chemical reaction simulator, online chemistry lab, chemical equation balancer, molar mass calculator, stoichiometry calculator, pH calculator, molarity calculator, Gibbs free energy calculator, ideal gas law calculator, free chemistry tools',
      h1: 'Chemify — Modern Chemistry Visualized',
      lead: 'Chemify is a free, multilingual interactive chemistry observatory combining a 118-element IUPAC periodic table, a real-time virtual chemistry lab bench and molecular collision simulator, and 10 precision chemistry calculators with step-by-step crash courses.',
      breadcrumb: 'Home'
    },
    elements: {
      title: 'Interactive Periodic Table of 118 Elements — Bohr Shells, Isotopes & Properties | Chemify',
      description:
        'Explore all 118 IUPAC chemical elements with interactive electron shell models, atomic mass, electronegativity, melting & boiling points, phase filters, and multilingual search in English, French, and Arabic.',
      keywords:
        'periodic table of elements, 118 elements, interactive periodic table, Bohr electron shells, atomic mass, electronegativity, metals nonmetals noble gases',
      h1: 'Interactive Periodic Table of 118 Elements',
      lead: 'Filter all 118 IUPAC elements by chemical family, physical state (Solid, Liquid, Gas), and period. Click any element to inspect 3D Bohr electron shells, atomic weight, electronegativity, density, and phase transitions.',
      breadcrumb: 'Periodic Table'
    },
    lab: {
      title: 'Virtual Chemistry Lab & Chemical Reaction Simulator — Live Glassware & Stoichiometry | Chemify',
      description:
        'Mix reactants on a live virtual chemistry lab bench, auto-balance stoichiometric masses, calculate limiting and excess reagents, verify Lavoisier mass conservation, and visualize atomic bond collisions in real time.',
      keywords:
        'virtual chemistry lab, chemical reaction simulator, stoichiometry simulator, limiting reagent calculator, live chemistry apparatus, molecular collision simulation',
      h1: 'Reaction Simulation Studio — Virtual Chemistry Lab',
      lead: 'Simulate 19+ balanced chemical reactions (Water Synthesis, Methane Combustion, Haber-Bosch, Copper Displacement, Thermite, Calcination, Acid-Carbonate, Precipitations) with live Erlenmeyer glassware, digital hotplate, immersion thermometer, 1-click stoichiometric auto-balance, and kinetic atomic collisions.',
      breadcrumb: 'Reaction Studio'
    },
    tools: {
      title: '10 Free Chemistry Calculators & Crash Courses — Molar Mass, Equation Balancer, pH & More | Chemify',
      description:
        'Instant precision chemistry calculators with interactive crash courses: Molar Mass, Matrix Chemical Equation Balancer, Stoichiometry, pH & pOH, Molarity & Dilution, Percent Composition, Gibbs Free Energy, Ideal Gas Law, Empirical Formula, and Oxidation States.',
      keywords:
        'chemistry calculators, molar mass calculator, chemical equation balancer, stoichiometry solver, pH pOH calculator, molarity dilution calculator, Gibbs free energy, ideal gas law PV=nRT',
      h1: '10 Free Precision Chemistry Calculators & Crash Courses',
      lead: 'Solve chemistry problems instantly with Gaussian matrix equation balancing, hydrate-ready molar mass computation, pH & pOH scales, C1V1 = C2V2 dilution curves, Gibbs spontaneity ΔG = ΔH - TΔS, and Ideal Gas Law PV = nRT.',
      breadcrumb: 'Chemistry Tools'
    },
    about: {
      title: 'About Chemify — Multilingual Botanical Chemistry Platform | Chemify',
      description:
        'Learn how Chemify combines scientific accuracy, matrix linear algebra, real-time thermodynamics, and multilingual accessibility (English, French, Arabic) for students, teachers, and researchers.',
      keywords: 'about Chemify, chemistry education platform, open science chemistry, multilingual chemistry app',
      h1: 'About Chemify — Where Science Meets Visual Clarity',
      lead: 'Chemify transforms abstract chemistry equations into interactive visual intuition for high school, university, and research learners worldwide in English, French, and Arabic.',
      breadcrumb: 'About'
    }
  },
  fr: {
    home: {
      title: 'Chemify — Tableau Périodique Interactif, Simulateur de Réactions & 10 Calculateurs Chimiques',
      description:
        'Explorez les 118 éléments du tableau périodique, simulez plus de 19 réactions chimiques en temps réel avec verrerie de laboratoire et stœchiométrie, et utilisez 10 calculateurs chimiques gratuits (masse molaire, équilibreur d’équations, pH, molarité, Gibbs).',
      keywords:
        'tableau périodique interactif, simulateur de réactions chimiques, laboratoire de chimie virtuel, équilibreur équation chimique, calculateur masse molaire, stœchiométrie, calculateur pH, molarité dilution',
      h1: 'Chemify — La Chimie Moderne Visualisée',
      lead: 'Chemify est une plateforme gratuite et multilingue réunissant le tableau périodique interactif des 118 éléments, un laboratoire virtuel de simulation de réactions (paillasse + collisions moléculaires) et 10 calculateurs chimiques de précision avec cours express.',
      breadcrumb: 'Accueil'
    },
    elements: {
      title: 'Tableau Périodique Interactif des 118 Éléments — Couches Électroniques & Propriétés | Chemify',
      description:
        'Consultez les 118 éléments chimiques IUPAC avec modèles de couches électroniques de Bohr, masse atomique, électronégativité, points de fusion/ébullition et filtres par famille et état physique.',
      keywords: 'tableau périodique des éléments, 118 éléments chimiques, couches électroniques Bohr, masse atomique',
      h1: 'Explorateur du Tableau Périodique Interactif (118 Éléments)',
      lead: 'Filtrez les 118 éléments chimiques par famille, état physique (Solide, Liquide, Gaz) et période, et visualisez leurs couches électroniques de Bohr et propriétés thermodynamiques.',
      breadcrumb: 'Tableau Périodique'
    },
    lab: {
      title: 'Laboratoire Virtuel de Chimie & Simulateur de Réactions — Paillasse & Molécules | Chemify',
      description:
        'Mélangez des réactifs sur une paillasse virtuelle en direct, équilibrez automatiquement les masses stœchiométriques, identifiez le réactif limitant et observez les collisions moléculaires en temps réel.',
      keywords: 'laboratoire de chimie virtuel, simulateur réaction chimique, réactif limitant, conservation de la masse Lavoisier',
      h1: 'Studio de Simulation de Réactions Chimiques',
      lead: 'Simulez plus de 19 réactions chimiques équilibrées avec erlenmeyer en direct, plaque chauffante, thermomètre, équilibrage automatique des masses et champ moléculaire cinétique.',
      breadcrumb: 'Studio de Réactions'
    },
    tools: {
      title: '10 Calculateurs Chimiques Gratuits & Cours Express — Masse Molaire, pH, Équilibreur | Chemify',
      description:
        'Calculateurs chimiques de précision avec cours interactifs : Masse Molaire, Équilibreur d’Équations Matriciel, Stœchiométrie, pH & pOH, Molarité & Dilution, Composition Centésimale, Gibbs, Gaz Parfaits, Formule Empirique et Oxydation.',
      keywords: 'calculateur chimique gratuit, masse molaire, équilibrer équation chimique, calculateur pH pOH, énergie de Gibbs',
      h1: '10 Outils & Calculateurs Chimiques de Précision',
      lead: 'Résolvez instantanément vos calculs de chimie grâce à 10 solveurs gratuits avec formules KaTeX, exemples corrigés et quiz interactifs.',
      breadcrumb: 'Outils Chimiques'
    },
    about: {
      title: 'À Propos de Chemify — Observatoire Chimique Multilingue | Chemify',
      description:
        'Découvrez comment Chemify allie précision scientifique, algèbre linéaire matricielle, thermodynamique en temps réel et accessibilité multilingue.',
      keywords: 'à propos Chemify, éducation chimie, plateforme scientifique interactive',
      h1: 'À Propos de Chemify — La Science Visuelle',
      lead: 'Chemify rend la chimie claire et interactive pour les lycéens, étudiants universitaires, enseignants et chercheurs en français, anglais et arabe.',
      breadcrumb: 'À propos'
    }
  },
  ar: {
    home: {
      title: 'كيميفاي (Chemify) — الجدول الدوري التفاعلي، محاكي التفاعلات الكيميائية و10 حاسبات كيميائية مجانية',
      description:
        'استكشف جميع العناصر الـ 118 في الجدول الدوري مع التوزيع الإلكتروني، وحاكي أكثر من 19 تفاعلاً كيميائياً حياً بأدوات المختبر والستوكيومترية، واستخدم 10 حاسبات كيميائية دقيقة مجاناً بالعربية.',
      keywords:
        'الجدول الدوري التفاعلي, محاكي التفاعلات الكيميائية, مختبر كيمياء افتراضي, موازنة المعادلات الكيميائية, حاسبة الكتلة المولية, حاسبة pH, حاسبة المولارية',
      h1: 'كيميفاي — الكيمياء الحديثة برؤية بصرية تفاعلية',
      lead: 'كيميفاي منصة كيميائية تعليمية مجانية متعددة اللغات تجمع بين الجدول الدوري التفاعلي لـ 118 عنصراً، ومختبر محاكاة التفاعلات الكيميائية الحي، و10 حاسبات كيميائية دقيقة مع شروحات تفاعلية.',
      breadcrumb: 'الرئيسية'
    },
    elements: {
      title: 'الجدول الدوري التفاعلي لـ 118 عنصراً — التوزيع الإلكتروني والخصائص الذرية | كيميفاي',
      description:
        'تصفح جميع العناصر الكيميائية الـ 118 مع نموذج بور للأغلفة الإلكترونية، والكتلة الذرية، والسالبية الكهربائية، ودرجات الانصهار والغليان، مع بحث وفلاتر سريعة بالعربية.',
      keywords: 'الجدول الدوري للعناصر, 118 عنصر كيميائي, التوزيع الإلكتروني, الكتلة الذرية, السالبية الكهربائية',
      h1: 'مستكشف الجدول الدوري التفاعلي (118 عنصراً)',
      lead: 'صنّف العناصر الـ 118 حسب الفئة والحالة الفيزيائية والدورة، واستعرض مدارات بور الإلكترونية والثوابت الفيزيائية والكيميائية لكل عنصر.',
      breadcrumb: 'الجدول الدوري'
    },
    lab: {
      title: 'مختبر الكيمياء الافتراضي ومحاكي التفاعلات الحية — أدوات الزجاجيات والجزيئات | كيميفاي',
      description:
        'امزج المتفاعلات على طاولة المختبر الكيميائي الحية، ووازن الكتل ستوكيومترياً بنقرة واحدة، واحسب المتفاعل المحدِّد والفائض وحفظ الكتلة، وشاهد تصادم الجزيئات في الوقت الفعلي.',
      keywords: 'مختبر كيمياء افتراضي, محاكي التفاعلات الكيميائية, المتفاعل المحدد, قانون حفظ الكتلة لافوازييه',
      h1: 'استوديو محاكاة التفاعلات الكيميائية — المختبر الافتراضي',
      lead: 'حاكي أكثر من 19 تفاعلاً كيميائياً موزوناً باستخدام دورق مخروطي تفاعلي، مسخن مغناطيسي رقمي، مقياس حرارة، شريط تحكم بمسار التفاعل، وحقل تصادم الجزيئات.',
      breadcrumb: 'مختبر التفاعلات'
    },
    tools: {
      title: '10 حاسبات كيميائية دقيقة وشروحات تفاعلية — الكتلة المولية، موازنة المعادلات، pH | كيميفاي',
      description:
        'حل مسائل الكيمياء فوراً باستخدام 10 حاسبات دقيقة وشروحات مبسطة: الكتلة المولية، موازنة المعادلات بالمصفوفات، الستوكيومترية، pH و pOH، المولارية والتخفيف، طاقة جيبس، والغاز المثالي.',
      keywords: 'حاسبات الكيمياء, حاسبة الكتلة المولية, موازنة المعادلات الكيميائية أونلاين, حاسبة pH, قانون الغاز المثالي',
      h1: '10 حاسبات كيميائية دقيقة مع شروحات تفاعلية',
      lead: 'احصل على حلول كيميائية فورية ودقيقة مع أمثلة محلولة خطوة بخطوة ومعادلات KaTeX باللغة العربية.',
      breadcrumb: 'الأدوات الكيميائية'
    },
    about: {
      title: 'عن كيميفاي (Chemify) — منصة الكيمياء البصرية متعددة اللغات',
      description:
        'تعرف على رؤية كيميفاي في تبسيط الكيمياء عبر المحاكاة التفاعلية وموازنة المعادلات بالمصفوفات والحاسبات الدقيقة للطلاب والأساتذة والباحثين.',
      keywords: 'عن كيميفاي, تعليم الكيمياء, منصة كيمياء عربية',
      h1: 'عن كيميفاي — حيث تلتقي الدقة العلمية بالوضوح البصري',
      lead: 'يحوّل كيميفاي المعادلات الكيميائية المجردة إلى تجربة بصرية تفاعلية واضحة لطلبة الثانوية والجامعة والباحثين.',
      breadcrumb: 'عن المنصة'
    }
  }
};

const FAQS = {
  en: [
    ['What is Chemify and what can you do on it?', 'Chemify (chemify.solaymanbuilds.com) is a free, browser-based interactive chemistry platform available in English, French, and Arabic with a 118-element periodic table, a real-time chemical reaction simulator, and 10 precision chemistry calculators.'],
    ['How does Chemify balance chemical equations automatically?', 'Chemify uses a Gaussian elimination linear algebra matrix solver (A · x = 0) to compute the exact minimum integer stoichiometric coefficients and verify complete atom conservation.'],
    ['How do I simulate a chemical reaction and find the limiting reagent in the virtual lab?', 'Open the Reaction Studio, pick from 19+ built-in pathways or enter custom formulas like CaCO3 + HCl. Chemify computes molar equivalents (n / coeff) to identify limiting and excess reagents, theoretical yield, and Lavoisier mass conservation.'],
    ['Which free chemistry calculators are included in Chemify?', 'Molar Mass, Stoichiometry, Chemical Equation Balancer, pH & pOH, Molarity & Dilution (C1V1 = C2V2), Percent Composition, Gibbs Free Energy (ΔG = ΔH - TΔS), Ideal Gas Law (PV = nRT), Empirical Formula, and Oxidation State Analyzer.']
  ],
  fr: [
    ['Qu’est-ce que Chemify et quelles sont ses fonctionnalités principales ?', 'Chemify (chemify.solaymanbuilds.com) est une plateforme web gratuite de chimie interactive disponible en français, anglais et arabe réunissant le tableau périodique des 118 éléments, un laboratoire virtuel de réactions chimiques et 10 calculateurs de précision.'],
    ['Comment Chemify équilibre-t-il automatiquement les équations chimiques ?', 'Chemify utilise un solveur matriciel par élimination de Gauss (A · x = 0) pour calculer les plus petits coefficients stœchiométriques entiers tout en vérifiant la conservation des atomes.'],
    ['Comment simuler une réaction et trouver le réactif limitant ?', 'Dans le Studio de Réactions, choisissez parmi plus de 19 réactions ou saisissez vos propres réactifs. Chemify identifie le réactif limitant, l’excès restant et le rendement théorique.'],
    ['Quels sont les 10 calculateurs chimiques gratuits sur Chemify ?', 'Masse Molaire, Stœchiométrie, Équilibreur d’Équations, pH & pOH, Molarité & Dilution, Composition Centésimale, Énergie Libre de Gibbs, Gaz Parfaits (PV = nRT), Formule Empirique et Degrés d’Oxydation.']
  ],
  ar: [
    ['ما هي منصة كيميفاي (Chemify) وماذا تقدم لطلبة ومعلمي الكيمياء؟', 'كيميفاي منصة كيميائية تفاعلية مجانية بالعربية والفرنسية والإنجليزية تضم الجدول الدوري لـ 118 عنصراً ومختبراً افتراضياً لمحاكاة التفاعلات و10 حاسبات كيميائية دقيقة.'],
    ['كيف تقوم منصة كيميفاي بموازنة المعادلات الكيميائية تلقائياً؟', 'تعتمد المنصة على خوارزمية الجبر الخطي والحذف الغاوسي للمصفوفات لحساب أصغر معاملات ستوكيومترية صحيحة مع ضمان حفظ الذرات.'],
    ['كيف أحاكي تفاعلاً كيميائياً وأحسب المتفاعل المحدِّد؟', 'افتح استوديو التفاعلات واختر أحد التفاعلات أو أدخل متفاعلاتك الخاصة، ليقوم المختبر تلقائياً بحساب المتفاعل المحدِّد والفائض والإنتاجية النظرية وحفظ الكتلة.'],
    ['ما هي الحاسبات الكيميائية العشر المجانية المتوفرة؟', 'الكتلة المولية، الستوكيومترية، موازنة المعادلات، pH و pOH، المولارية والتخفيف، النسبة المئوية، طاقة جيبس الحرة، قانون الغاز المثالي، الصيغة الأولية، وأعداد التأكسد.']
  ]
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildJsonLd(view, lang, meta) {
  const canonical = buildUrl(view, lang);
  const homeUrl = buildUrl('home', lang);
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/favicon.png` },
      founder: { '@type': 'Person', name: SITE_AUTHOR },
      sameAs: ['https://github.com/solacode-SC/Chemify']
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: ['en', 'fr', 'ar'],
      publisher: { '@id': `${SITE_URL}/#organization` }
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/#webapp`,
      name: 'Chemify — Interactive Chemistry Lab, Periodic Table & Calculators',
      url: canonical,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any (Web Browser)',
      inLanguage: lang,
      isAccessibleForFree: true,
      dateModified: LAST_MODIFIED,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      screenshot: OG_IMAGE,
      publisher: { '@id': `${SITE_URL}/#organization` }
    },
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: meta.title,
      description: meta.description,
      inLanguage: lang,
      datePublished: '2025-01-15',
      dateModified: LAST_MODIFIED,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#webapp` }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ROUTES_META[lang].home.breadcrumb, item: homeUrl },
        ...(view !== 'home'
          ? [{ '@type': 'ListItem', position: 2, name: meta.breadcrumb, item: canonical }]
          : [])
      ]
    }
  ];

  if (view === 'home' || view === 'about') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      inLanguage: lang,
      mainEntity: FAQS[lang].map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a }
      }))
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function buildCrawlableFallbackBody(view, lang, meta) {
  const faqHtml = FAQS[lang]
    .map(([q, a]) => `<dt><strong>${escapeHtml(q)}</strong></dt><dd>${escapeHtml(a)}</dd>`)
    .join('');

  return `
    <div class="seo-prerender" style="max-width:960px;margin:0 auto;padding:2rem;font-family:system-ui,sans-serif;color:#4E5B47;">
      <header>
        <nav aria-label="Main Navigation">
          <a href="${buildUrl('home', lang)}">${escapeHtml(ROUTES_META[lang].home.breadcrumb)}</a> |
          <a href="${buildUrl('elements', lang)}">${escapeHtml(ROUTES_META[lang].elements.breadcrumb)}</a> |
          <a href="${buildUrl('lab', lang)}">${escapeHtml(ROUTES_META[lang].lab.breadcrumb)}</a> |
          <a href="${buildUrl('tools', lang)}">${escapeHtml(ROUTES_META[lang].tools.breadcrumb)}</a> |
          <a href="${buildUrl('about', lang)}">${escapeHtml(ROUTES_META[lang].about.breadcrumb)}</a> |
          <a href="${SITE_URL}/">EN</a> |
          <a href="${SITE_URL}/fr/">FR</a> |
          <a href="${SITE_URL}/ar/">AR</a>
        </nav>
      </header>
      <main>
        <h1>${escapeHtml(meta.h1)}</h1>
        <p>${escapeHtml(meta.lead)}</p>
        <section>
          <h2>Core Capabilities</h2>
          <ul>
            <li><strong>Interactive 118-Element Periodic Table:</strong> Bohr electron shells, atomic mass, electronegativity, melting &amp; boiling points, phase and category filters.</li>
            <li><strong>Virtual Chemistry Lab &amp; Reaction Simulator:</strong> 19+ balanced reactions (2H₂ + O₂ → 2H₂O, CH₄ + 2O₂ → CO₂ + 2H₂O, N₂ + 3H₂ → 2NH₃, Fe + CuSO₄ → FeSO₄ + Cu, 2Al + Fe₂O₃ → Al₂O₃ + 2Fe, CaCO₃ → CaO + CO₂), limiting reagent calculation, 1-click mass auto-balance, and molecular collisions.</li>
            <li><strong>10 Precision Chemistry Calculators:</strong> Molar Mass, Chemical Equation Balancer (Gaussian matrix), Stoichiometry, pH &amp; pOH, Molarity &amp; Dilution (C1V1 = C2V2), Percent Composition, Gibbs Free Energy (ΔG = ΔH - TΔS), Ideal Gas Law (PV = nRT), Empirical Formula, and Oxidation States.</li>
          </ul>
        </section>
        <section>
          <h2>FAQ</h2>
          <dl>${faqHtml}</dl>
        </section>
      </main>
    </div>
  `.trim();
}

function generate() {
  if (!fs.existsSync(BASE_HTML_PATH)) {
    console.error('[SEO Generator] dist/index.html not found. Run vite build first.');
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf-8');
  let generatedCount = 0;

  for (const lang of LANGS) {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    const ogLocale = lang === 'ar' ? 'ar_AR' : lang === 'fr' ? 'fr_FR' : 'en_US';

    for (const view of VIEWS) {
      const meta = ROUTES_META[lang][view];
      const canonical = buildUrl(view, lang);
      const enUrl = buildUrl(view, 'en');
      const frUrl = buildUrl(view, 'fr');
      const arUrl = buildUrl(view, 'ar');

      const seoHeadTags = `
    <title>${escapeHtml(meta.title)}</title>
    <meta name="description" content="${escapeHtml(meta.description)}" />
    <meta name="keywords" content="${escapeHtml(meta.keywords)}" />
    <meta name="author" content="${SITE_AUTHOR}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="theme-color" content="#4E5B47" />
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" hreflang="en" href="${enUrl}" />
    <link rel="alternate" hreflang="fr" href="${frUrl}" />
    <link rel="alternate" hreflang="ar" href="${arUrl}" />
    <link rel="alternate" hreflang="x-default" href="${enUrl}" />
    <meta property="og:type" content="${view === 'about' ? 'article' : 'website'}" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta property="og:title" content="${escapeHtml(meta.title)}" />
    <meta property="og:description" content="${escapeHtml(meta.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:alt" content="${escapeHtml(meta.h1)}" />
    <meta property="og:locale" content="${ogLocale}" />
    <meta property="og:locale:alternate" content="en_US" />
    <meta property="og:locale:alternate" content="fr_FR" />
    <meta property="og:locale:alternate" content="ar_AR" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />
    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <script id="chemify-jsonld" type="application/ld+json">${buildJsonLd(view, lang, meta)}</script>
      `.trim();

      let html = baseHtml;

      // Update <html lang dir>
      html = html.replace(/<html[^>]*>/i, `<html lang="${lang}" dir="${dir}">`);

      // Strip existing title / description / canonical / og / twitter / jsonld blocks before injecting route-specific ones
      html = html.replace(/<title>[\s\S]*?<\/title>/i, '');
      html = html.replace(/<meta\s+name="(?:description|keywords|author|robots|theme-color|twitter:[^"]+)"[^>]*\/?>/gi, '');
      html = html.replace(/<meta\s+property="og:[^"]+"[^>]*\/?>/gi, '');
      html = html.replace(/<link\s+rel="(?:canonical|alternate)"[^>]*\/?>/gi, '');
      html = html.replace(/<script\s+id="chemify-jsonld"[\s\S]*?<\/script>/gi, '');

      // Inject fresh route-specific SEO & AEO head tags
      html = html.replace(/<head>/i, `<head>\n    ${seoHeadTags}`);

      // Inject semantic zero-JS crawlable content inside <div id="root">...</div> (React replaces it on mount)
      const fallbackBody = buildCrawlableFallbackBody(view, lang, meta);
      html = html.replace(/<div id="root">[\s\S]*?<\/div>/i, `<div id="root">${fallbackBody}</div>`);

      // Determine output path
      const segments = [];
      if (lang !== 'en') segments.push(lang);
      if (VIEW_SLUGS[view]) segments.push(VIEW_SLUGS[view]);

      const outDir = segments.length > 0 ? path.join(DIST_DIR, ...segments) : DIST_DIR;
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
      generatedCount++;
    }
  }

  console.log(`✓ [SEO/AEO Pre-Renderer] Generated ${generatedCount} static multilingual HTML pages in dist/ (EN, FR, AR).`);
}

generate();
