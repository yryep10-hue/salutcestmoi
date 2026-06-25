const langBtn = document.getElementById('langToggle');
let currentLang = 'fr';

const translations = {
  fr: {
    badge: '✨ Guide Complet',
    heroTitle1: 'Vente ',
    heroTitle1HL: 'Salam',
    heroTitle2: ' & ',
    heroTitle2HL: 'Dropshipping',
    heroDesc: 'Comprenez les règles islamiques de la vente Salam et du dropshipping. Un guide clair, structuré et authentique basé sur le Coran et la Sunna.',
    heroBtn1: '↓ Commencer la lecture',
    heroBtn2: 'Aller à la conclusion',
    labelDefinition: '📖 Définition',
    sectionTitle: "Qu'est-ce que la vente ",
    sectionTitleEm: 'Salam',
    sectionTitle2: ' ?',
    sectionSub: 'Le Salam est un contrat de vente où l\'acheteur paie le prix intégral d\'avance, tandis que le vendeur s\'engage à livrer une marchandise spécifiée à une date ultérieure.',
    exampleTitle: '💡 Exemple concret',
    exampleText: 'Une personne paie 1 000 dirhams aujourd\'hui pour acheter 100 kg de dattes avec des spécifications précises. La livraison des dattes aura lieu dans un mois.',
    exampleBox: '✅ Paiement aujourd\'hui → Livraison dans 30 jours → Prix et quantité fixés à l\'avance',
    hadithSource: '— Rapporté par Al-Bukhari et Muslim',
    hadithMeaning: '💭 « Quiconque fait un Salam sur un produit, que ce soit avec une mesure connue, un poids connu, et un terme connu. »',
    labelConditions: '🧰 Conditions',
    conditionsTitle: 'Les conditions du Salam',
    conditionsSub: 'Pour que la vente Salam soit valide, ces 4 conditions essentielles doivent être réunies.',
    condition1Title: 'Paiement intégral d\'avance',
    condition1Text: 'L\'acheteur doit verser la totalité du prix au moment de la conclusion du contrat. Aucun paiement différé n\'est accepté.',
    condition2Title: 'Spécification précise du bien',
    condition2Text: 'Toutes les caractéristiques doivent être déterminées : type, qualité, couleur, taille, quantité.',
    condition3Title: 'Délai de livraison défini',
    condition3Text: 'La date de livraison doit être clairement établie.',
    condition3Correct: '✅ Correct : Livraison sous 30 jours',
    condition3Incorrect: '❌ Incorrect : Livraison quand le produit sera disponible',
    condition4Title: 'Bien descriptible',
    condition4Text: 'Le bien doit pouvoir être décrit précisément : vêtements, appareils, denrées alimentaires, produits manufacturés.',
    labelDrop: '🛒 Analyse',
    dropTitle: 'Le Dropshipping est-il Halal ?',
    dropSub: 'Le dropshipping peut prendre plusieurs formes. Voici l\'analyse détaillée de chaque cas selon les principes islamiques.',
    case1Title: 'Cas n°1 — Dropshipping non permissible',
    case1Text: 'Une personne propose un produit à la vente, puis lorsque le client paie, elle achète le produit chez le fournisseur.',
    case1Problem: 'Problème : Elle a vendu ce qu\'elle ne possédait pas.',
    case1Hadith: '« Ne vends pas ce que tu ne possèdes pas. » — Abou Dawoud & Tirmidhi',
    case2Title: 'Cas n°2 — Via le contrat Salam',
    case2Text: 'Le dropshipping peut être permissible si les conditions du Salam sont remplies :',
    case2li1: 'Le vendeur présente un produit dans sa boutique',
    case2li2: 'Le client paie le prix intégral d\'avance',
    case2li3: 'Le produit est décrit avec précision (type, modèle, couleur, taille, qualité)',
    case2li4: 'Le délai de livraison est fixé (ex: livraison sous 15 jours)',
    case2li5: 'Le vendeur s\'engage à fournir le produit et à le livrer',
    case3Title: 'Cas n°3 — Par mandat (Agence)',
    case3Text: 'La personne peut agir comme intermédiaire.',
    case3Example: 'Exemple : Dire au client : « Je vais acheter ce produit pour toi moyennant une commission. »',
    case3Explanation: 'Ici, il ne vend pas un produit qu\'il ne possède pas, il propose un service d\'achat.',
    labelDiagram: '🧩 Résumé',
    diagramTitle: 'Schéma récapitulatif',
    diagramSub: 'Le parcours du Salam simplifié en 4 étapes.',
    diag1: 'Client commande<br>et paie d\'avance',
    diag2: 'Spécifications<br>précises du produit',
    diag3: 'Délai de livraison<br>fixé et connu',
    diag4: 'Vendeur livre<br>le produit à terme',
    labelConclusion: '🎯 Conclusion',
    conclusionTitle: 'Ce qu\'il faut retenir',
    conclusionSub: 'Synthèse claire des règles islamiques pour le Salam et le Dropshipping.',
    conc1Status: '✅ Halal',
    conc1Title: 'Vente Salam',
    conc1Text: 'La vente Salam est un contrat parfaitement licite en Islam, <strong>à condition</strong> que ses 4 conditions soient remplies : paiement d\'avance, spécification précise, délai fixé, bien descriptible.',
    conc2Status: '⚠️ Selon le cas',
    conc2Title: 'Dropshipping',
    conc2Text1: '<strong style="color:#fca5a5;">❌ Non permissible :</strong> Vendre sans posséder le produit.<br>',
    conc2Text2: '<strong style="color:#86efac;">✅ Permissible :</strong> Via le contrat Salam ou le mandat (agence).<br>',
    conc2Text3: '<strong style="color:#93c5fd;">🤝 Agence :</strong> Agir comme intermédiaire moyennant commission.',
    ruleText: '« Ne vends pas ce que tu ne possèdes pas. » — <strong>Règle d\'or</strong>, sauf dans les contrats autorisés par la Législation islamique comme le Salam avec ses conditions.',
    langBtn: '🇸🇦 العربية',
    logoText: 'FiqhGuide',
    nav1: 'Vente Salam',
    nav2: 'Conditions',
    nav3: 'Dropshipping',
    nav4: 'Conclusion',
    footer: '© 2026 FiqhGuide — Ce guide est fourni à titre informatif. Pour des avis juridiques individuels, consultez un savant qualifié.'
  },
  ar: {
    badge: '✨ دليل شامل',
    heroTitle1: 'بيع ',
    heroTitle1HL: 'السَّلَم',
    heroTitle2: ' و',
    heroTitle2HL: 'الدروبشيبينغ',
    heroDesc: 'افهم الأحكام الإسلامية لبيع السلم والدروبشيبينغ. دليل واضح ومنظم ومعتمد على القرآن والسنة.',
    heroBtn1: '↓ ابدأ القراءة',
    heroBtn2: 'اذهب إلى الخاتمة',
    labelDefinition: '📖 التعريف',
    sectionTitle: 'ما هو بيع ',
    sectionTitleEm: 'السَّلَم',
    sectionTitle2: '؟',
    sectionSub: 'السلم هو عقد بيع يدفع فيه المشتري الثمن كاملاً مقدماً، بينما يلتزم البائع بتسليم سلعة محددة في وقت لاحق.',
    exampleTitle: '💡 مثال تطبيقي',
    exampleText: 'يدفع شخص 1000 درهم اليوم مقابل شراء 100 كيلوغرام من التمر بمواصفات محددة، ويتم تسليم التمر بعد شهر.',
    exampleBox: '✅ الدفع اليوم → التسليم بعد 30 يوماً → السعر والكمية محددة مسبقاً',
    hadithSource: '— رواه البخاري ومسلم',
    hadithMeaning: '💭 « من أسلف في شيء فليسلف في كيل معلوم، ووزن معلوم، إلى أجل معلوم »',
    labelConditions: '🧰 الشروط',
    conditionsTitle: 'شروط بيع السلم',
    conditionsSub: 'لصحة عقد السلم، يجب توفر هذه الشروط الأربعة الأساسية.',
    condition1Title: 'دفع الثمن مقدماً',
    condition1Text: 'يجب على المشتري دفع كامل الثمن عند إبرام العقد. لا يقبل التأجيل.',
    condition2Title: 'تحديد السلعة بدقة',
    condition2Text: 'يجب معرفة جميع صفاتها: النوع، الجودة، اللون، الحجم، الكمية.',
    condition3Title: 'تحديد وقت التسليم',
    condition3Text: 'يجب تحديد موعد واضح للتسليم.',
    condition3Correct: '✅ صحيح: التسليم بعد 30 يوماً',
    condition3Incorrect: '❌ غير صحيح: التسليم عندما تتوفر السلعة',
    condition4Title: 'السلعة قابلة للوصف',
    condition4Text: 'يجب أن تكون السلعة قابلة للوصف والتحديد: الملابس، الأجهزة، المواد الغذائية، المنتجات المصنعة.',
    labelDrop: '🛒 التحليل',
    dropTitle: 'هل الدروبشيبينغ حلال؟',
    dropSub: 'للدروبشيبينغ أكثر من حالة. إليك التحليل المفصل لكل حالة وفق الضوابط الشرعية.',
    case1Title: 'الحالة الأولى — الدروبشيبينغ غير الجائز',
    case1Text: 'أن يعرض الشخص منتجاً للبيع، ثم عندما يدفع العميل المال يذهب ليشتري المنتج من المورد.',
    case1Problem: 'المشكلة: أنه باع شيئاً لا يملكه.',
    case1Hadith: '« لا تَبِعْ ما ليس عندك » — رواه أبو داود والترمذي',
    case2Title: 'الحالة الثانية — بطريقة بيع السلم',
    case2Text: 'يمكن أن يكون جائزاً إذا تحققت شروط بيع السلم:',
    case2li1: 'يعرض البائع منتجاً في متجره',
    case2li2: 'يدفع العميل الثمن مقدماً',
    case2li3: 'تكون السلعة محددة بدقة (النوع، الموديل، اللون، الحجم، الجودة)',
    case2li4: 'يحدد وقت التسليم (مثال: التسليم بعد 15 يوماً)',
    case2li5: 'يلتزم البائع بتوفير المنتج وتسليمه',
    case3Title: 'الحالة الثالثة — عن طريق الوكالة',
    case3Text: 'يمكن للشخص أن يكون وسيطاً.',
    case3Example: 'مثال: يقول للعميل: « سأشتري لك هذا المنتج مقابل عمولة. »',
    case3Explanation: 'هنا هو لا يبيع منتجاً لا يملكه، بل يقدم خدمة شراء.',
    labelDiagram: '🧩 المخطط',
    diagramTitle: 'مخطط توضيحي',
    diagramSub: 'مسيرة السلم مبسطة في 4 خطوات.',
    diag1: 'العميل يطلب<br>ويدفع مقدماً',
    diag2: 'مواصفات<br>دقيقة للسلعة',
    diag3: 'مدة تسليم<br>محددة ومعروفة',
    diag4: 'البائع يسلم<br>السلعة في الأجل',
    labelConclusion: '🎯 الخاتمة',
    conclusionTitle: 'الخلاصة',
    conclusionSub: 'ملخص واضح للأحكام الإسلامية بخصوص السلم والدروبشيبينغ.',
    conc1Status: '✅ حلال',
    conc1Title: 'بيع السلم',
    conc1Text: 'بيع السلم هو عقد حلال في الإسلام، <strong>بشرط</strong> توفر شروطه الأربعة: دفع الثمن مقدماً، تحديد السلعة بدقة، تحديد أجل التسليم، كون السلعة قابلة للوصف.',
    conc2Status: '⚠️ حسب الحالة',
    conc2Title: 'الدروبشيبينغ',
    conc2Text1: '<strong style="color:#fca5a5;">❌ غير جائز:</strong> بيع منتجات لا يملكها الشخص بدون عقد صحيح.<br>',
    conc2Text2: '<strong style="color:#86efac;">✅ جائز:</strong> إذا كان بطريقة بيع السلم أو الوكالة.<br>',
    conc2Text3: '<strong style="color:#93c5fd;">🤝 الوكالة:</strong> العمل كوسيط مقابل عمولة.',
    ruleText: '« لا تَبِعْ ما ليس عندك » — <strong>القاعدة الذهبية</strong>، إلا في العقود التي أجازها الشرع مثل بيع السلم بشروطه.',
    langBtn: '🇫🇷 Français',
    logoText: 'الدليل الفقهي',
    nav1: 'بيع السلم',
    nav2: 'الشروط',
    nav3: 'الدروبشيبينغ',
    nav4: 'الخاتمة',
    footer: '© 2026 الدليل الفقهي — هذا الدليل لأغراض إعلامية. للفتاوى الفردية، استشر عالماً مؤهلاً.'
  }
};

function switchLang(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  langBtn.textContent = t.langBtn;
  document.documentElement.lang = lang === 'ar' ? 'ar' : 'fr';
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.classList.toggle('rtl', lang === 'ar');
}

function initI18n() {
  const map = {
    'hero-badge': 'badge',
    'hero-title-part1': 'heroTitle1',
    'hero-title-hl1': 'heroTitle1HL',
    'hero-title-part2': 'heroTitle2',
    'hero-title-hl2': 'heroTitle2HL',
    'hero-desc': 'heroDesc',
    'hero-btn1': 'heroBtn1',
    'hero-btn2': 'heroBtn2',
    'section-label-def': 'labelDefinition',
    'section-title-p1': 'sectionTitle',
    'section-title-em': 'sectionTitleEm',
    'section-title-p2': 'sectionTitle2',
    'section-sub': 'sectionSub',
    'example-title': 'exampleTitle',
    'example-text': 'exampleText',
    'example-box': 'exampleBox',
    'hadith-source': 'hadithSource',
    'hadith-meaning': 'hadithMeaning',
    'label-conditions': 'labelConditions',
    'conditions-title': 'conditionsTitle',
    'conditions-sub': 'conditionsSub',
    'cond1-title': 'condition1Title',
    'cond1-text': 'condition1Text',
    'cond2-title': 'condition2Title',
    'cond2-text': 'condition2Text',
    'cond3-title': 'condition3Title',
    'cond3-text': 'condition3Text',
    'cond3-correct': 'condition3Correct',
    'cond3-incorrect': 'condition3Incorrect',
    'cond4-title': 'condition4Title',
    'cond4-text': 'condition4Text',
    'label-drop': 'labelDrop',
    'drop-title': 'dropTitle',
    'drop-sub': 'dropSub',
    'case1-title': 'case1Title',
    'case1-text': 'case1Text',
    'case1-problem': 'case1Problem',
    'case1-hadith': 'case1Hadith',
    'case2-title': 'case2Title',
    'case2-text': 'case2Text',
    'case2-li1': 'case2li1',
    'case2-li2': 'case2li2',
    'case2-li3': 'case2li3',
    'case2-li4': 'case2li4',
    'case2-li5': 'case2li5',
    'case3-title': 'case3Title',
    'case3-text': 'case3Text',
    'case3-example': 'case3Example',
    'case3-explanation': 'case3Explanation',
    'label-diagram': 'labelDiagram',
    'diagram-title': 'diagramTitle',
    'diagram-sub': 'diagramSub',
    'diag1': 'diag1',
    'diag2': 'diag2',
    'diag3': 'diag3',
    'diag4': 'diag4',
    'label-conclusion': 'labelConclusion',
    'conclusion-title': 'conclusionTitle',
    'conclusion-sub': 'conclusionSub',
    'conc1-status': 'conc1Status',
    'conc1-title': 'conc1Title',
    'conc1-text': 'conc1Text',
    'conc2-status': 'conc2Status',
    'conc2-title': 'conc2Title',
    'conc2-text1': 'conc2Text1',
    'conc2-text2': 'conc2Text2',
    'conc2-text3': 'conc2Text3',
    'rule-text': 'ruleText',
    'logo-text': 'logoText',
    'nav1': 'nav1',
    'nav2': 'nav2',
    'nav3': 'nav3',
    'nav4': 'nav4',
    'footer-text': 'footer'
  };
  Object.entries(map).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.dataset.i18n = key;
  });
}

initI18n();
switchLang('fr');

langBtn.addEventListener('click', () => {
  switchLang(currentLang === 'fr' ? 'ar' : 'fr');
});

document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('nav').classList.toggle('open');
});

document.querySelectorAll('#nav a').forEach(a => {
  a.addEventListener('click', () => {
    document.getElementById('nav').classList.remove('open');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
