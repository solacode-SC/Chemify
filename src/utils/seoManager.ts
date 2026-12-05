import { AppView } from '../components/common/Navbar';
import { Language } from '../i18n/types';

export const SITE_URL = 'https://chemify.solaymanbuilds.com';
export const SITE_NAME = 'Chemify';
export const SITE_AUTHOR = 'Solayman Builds';
export const OG_IMAGE = `${SITE_URL}/assets/images/ghibli-botanical-lab.jpg`;
export const LAST_MODIFIED = '2026-12-05';

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface PageSeoMeta {
  title: string;
  description: string;
  keywords: string;
  h1: string;
  summary: string;
  ogType: 'website' | 'article';
  breadcrumbName: string;
}

export const VIEW_PATHS: Record<AppView, string> = {
  home: '',
  elements: 'elements',
  lab: 'lab',
  tools: 'tools',
  about: 'about'
};

/**
 * Builds canonical URL for any view & language.
 * English uses root paths (/ , /elements , /lab , /tools , /about)
 * French uses /fr/... and Arabic uses /ar/...
 */
export function buildLocalizedUrl(view: AppView, lang: Language): string {
  const slug = VIEW_PATHS[view];
  const langPrefix = lang === 'en' ? '' : `/${lang}`;
  if (!slug) {
    return langPrefix ? `${SITE_URL}${langPrefix}/` : `${SITE_URL}/`;
  }
  return `${SITE_URL}${langPrefix}/${slug}`;
}

export function buildLocalizedPath(view: AppView, lang: Language): string {
  const slug = VIEW_PATHS[view];
  const langPrefix = lang === 'en' ? '' : `/${lang}`;
  if (!slug) {
    return langPrefix ? `${langPrefix}/` : '/';
  }
  return `${langPrefix}/${slug}`;
}

export const SEO_METADATA: Record<Language, Record<AppView, PageSeoMeta>> = {
  en: {
    home: {
      title: 'Chemify — Interactive Periodic Table, Chemical Reaction Simulator & 10 Chemistry Calculators',
      description:
        'Explore all 118 periodic table elements with 3D Bohr shells, simulate 19+ real-time chemical reactions with live lab glassware and stoichiometry, and solve molar mass, pH, molarity, Gibbs free energy, and equation balancing free online in English, French, and Arabic.',
      keywords:
        'interactive periodic table, chemical reaction simulator, online chemistry lab, chemical equation balancer, molar mass calculator, stoichiometry calculator, pH calculator, molarity calculator, Gibbs free energy calculator, ideal gas law calculator, free chemistry tools',
      h1: 'Chemify — Modern Chemistry Visualized',
      summary:
        'Chemify is a free, multilingual interactive chemistry observatory combining a 118-element periodic table, a real-time chemical reaction simulation studio (macroscopic glassware + atomic collisions), and 10 precision chemistry calculators with step-by-step crash courses.',
      ogType: 'website',
      breadcrumbName: 'Home'
    },
    elements: {
      title: 'Interactive Periodic Table of 118 Elements — Bohr Shells, Isotopes & Properties | Chemify',
      description:
        'Explore all 118 IUPAC chemical elements with interactive electron shell models, atomic mass, electronegativity, melting & boiling points, phase filters, and multilingual search in English, French, and Arabic.',
      keywords:
        'periodic table of elements, 118 elements, interactive periodic table, Bohr electron shells, atomic mass, electronegativity, periodic table filter, metals nonmetals noble gases',
      h1: 'Interactive Periodic Table Explorer',
      summary:
        'Filter all 118 elements by category, physical state (Solid, Liquid, Gas), and period, or click any element to inspect electron shell configurations, thermodynamic constants, and chemical properties.',
      ogType: 'website',
      breadcrumbName: 'Periodic Table'
    },
    lab: {
      title: 'Virtual Chemistry Lab & Chemical Reaction Simulator — Live Glassware & Stoichiometry | Chemify',
      description:
        'Mix reactants on a live virtual chemistry lab bench, auto-balance stoichiometric masses, calculate limiting and excess reagents, verify Lavoisier mass conservation, and visualize atomic bond collisions in real time.',
      keywords:
        'virtual chemistry lab, chemical reaction simulator, stoichiometry simulator, limiting reagent calculator, live chemistry apparatus, molecular collision simulation, exothermic endothermic simulator',
      h1: 'Reaction Simulation Studio — Virtual Chemistry Lab',
      summary:
        'Simulate 19+ preset and custom chemical reactions with a live Erlenmeyer flask, digital hotplate, immersion thermometer, interactive progress scrubber, and kinetic molecular collision field.',
      ogType: 'website',
      breadcrumbName: 'Reaction Studio'
    },
    tools: {
      title: '10 Free Chemistry Calculators & Crash Courses — Molar Mass, Equation Balancer, pH & More | Chemify',
      description:
        'Instant precision chemistry calculators with interactive crash courses: Molar Mass, Matrix Chemical Equation Balancer, Stoichiometry, pH & pOH, Molarity & Dilution, Percent Composition, Gibbs Free Energy, Ideal Gas Law, Empirical Formula, and Oxidation States.',
      keywords:
        'chemistry calculators, molar mass calculator, chemical equation balancer, stoichiometry solver, pH pOH calculator, molarity dilution calculator, Gibbs free energy, ideal gas law PV=nRT, empirical formula finder, oxidation state calculator',
      h1: '10 Precision Chemistry Tools & Crash Courses',
      summary:
        'Solve complex chemistry problems instantly with step-by-step worked examples, Gaussian matrix equation balancing, KaTeX formulas, and interactive quizzes.',
      ogType: 'website',
      breadcrumbName: 'Chemistry Tools'
    },
    about: {
      title: 'About Chemify — Multilingual Botanical Chemistry Platform | Chemify',
      description:
        'Learn how Chemify combines scientific accuracy, matrix linear algebra, real-time thermodynamics, and multilingual accessibility (English, French, Arabic) for students, teachers, and researchers worldwide.',
      keywords:
        'about Chemify, chemistry education platform, open science chemistry, multilingual chemistry app, STEM visualization',
      h1: 'About Chemify — Where Science Meets Visual Clarity',
      summary:
        'Chemify transforms abstract chemistry equations into clear visual intuition for high school, university, and research learners in English, French, and Arabic.',
      ogType: 'article',
      breadcrumbName: 'About'
    }
  },
  fr: {
    home: {
      title: 'Chemify — Tableau Périodique Interactif, Simulateur de Réactions & 10 Calculateurs Chimiques',
      description:
        'Explorez les 118 éléments du tableau périodique, simulez plus de 19 réactions chimiques en temps réel avec verrerie de laboratoire et stœchiométrie, et utilisez 10 calculateurs chimiques gratuits (masse molaire, équilibreur d’équations, pH, molarité, enthalpie libre).',
      keywords:
        'tableau périodique interactif, simulateur de réactions chimiques, laboratoire de chimie virtuel, équilibreur équation chimique, calculateur masse molaire, stœchiométrie, calculateur pH, molarité dilution, énergie libre de Gibbs, loi des gaz parfaits',
      h1: 'Chemify — La Chimie Moderne Visualisée',
      summary:
        'Chemify est une plateforme scientifique gratuite et multilingue réunissant le tableau périodique des 118 éléments, un laboratoire virtuel de simulation de réactions et 10 calculateurs chimiques de précision avec cours express.',
      ogType: 'website',
      breadcrumbName: 'Accueil'
    },
    elements: {
      title: 'Tableau Périodique Interactif des 118 Éléments — Couches Électroniques & Propriétés | Chemify',
      description:
        'Consultez les 118 éléments chimiques IUPAC avec modèles de couches électroniques de Bohr, masse atomique, électronégativité, points de fusion/ébullition et filtres par famille et état physique.',
      keywords:
        'tableau périodique des éléments, 118 éléments chimiques, couches électroniques Bohr, masse atomique, électronégativité, métaux gaz nobles halogènes',
      h1: 'Explorateur du Tableau Périodique Interactif',
      summary:
        'Filtrez les 118 éléments par catégorie, état (Solide, Liquide, Gaz) et période, et inspectez leurs propriétés thermodynamiques et configurations électroniques.',
      ogType: 'website',
      breadcrumbName: 'Tableau Périodique'
    },
    lab: {
      title: 'Laboratoire Virtuel de Chimie & Simulateur de Réactions — Paillasse & Molécules | Chemify',
      description:
        'Mélangez des réactifs sur une paillasse virtuelle en direct, équilibrez automatiquement les masses stœchiométriques, identifiez le réactif limitant et observez les collisions moléculaires en temps réel.',
      keywords:
        'laboratoire de chimie virtuel, simulateur réaction chimique, réactif limitant, conservation de la masse Lavoisier, simulation moléculaire, réaction exothermique endothermique',
      h1: 'Studio de Simulation de Réactions Chimiques',
      summary:
        'Simulez plus de 19 réactions chimiques avec verrerie interactive, plaque chauffante numérique, thermomètre, curseur de progression et champ cinétique moléculaire.',
      ogType: 'website',
      breadcrumbName: 'Studio de Réactions'
    },
    tools: {
      title: '10 Calculateurs Chimiques Gratuits & Cours Express — Masse Molaire, pH, Équilibreur | Chemify',
      description:
        'Calculateurs chimiques de précision avec cours interactifs : Masse Molaire, Équilibreur d’Équations Matriciel, Stœchiométrie, pH & pOH, Molarité & Dilution, Composition Centésimale, Gibbs, Gaz Parfaits, Formule Empirique et Oxydation.',
      keywords:
        'calculateur chimique gratuit, masse molaire, équilibrer équation chimique, calculateur stœchiométrie, calculateur pH pOH, molarité dilution, énergie de Gibbs, gaz parfaits PV=nRT',
      h1: '10 Outils & Calculateurs Chimiques de Précision',
      summary:
        'Résolvez instantanément vos exercices de chimie grâce à 10 solveurs scientifiques accompagnés d’exemples corrigés pas à pas et de formules KaTeX.',
      ogType: 'website',
      breadcrumbName: 'Outils Chimiques'
    },
    about: {
      title: 'À Propos de Chemify — Observatoire Chimique Multilingue | Chemify',
      description:
        'Découvrez comment Chemify allie précision scientifique, algèbre linéaire matricielle, thermodynamique en temps réel et design botanique en français, anglais et arabe.',
      keywords: 'à propos Chemify, éducation chimie, plateforme scientifique interactive, chimie visuelle',
      h1: 'À Propos de Chemify — La Science Visuelle',
      summary:
        'Chemify rend la chimie intuitive et rigoureuse pour les lycéens, étudiants universitaires, enseignants et chercheurs.',
      ogType: 'article',
      breadcrumbName: 'À propos'
    }
  },
  ar: {
    home: {
      title: 'كيميفاي (Chemify) — الجدول الدوري التفاعلي، محاكي التفاعلات الكيميائية و10 حاسبات كيميائية مجانية',
      description:
        'استكشف جميع العناصر الـ 118 في الجدول الدوري مع التوزيع الإلكتروني ثلاثي الأبعاد، وحاكي أكثر من 19 تفاعلاً كيميائياً حياً بأدوات المختبر والستوكيومترية، واستخدم 10 حاسبات كيميائية دقيقة (الكتلة المولية، موازنة المعادلات، pH، المولارية، طاقة جيبس) مجاناً بالعربية.',
      keywords:
        'الجدول الدوري التفاعلي, محاكي التفاعلات الكيميائية, مختبر كيمياء افتراضي, موازنة المعادلات الكيميائية, حاسبة الكتلة المولية, حاسبة الستوكيومترية, حاسبة pH, حاسبة المولارية والتخفيف, طاقة جيبس الحرة, قانون الغاز المثالي, أدوات الكيمياء مجانا',
      h1: 'كيميفاي — الكيمياء الحديثة برؤية بصرية تفاعلية',
      summary:
        'كيميفاي منصة كيميائية تعليمية مجانية متعددة اللغات تجمع بين الجدول الدوري التفاعلي لـ 118 عنصراً، ومختبر محاكاة التفاعلات الكيميائية الحي، و10 حاسبات كيميائية دقيقة مع شروحات تفاعلية مبسطة.',
      ogType: 'website',
      breadcrumbName: 'الرئيسية'
    },
    elements: {
      title: 'الجدول الدوري التفاعلي لـ 118 عنصراً — التوزيع الإلكتروني والخصائص الذرية | كيميفاي',
      description:
        'تصفح جميع العناصر الكيميائية الـ 118 مع نموذج بور للأغلفة الإلكترونية، والكتلة الذرية، والسالبية الكهربائية، ودرجات الانصهار والغليان، مع بحث وفلاتر سريعة بالعربية والفرنسية والإنجليزية.',
      keywords:
        'الجدول الدوري للعناصر, 118 عنصر كيميائي, التوزيع الإلكتروني, الكتلة الذرية, السالبية الكهربائية, الفلزات واللافلزات والغازات النبيلة',
      h1: 'مستكشف الجدول الدوري التفاعلي',
      summary:
        'صنّف العناصر حسب الفئة والحالة الفيزيائية (صلب، سائل، غاز) والدورة، وانقر على أي عنصر لعرض مدارات الإلكترونات والثوابت الفيزيائية.',
      ogType: 'website',
      breadcrumbName: 'الجدول الدوري'
    },
    lab: {
      title: 'مختبر الكيمياء الافتراضي ومحاكي التفاعلات الحية — أدوات الزجاجيات والجزيئات | كيميفاي',
      description:
        'امزج المتفاعلات على طاولة المختبر الكيميائي الحية، ووازن الكتل ستوكيومترياً بنقرة واحدة، واحسب المتفاعل المحدِّد والفائض وحفظ الكتلة، وشاهد تصادم الجزيئات وتكسر الروابط في الوقت الفعلي.',
      keywords:
        'مختبر كيمياء افتراضي, محاكي التفاعلات الكيميائية, المتفاعل المحدد, قانون حفظ الكتلة لافوازييه, محاكاة الجزيئات والروابط, تفاعل طارد وماص للحرارة',
      h1: 'استوديو محاكاة التفاعلات الكيميائية',
      summary:
        'حاكي أكثر من 19 تفاعلاً كيميائياً باستخدام دورق مخروطي تفاعلي، مسخن مغناطيسي رقمي، مقياس حرارة، شريط تحكم بمسار التفاعل، وحقل تصادم الجزيئات.',
      ogType: 'website',
      breadcrumbName: 'مختبر التفاعلات'
    },
    tools: {
      title: '10 حاسبات كيميائية دقيقة وشروحات تفاعلية — الكتلة المولية، موازنة المعادلات، pH | كيميفاي',
      description:
        'حل مسائل الكيمياء فوراً باستخدام 10 حاسبات دقيقة وشروحات مبسطة: الكتلة المولية، موازنة المعادلات بالمصفوفات، الستوكيومترية، حاسبة pH و pOH، المولارية والتخفيف، النسبة المئوية، طاقة جيبس، قانون الغاز المثالي، الصيغة الأولية ودرجات التأكسد.',
      keywords:
        'حاسبات الكيمياء, حاسبة الكتلة المولية, موازنة المعادلات الكيميائية أونلاين, حاسبة الستوكيومترية, حاسبة الرقم الهيدروجيني pH, حاسبة المولارية, قانون الغاز المثالي, أعداد التأكسد',
      h1: '10 أدوات وحاسبات كيميائية دقيقة مع شروحات تفاعلية',
      summary:
        'احصل على حلول كيميائية دقيقة وفورية مع أمثلة محلولة خطوة بخطوة ومعادلات KaTeX واختبارات قصيرة لتثبيت الفهم.',
      ogType: 'website',
      breadcrumbName: 'الأدوات الكيميائية'
    },
    about: {
      title: 'عن كيميفاي (Chemify) — منصة الكيمياء البصرية متعددة اللغات',
      description:
        'تعرف على رؤية كيميفاي في تبسيط الكيمياء عبر المحاكاة التفاعلية وموازنة المعادلات بالمصفوفات والحاسبات الدقيقة للطلاب والأساتذة والباحثين بالعربية والفرنسية والإنجليزية.',
      keywords: 'عن كيميفاي, تعليم الكيمياء, منصة كيمياء عربية, محاكاة العلوم',
      h1: 'عن كيميفاي — حيث تلتقي الدقة العلمية بالوضوح البصري',
      summary:
        'يحوّل كيميفاي المعادلات الكيميائية المجردة إلى تجربة بصرية تفاعلية سهلة الفهم لطلبة الثانوية والجامعة والباحثين.',
      ogType: 'article',
      breadcrumbName: 'عن المنصة'
    }
  }
};

export const AEO_FAQS: Record<Language, FaqEntry[]> = {
  en: [
    {
      question: 'What is Chemify and what can you do on it?',
      answer:
        'Chemify (chemify.solaymanbuilds.com) is a free, browser-based interactive chemistry platform available in English, French, and Arabic. It provides a 118-element periodic table with 3D electron shells, a real-time chemical reaction simulator with both macroscopic lab glassware and microscopic molecular collisions, and 10 precision chemistry calculators with step-by-step crash courses.'
    },
    {
      question: 'How does Chemify balance chemical equations automatically?',
      answer:
        'Chemify uses a Gaussian elimination linear algebra matrix solver (A · x = 0) to compute the exact minimum integer stoichiometric coefficients for any chemical equation, verifying complete atom conservation across reactants and products.'
    },
    {
      question: 'How do I simulate a chemical reaction and find the limiting reagent in the virtual lab?',
      answer:
        'Open the Reaction Studio, choose from 19+ built-in pathways (such as Water Synthesis, Methane Combustion, Haber-Bosch, Copper Displacement, or Thermite) or enter custom formulas like CaCO3 + HCl. Chemify automatically calculates molar equivalents (n / coeff) to identify the limiting reagent, excess remaining grams, theoretical yield, and Lavoisier mass conservation, and lets you auto-balance reactant masses with one click.'
    },
    {
      question: 'Which free chemistry calculators are included in Chemify?',
      answer:
        'Chemify includes 10 specialized calculators: (1) Molar Mass Calculator with hydrate support, (2) Stoichiometry & Theoretical Yield Solver, (3) Chemical Equation Balancer, (4) pH & pOH Ion Concentration Calculator, (5) Molarity & Serial Dilution Calculator (C1V1 = C2V2), (6) Percent Composition Analyzer, (7) Gibbs Free Energy & Spontaneity (ΔG = ΔH - TΔS), (8) Ideal Gas Law Solver (PV = nRT), (9) Empirical Formula Finder, and (10) Oxidation State Analyzer.'
    },
    {
      question: 'Is Chemify free and does it work on mobile, tablet, and Arabic RTL devices?',
      answer:
        'Yes. Chemify is 100% free with no account required, works smoothly on desktop, tablet, and mobile browsers, and natively supports English, French, and Arabic (RTL) while keeping chemical formulas and KaTeX equations properly formatted left-to-right.'
    }
  ],
  fr: [
    {
      question: 'Qu’est-ce que Chemify et quelles sont ses fonctionnalités principales ?',
      answer:
        'Chemify (chemify.solaymanbuilds.com) est une plateforme web gratuite de chimie interactive disponible en français, anglais et arabe. Elle réunit un tableau périodique des 118 éléments avec couches électroniques de Bohr, un laboratoire virtuel simulant plus de 19 réactions chimiques en direct (verrerie + collisions moléculaires), et 10 calculateurs chimiques de précision accompagnés de cours express.'
    },
    {
      question: 'Comment Chemify équilibre-t-il automatiquement les équations chimiques ?',
      answer:
        'Chemify utilise un solveur d’algèbre linéaire par élimination de Gauss (A · x = 0) afin de déterminer les plus petits coefficients stœchiométriques entiers possibles tout en garantissant la conservation exacte des atomes entre réactifs et produits.'
    },
    {
      question: 'Comment simuler une réaction et trouver le réactif limitant dans le laboratoire virtuel ?',
      answer:
        'Dans le Studio de Réactions, sélectionnez une réaction modèle (synthèse de l’eau, combustion du méthane, procédé Haber-Bosch, déplacement du cuivre, thermite) ou saisissez vos propres réactifs comme CaCO3 + HCl. Chemify calcule automatiquement le réactif limitant (n / coefficient), l’excès restant en grammes, le rendement théorique et vérifie la loi de conservation de la masse de Lavoisier.'
    },
    {
      question: 'Quels sont les 10 calculateurs chimiques gratuits disponibles sur Chemify ?',
      answer:
        'Chemify propose 10 calculateurs : Masse Molaire (avec hydrates), Stœchiométrie et Rendement, Équilibreur d’Équations Chimiques, Calculateur de pH et pOH, Molarité et Dilution (C1V1 = C2V2), Composition Centésimale, Énergie Libre de Gibbs (ΔG = ΔH - TΔS), Loi des Gaz Parfaits (PV = nRT), Formule Empirique et Degrés d’Oxydation.'
    },
    {
      question: 'Chemify est-il gratuit et compatible sur mobile et tablette ?',
      answer:
        'Oui, Chemify est entièrement gratuit, sans inscription, optimisé pour ordinateurs, tablettes et smartphones, et disponible en français, anglais et arabe.'
    }
  ],
  ar: [
    {
      question: 'ما هي منصة كيميفاي (Chemify) وماذا تقدم لطلبة ومعلمي الكيمياء؟',
      answer:
        'كيميفاي (chemify.solaymanbuilds.com) منصة كيميائية تفاعلية مجانية تعمل مباشرة على المتصفح باللغات العربية والفرنسية والإنجليزية. تضم جدولاً دورياً تفاعلياً لجميع العناصر الـ 118 مع أغلفة بور الإلكترونية، ومختبراً افتراضياً لمحاكاة أكثر من 19 تفاعلاً كيميائياً حياً بالزجاجيات وتصادم الجزيئات، و10 حاسبات كيميائية دقيقة مع شروحات تفاعلية.'
    },
    {
      question: 'كيف تقوم منصة كيميفاي بموازنة المعادلات الكيميائية تلقائياً؟',
      answer:
        'تعتمد كيميفاي على خوارزمية الجبر الخطي والحذف الغاوسي للمصفوفات (A · x = 0) لحساب أصغر معاملات ستوكيومترية صحيحة بدقة رياضية تامة، مع التحقق الفوري من توازن وحفظ جميع الذرات بين المتفاعلات والنواتج.'
    },
    {
      question: 'كيف أحاكي تفاعلاً كيميائياً وأحسب المتفاعل المحدِّد والفائض في المختبر الافتراضي؟',
      answer:
        'افتح استوديو التفاعلات واختر أحد التفاعلات القياسية أو أدخل متفاعلاتك الخاصة مثل CaCO3 + HCl. يقوم المختبر تلقائياً بحساب المكافئات المولية (n / المعامل) لتحديد المتفاعل المحدِّد والكتلة الفائضة المتبقية والإنتاجية النظرية وقانون حفظ الكتلة، مع زر لموازنة الكتل تلقائياً بنقرة واحدة.'
    },
    {
      question: 'ما هي الحاسبات الكيميائية العشر المجانية المتوفرة في كيميفاي؟',
      answer:
        'تضم المنصة 10 حاسبات متخصصة: حاسبة الكتلة المولية (تدعم الأملاح المائية)، حاسبة الستوكيومترية والمردود، موازنة المعادلات الكيميائية، حاسبة pH و pOH، حاسبة المولارية والتخفيف (C1V1 = C2V2)، حاسبة النسبة المئوية للعناصر، حاسبة طاقة جيبس الحرة (ΔG = ΔH - TΔS)، قانون الغاز المثالي (PV = nRT)، إيجاد الصيغة الأولية، وحاسبة أعداد التأكسد.'
    },
    {
      question: 'هل منصة كيميفاي مجانية وتعمل بسلاسة على الهاتف والتابلت باللغة العربية؟',
      answer:
        'نعم، المنصة مجانية بالكامل ولا تتطلب تسجيل حساب، ومصممة بتوافق كامل مع الهواتف والأجهزة اللوحية والحواسيب مع دعم أصيل لاتجاه اللغة العربية (RTL) مع الحفاظ على اتجاه المعادلات والصيغ الكيميائية من اليسار إلى اليمين.'
    }
  ]
};

/**
 * Builds rich, standards-compliant JSON-LD @graph for SEO & AEO (Google, ChatGPT, Perplexity, Claude, Gemini)
 */
export function buildJsonLdGraph(view: AppView, lang: Language) {
  const meta = SEO_METADATA[lang][view];
  const canonicalUrl = buildLocalizedUrl(view, lang);
  const homeUrl = buildLocalizedUrl('home', lang);
  const faqs = AEO_FAQS[lang];
  const inLanguage = lang === 'ar' ? 'ar' : lang === 'fr' ? 'fr' : 'en';

  const graph: Record<string, any>[] = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/assets/favicon.png`
      },
      founder: {
        '@type': 'Person',
        name: SITE_AUTHOR
      },
      sameAs: ['https://github.com/solacode-SC/Chemify']
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: ['en', 'fr', 'ar'],
      publisher: { '@id': `${SITE_URL}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/elements?q={search_term_string}`,
        'query-input': 'required name=search_term_string'
      }
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/#webapp`,
      name: 'Chemify — Interactive Chemistry Lab, Periodic Table & Calculators',
      url: canonicalUrl,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any (Web Browser)',
      browserRequirements: 'Requires HTML5 compatible browser',
      inLanguage,
      isAccessibleForFree: true,
      dateModified: LAST_MODIFIED,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      featureList: [
        'Interactive 118-element IUPAC Periodic Table with 3D Bohr electron shells',
        'Live Virtual Chemistry Lab Bench with 19+ balanced chemical reactions and stoichiometry',
        'Real-time Kinetic Atomic & Molecular Collision Simulator',
        '10 Precision Chemistry Calculators (Molar Mass, Equation Balancer, Stoichiometry, pH, Molarity, Gibbs Free Energy, Ideal Gas Law, Percent Composition, Empirical Formula, Oxidation States)',
        'Trilingual interface in English, French, and Arabic (RTL)'
      ],
      screenshot: OG_IMAGE,
      publisher: { '@id': `${SITE_URL}/#organization` }
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      inLanguage,
      datePublished: '2025-01-15',
      dateModified: LAST_MODIFIED,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#webapp` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: OG_IMAGE
      }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: SEO_METADATA[lang].home.breadcrumbName,
          item: homeUrl
        },
        ...(view !== 'home'
          ? [
              {
                '@type': 'ListItem',
                position: 2,
                name: meta.breadcrumbName,
                item: canonicalUrl
              }
            ]
          : [])
      ]
    }
  ];

  // Add FAQPage schema on Home & About (strictly aligned with visible on-page FAQ section)
  if (view === 'home' || view === 'about') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      inLanguage,
      mainEntity: faqs.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer
        }
      }))
    });
  }

  // Add Tools ItemList schema on Tools page
  if (view === 'tools') {
    graph.push({
      '@type': 'ItemList',
      name: meta.h1,
      inLanguage,
      numberOfItems: 10,
      itemListElement: [
        'Molar Mass Calculator',
        'Stoichiometry & Theoretical Yield Solver',
        'Chemical Equation Balancer',
        'pH & pOH Ion Concentration Calculator',
        'Molarity & Dilution Calculator (C1V1 = C2V2)',
        'Percent Composition Calculator',
        'Gibbs Free Energy Calculator (ΔG = ΔH - TΔS)',
        'Ideal Gas Law Calculator (PV = nRT)',
        'Empirical Formula Finder',
        'Oxidation State Analyzer'
      ].map((name, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name
      }))
    });
  }

  // Add LearningResource schema on Lab & Elements pages
  if (view === 'lab' || view === 'elements') {
    graph.push({
      '@type': 'LearningResource',
      name: meta.h1,
      description: meta.description,
      educationalUse: ['simulation', 'interactive reference', 'problem solving'],
      learningResourceType: view === 'lab' ? 'Virtual Chemistry Lab Simulation' : 'Interactive Periodic Table',
      inLanguage,
      isAccessibleForFree: true,
      url: canonicalUrl,
      provider: { '@id': `${SITE_URL}/#organization` }
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  if (typeof document === 'undefined') return;
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Synchronizes all head SEO/AEO tags, canonicals, multilingual hreflang alternates,
 * Open Graph, Twitter cards, and JSON-LD structured data whenever route or language changes.
 */
export function syncDocumentSeo(view: AppView, lang: Language) {
  if (typeof document === 'undefined') return;

  const meta = SEO_METADATA[lang][view];
  const canonicalUrl = buildLocalizedUrl(view, lang);
  const ogLocale = lang === 'ar' ? 'ar_AR' : lang === 'fr' ? 'fr_FR' : 'en_US';

  document.title = meta.title;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  // Core SEO Meta
  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'keywords', meta.keywords);
  upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  upsertMeta('name', 'author', SITE_AUTHOR);

  // Canonical & Multilingual Hreflang Alternates
  upsertLink('canonical', canonicalUrl);
  upsertLink('alternate', buildLocalizedUrl(view, 'en'), 'en');
  upsertLink('alternate', buildLocalizedUrl(view, 'fr'), 'fr');
  upsertLink('alternate', buildLocalizedUrl(view, 'ar'), 'ar');
  upsertLink('alternate', buildLocalizedUrl(view, 'en'), 'x-default');

  // Open Graph
  upsertMeta('property', 'og:type', meta.ogType);
  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', OG_IMAGE);
  upsertMeta('property', 'og:image:alt', meta.h1);
  upsertMeta('property', 'og:locale', ogLocale);

  // Twitter / X Cards
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image', OG_IMAGE);

  // JSON-LD Structured Data
  const jsonLd = buildJsonLdGraph(view, lang);
  let scriptEl = document.getElementById('chemify-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'chemify-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(jsonLd);
}
