export interface ProjectLinkSet {
  googlePlay?: string;
  appStore?: string;
  website?: string;
  github?: string;
  vsCodeMarketplace?: string;
}

export interface ExtensionMetadata {
  id: string;
  version: string;
  license: string;
  previewAssetPath: string;
  iconAssetPath: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  category: string;
  categoryAr: string;
  imagesFolder?: string;
  customPreview?: 'emerald-recycle' | 'indigo-dashboard' | 'vscode-hive-guard';
  shortDescription: string;
  shortDescriptionAr: string;
  overview: string;
  overviewAr: string;
  role?: string;
  roleAr?: string;
  problem?: string;
  problemAr?: string;
  solution?: string;
  solutionAr?: string;
  problemSolution?: string;
  problemSolutionAr?: string;
  architectureNote?: string;
  architectureNoteAr?: string;
  keyFeatures: string[];
  keyFeaturesAr: string[];
  technologies: string[];
  links: ProjectLinkSet;
  isMobileApp: boolean;
  featured?: boolean;
  accentColor?: 'teal' | 'purple' | 'cyan';
  publishedBadge?: string;
  publishedBadgeAr?: string;
  extensionMeta?: ExtensionMetadata;
  engineeringHighlights?: string[];
  engineeringHighlightsAr?: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  roleAr: string;
  company: string;
  companyAr: string;
  location: string;
  locationAr: string;
  period: string;
  periodAr: string;
  highlights: { text: string; textAr: string; metric?: string }[];
}

export interface CertificateItem {
  id: string;
  title: string;
  titleAr: string;
  issuer: string;
  issuerAr: string;
  category: string;
  categoryAr: string;
  badgeText: string;
  year?: string;
  accent: 'purple' | 'indigo' | 'cyan' | 'emerald';
}

export interface TechStackItem {
  name: string;
  category: 'Core' | 'State & Arch' | 'Data & API' | 'Tools & QA';
  iconKey: string;
  color: string;
}

export interface GuestbookComment {
  id: string;
  name: string;
  message: string;
  avatar?: string;
  createdAt: string;
  pinned?: boolean;
}

export const PROFILE_INFO = {
  brand: 'Mohamed.dev',
  domainBadge: 'mohamed-abdelfattah.dev',
  fullName: 'Mohamed Abdel Fattah',
  fullNameAr: 'محمد عبد الفتاح',
  headlineTop: 'Flutter',
  headlineTopAr: 'مطور',
  headlineBottom: 'Developer',
  headlineBottomAr: 'فلاتر',
  badge: 'Ready to Innovate',
  badgeAr: 'جاهز للابتكار',
  typewriterRoles: [
    'Cross-Platform Mobile & Web Developer',
    'Clean Architecture & BLoC/Cubit Specialist',
    'Offline-First Apps & Hardware Integration',
  ],
  typewriterRolesAr: [
    'مطور تطبيقات موبايل وويب متعددة المنصات',
    'متخصص في Clean Architecture و BLoC / Cubit',
    'تطبيقات Offline-First والتكامل مع الطابعات الحرارية',
  ],
  heroSummary:
    'Building responsive cross-platform mobile and web applications with Clean Architecture, BLoC/Cubit, offline-first sync, and production releases on Google Play, the App Store, and the web.',
  heroSummaryAr:
    'أبني تطبيقات موبايل وويب متجاوبة وعالية الأداء باستخدام Clean Architecture و BLoC/Cubit والمزامنة دون اتصال، مع إطلاقات فعلية على Google Play و App Store والويب.',
  heroTechPills: ['Flutter', 'Dart', 'BLoC / Cubit', 'Firebase'],
  aboutBio:
    "I'm a Flutter Developer based in Mansoura, Egypt with 2+ years of experience building and maintaining responsive cross-platform mobile and web applications. Experienced in Clean Architecture, BLoC/Cubit state management, RESTful API integration and optimization, Firebase, Google Maps, and CI/CD workflows. Hands-on experience with offline-first applications and hardware integration, including Bluetooth thermal printing, with production releases on Google Play, the App Store, and the web.",
  aboutBioAr:
    'أنا مطور Flutter مقيم في المنصورة، مصر، بخبرة تزيد عن عامين في بناء وصيانة تطبيقات الموبايل والويب متعددة المنصات. متمرس في Clean Architecture وإدارة الحالة بـ BLoC/Cubit، وتكامل وتحسين RESTful APIs، و Firebase، وخرائط جوجل، وتدفقات CI/CD، بالإضافة إلى خبرة عملية في التطبيقات التي تعمل بدون إنترنت والتكامل مع طابعات البلوتوث الحرارية مع إطلاقات إنتاجية على Google Play و App Store والويب.',
  cvPath: '/Mohamed_AbdelFattah_CV.pdf',
  location: 'Mansoura, Egypt',
  locationAr: 'المنصورة، مصر',
  email: 'eng.mohamedabdo139@gmail.com',
  whatsappDisplay: '+20 10-957-19165',
  whatsappUrl: 'https://wa.me/201095719165',
  linkedinUrl: 'https://www.linkedin.com/in/mohamed-abdo-48773922a',
  githubHandle: 'ENGMohamedAbdo-55',
  githubUrl: 'https://github.com/ENGMohamedAbdo-55',
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'infosas-hr',
    title: 'Infosas-HR',
    titleAr: 'Infosas-HR (إدارة الموارد البشرية)',
    subtitle: 'Employee Attendance & HR Management',
    subtitleAr: 'إدارة حضور الموظفين والموارد البشرية',
    category: 'Mobile App',
    categoryAr: 'تطبيق موبايل',
    imagesFolder: 'infosas-hr',
    shortDescription:
      'Flutter mobile application for employee attendance check-in/out, leave/advance requests, and HR & salary reports.',
    shortDescriptionAr:
      'تطبيق Flutter لإدارة حضور وانصراف الموظفين وطلبات الإجازات والأذونات والسلف والتقارير المالية والإدارية.',
    overview:
      'Flutter mobile application for employee attendance and HR management. Employees record attendance, submit leave, permission, and salary-advance requests, and review their attendance, leave, overtime, and salary reports. Developed and maintained at Infosas.',
    overviewAr:
      'تطبيق Flutter للموبايل لإدارة حضور الموظفين والموارد البشرية. يقوم الموظفون بتسجيل الحضور وتقديم طلبات الإجازات والأذونات وسلف الرواتب ومراجعة تقارير الحضور والإجازات والساعات الإضافية والرواتب. تم تطويره وصيانته في شركة Infosas.',
    role: 'Flutter Developer · Development team\n\nI worked as a Flutter Developer within the development team responsible for the Infosas HR application. My contribution involved developing and maintaining Flutter application features, implementing responsive user interfaces, integrating REST APIs, and working with application architecture and state management using Cubit. I collaborated with other team members to implement HR-related requirements and improve the application\'s functionality and user experience.',
    roleAr:
      'مطور Flutter · فريق التطوير\n\nعملت كمطور Flutter ضمن فريق التطوير المسؤول عن تطبيق Infosas HR. شملت مساهمتي تطوير وصيانة ميزات التطبيق، وبناء واجهات مستخدم متجاوبة، وربط REST APIs، والعمل على معمارية التطبيق وإدارة الحالة باستخدام Cubit، مع التعاون مع أعضاء الفريق لتنفيذ متطلبات الموارد البشرية وتحسين تجربة المستخدم.',
    problem:
      'Managing employee attendance and HR operations can become complicated when organizations rely on manual processes or disconnected systems. Tracking employee attendance, organizing leave requests, and accessing employee-related information across different workflows can consume time and make daily HR operations harder to manage.\n\nInfosas HR addresses these challenges by providing a centralized mobile application that helps employees and organizations manage attendance and HR-related operations through a more organized digital workflow.',
    problemAr:
      'قد تصبح إدارة حضور الموظفين وعمليات الموارد البشرية معقدة عندما تعتمد المؤسسات على إجراءات يدوية أو أنظمة متفرقة، حيث يستهلك تتبع الحضور وتنظيم طلبات الإجازات والوصول إلى بيانات الموظفين وقتاً طويلاً ويجعل العمليات اليومية أصعب.\n\nيعالج تطبيق Infosas HR هذه التحديات عبر توفير تطبيق موبايل مركزي يساعد الموظفين والمؤسسات على إدارة الحضور وعمليات الموارد البشرية من خلال تدفق عمل رقمي أكثر تنظيماً.',
    solution:
      'Built with Flutter and Dart, using Cubit for state management. Applied the Interface Segregation Principle to decouple HR services such as attendance and leave workflows, improving maintainability. The app communicates with the backend through REST API integration.',
    solutionAr:
      'تم البناء باستخدام Flutter و Dart مع استخدام Cubit لإدارة الحالة. تم تطبيق مبدأ فصل الواجهات (Interface Segregation Principle) لفصل خدمات الموارد البشرية مثل الحضور والإجازات لتحسين قابلية الصيانة، ويتواصل التطبيق مع الخادم عبر REST API.',
    architectureNote:
      'Built with Flutter and Dart, using Cubit for state management. Applied the Interface Segregation Principle to decouple HR services such as attendance and leave workflows, improving maintainability. The app communicates with the backend through REST API integration.',
    architectureNoteAr:
      'تم البناء باستخدام Flutter و Dart مع استخدام Cubit لإدارة الحالة. تم تطبيق مبدأ فصل الواجهات (Interface Segregation Principle) لفصل خدمات الموارد البشرية مثل الحضور والإجازات لتحسين قابلية الصيانة، ويتواصل التطبيق مع الخادم عبر REST API.',
    keyFeatures: [
      'Attendance check-in from the home screen with a monthly summary of attendance days, late hours, and absences',
      'Leave, permission, salary-advance, and attendance requests',
      'Reports for permissions, financial requests, leave, overtime, and salary',
      'Attendance log, personal information, and password change',
      'Arabic and English language switching (RTL/LTR)',
    ],
    keyFeaturesAr: [
      'تسجيل الحضور من الشاشة الرئيسية مع ملخص شهري لأيام الحضور وساعات التأخير والغياب',
      'طلبات الإجازات والأذونات وسلف الرواتب والحضور',
      'تقارير الأذونات والطلبات المالية والإجازات والساعات الإضافية والرواتب',
      'سجل الحضور والمعلومات الشخصية وتغيير كلمة المرور',
      'التبديل بين اللغتين العربية والإنجليزية (RTL/LTR)',
    ],
    technologies: ['Flutter', 'Dart', 'Cubit', 'REST API', 'SOLID (ISP)', 'Localization'],
    links: {
      googlePlay: 'https://play.google.com/store/apps/details?id=eg.infosas.hr',
      appStore: 'https://apps.apple.com/us/app/infosas-hr/id6740744988',
    },
    isMobileApp: true,
  },
  {
    slug: 'infosas-sales',
    title: 'Infosas-Sales',
    titleAr: 'Infosas-Sales (المبيعات الميدانية)',
    subtitle: 'B2B Sales, Inventory & Accounting Management',
    subtitleAr: 'إدارة المبيعات الميدانية والمخزون والحسابات',
    category: 'Mobile App',
    categoryAr: 'تطبيق موبايل',
    imagesFolder: 'infosas-sales',
    shortDescription:
      'B2B sales & accounting app featuring offline invoice issuance with Hive caching & online sync, local stock validation, and Bluetooth thermal printing.',
    shortDescriptionAr:
      'تطبيق مبيعات B2B ومحاسبة يدعم إصدار الفواتير في وضع عدم الاتصال ومزامنتها تلقائياً عند توفر الإنترنت، مع التحقق من المخزون وطباعة البلوتوث الحرارية.',
    overview:
      'Infosas Sales is a Flutter mobile application developed at Infosas for sales representatives, supporting sales operations, inventory management, and accounting workflows. Representatives follow their daily client visits, record the visit outcome, build orders from available stock, issue sales invoices and returns, record receipt vouchers, and print invoices as PDF or on a Bluetooth thermal printer. Specifically, the invoice issuance feature supports offline mode—allowing reps to create invoices without internet and upload them online once connectivity is restored.',
    overviewAr:
      'Infosas Sales هو تطبيق Flutter للموبايل تم تطويره في شركة Infosas لمندوبي المبيعات، لدعم عمليات البيع وإدارة المخزون وتدفقات المحاسبة. يتابع المندوبون زياراتهم اليومية للعملاء، ويسجلون نتيجة الزيارة، وينشئون الطلبات من المخزون المتاح، ويصدرون فواتير المبيعات والمرتجعات، ويسجلون سندات القبض، ويطبعون الفواتير بصيغة PDF أو عبر طابعة حرارية بالبلوتوث، مع دعم ميزة إصدار الفواتير في وضع الأوفلاين ورفعها أونلاين فور عودة الاتصال بالإنترنت.',
    role: 'Flutter Developer\n\nFlutter application development and implementation of the mobile app, including offline invoice issuance & online sync workflows using local Hive caching, and REST API communication from the Flutter app using Dio.',
    roleAr:
      'مطور Flutter\n\nتطوير وتنفيذ تطبيق الموبايل باستخدام Flutter، بما في ذلك ميزة إصدار الفواتير في وضع عدم الاتصال ومزامنتها أونلاين عبر التخزين المؤقت في Hive، والتواصل مع REST APIs باستخدام Dio.',
    problem:
      'Businesses need an efficient way to manage sales operations, inventory, and customer transactions. However, sales representatives may work in locations with unstable or unavailable internet connectivity, making it difficult to issue invoices on the spot when the network drops.\n\nInfosas Sales addresses this challenge by enabling offline sales invoice issuance using locally cached products and stock, ensuring invoices are queued safely and uploaded online as soon as the app reconnects.',
    problemAr:
      'تحتاج الشركات إلى طريقة فعالة لإدارة عمليات المبيعات والمخزون ومعاملات العملاء، إلا أن مندوبي المبيعات قد يعملون في مواقع ذات اتصال إنترنت غير مستقر أو منقطع، مما يصعّب إصدار الفواتير للعملاء أثناء انقطاع الشبكة.\n\nيعالج تطبيق Infosas Sales هذا التحدي من خلال إتاحة إصدار فواتير المبيعات في وضع الأوفلاين اعتماداً على البيانات المخزنة مؤقتاً، مع حفظ الفواتير ورفعها أونلاين بمجرد عودة الاتصال بالإنترنت.',
    solution:
      'Targeted offline support for invoice issuance: products, stock quantities, and offline-created invoices are cached locally in Hive so representatives can validate stock and issue sales invoices even without an internet connection. Offline invoices remain in the Unsynced list until the app reconnects to the internet, where they are uploaded to the server and moved to the Synced list. Online operations and synchronization use REST APIs via Dio with BLoC/Cubit state management, alongside PDF invoice generation and direct Bluetooth thermal printing.',
    solutionAr:
      'دعم مخصص للعمل بدون إنترنت لميزة إصدار الفواتير: يتم تخزين المنتجات وكميات المخزون والفواتير محلياً في Hive ليتمكن المندوب من التحقق من المخزون وإصدار الفواتير حتى عند انقطاع الإنترنت. تبقى الفواتير المنشأة في وضع الأوفلاين داخل قائمة Unsynced، وعند توصيل التطبيق بالإنترنت يتم رفعها أونلاين إلى الخادم لتنتقل إلى قائمة Synced. تعتمد العمليات المتصلة والمزامنة على REST APIs عبر Dio مع إدارة الحالة بـ BLoC/Cubit، وتوليد فواتير PDF والطباعة الحرارية عبر البلوتوث.',
    architectureNote:
      'Hybrid online/offline invoice workflow: online REST APIs via Dio and BLoC/Cubit state management, paired with local Hive caching for product stock and offline invoice issuance. Invoices created offline are queued under Unsynced and uploaded online to the server once internet connectivity is restored, moving to Synced. Invoices are also rendered as PDF documents and printed directly via Bluetooth thermal printers.',
    architectureNoteAr:
      'معمارية هجينة (أونلاين مع دعم الأوفلاين لإصدار الفواتير): تواصل عبر REST APIs باستخدام Dio وإدارة الحالة بـ BLoC/Cubit، مع تخزين مؤقت في Hive لبيانات المخزون وإصدار الفواتير في وضع عدم الاتصال. تُحفظ الفواتير المنشأة أوفلاين في تبويب Unsynced وتُرفع أونلاين إلى الخادم بمجرد توفر الإنترنت لتنتقل إلى Synced، مع دعم PDF والطباعة الحرارية بالبلوتوث.',
    keyFeatures: [
      'Sales transactions: daily client visits, visit confirmation with outcomes (sales invoice, sales return, collection, or no-sale reason), cart, discounts, and cash, card, or deferred payment',
      'Product and stock management: product lists with available quantities per warehouse, with local stock validation that blocks out-of-stock items from the cart',
      'Offline invoice issuance & online sync: sales invoices can be issued offline and queued in the Unsynced tab, then uploaded online to the Synced tab once connected to the internet',
      'Sales invoices with tax and net totals, sales returns by item quantity, and receipt vouchers',
      'PDF invoice generation and direct Bluetooth thermal printing',
      'Reports such as daily sales, collections, item balance, and client statements',
    ],
    keyFeaturesAr: [
      'معاملات المبيعات: الزيارات اليومية للعملاء، وتأكيد الزيارة بالنتيجة (فاتورة مبيعات، مرتجع مبيعات، تحصيل، أو سبب عدم البيع)، والسلة، والخصومات، والدفع النقدي أو بالبطاقة أو الآجل',
      'إدارة المنتجات والمخزون: قوائم المنتجات بالكميات المتاحة لكل مستودع مع التحقق المحلي الذي يمنع إضافة الأصناف غير المتوفرة إلى السلة',
      'إصدار الفواتير أوفلاين ورفعها أونلاين: إمكانية إصدار فاتورة المبيعات بدون إنترنت وحفظها في تبويب Unsynced، ثم رفعها تلقائياً/يدوياً إلى الخادم لتظهر في تبويب Synced عند الاتصال بالإنترنت',
      'فواتير المبيعات بالضرائب وصافي الإجمالي، ومرتجعات المبيعات بكمية الصنف، وسندات القبض',
      'إنشاء فواتير PDF والطباعة الحرارية المباشرة عبر البلوتوث',
      'تقارير المبيعات اليومية، والتحصيلات، وأرصدة الأصناف، وكشوف حسابات العملاء',
    ],
    technologies: [
      'Flutter',
      'Dart',
      'BLoC / Cubit',
      'Hive',
      'Dio',
      'REST API',
      'PDF',
      'Bluetooth Thermal Printing',
    ],
    links: {
      googlePlay: 'https://play.google.com/store/apps/details?id=eg.infosas.sales',
      appStore: 'https://apps.apple.com/us/app/infosas-sales/id6741763105',
    },
    isMobileApp: true,
  },
  {
    slug: 'asallah-tech',
    title: 'Asallah Tech',
    titleAr: 'أصالة تك (Asallah Tech)',
    subtitle: 'Corporate Flutter Web Platform & Business Services',
    subtitleAr: 'منصة ويب مؤسسية بـ Flutter Web وحلول الأعمال',
    category: 'Flutter Web',
    categoryAr: 'تطبيق ويب (Flutter Web)',
    imagesFolder: 'asallah-tech',
    shortDescription:
      'Responsive bilingual corporate website built with Flutter Web, GoRouter, Google Tag Manager, and automated Google Sheets lead capture.',
    shortDescriptionAr:
      'موقع تعريفي متجاوب ثنائي اللغة مبني بـ Flutter Web مع GoRouter وتتبع Google Tag Manager وإرسال الطلبات تلقائياً إلى Google Sheets.',
    overview:
      'Asala Tech is a bilingual corporate website built with Flutter Web to present the company’s business services, with a responsive experience for Arabic and English visitors.',
    overviewAr:
      'أصالة تك (Asala Tech) هو موقع مؤسسي ثنائي اللغة مبني باستخدام Flutter Web لعرض خدمات الأعمال الخاصة بالشركة، مع تجربة متجاوبة للزوار باللغتين العربية والإنجليزية.',
    problem:
      'Businesses offering enterprise software services such as ERP, CRM, and custom web and mobile development need a fast, credible, and bilingual web presence that adapts cleanly across desktop and mobile devices while enabling visitors to book demos, reach sales quickly, and track marketing conversions.\n\nAsala Tech addresses these needs with a unified Flutter Web platform supporting full Arabic/English (RTL/LTR) localization, automated lead capture, and integrated analytics.',
    problemAr:
      'تحتاج الشركات التي تقدم حلول برمجيات الأعمال مثل ERP و CRM وتطوير الويب والتطبيقات إلى واجهة ويب سريعة وموثوقة وثنائية اللغة تتكيف بسلاسة مع مختلف أحجام الشاشات، وتتيح للزوار حجز العروض التجريبية والتواصل السريع مع فريق المبيعات مع تتبع التحويلات التسويقية.\n\nيعالج موقع أصالة تك هذه الاحتياجات عبر منصة Flutter Web موحدة تدعم العربية والإنجليزية (RTL/LTR) بالكامل وتسجيل العملاء المحتملين تلقائياً وتكامل التحليلات.',
    solution:
      'Built with Flutter Web and Dart. Pages are routed with GoRouter, and Easy Localization provides Arabic and English with RTL/LTR layouts. The UI is responsive across screen sizes. Google Tag Manager handles event tracking, and form submissions are sent to Google Sheets where applicable.',
    solutionAr:
      'تم البناء باستخدام Flutter Web و Dart، مع إدارة المسارات عبر GoRouter وتوفير اللغتين العربية والإنجليزية وتخطيطات RTL/LTR عبر Easy Localization. الواجهة متجاوبة عبر جميع أحجام الشاشات، كما يتولى Google Tag Manager تتبع الأحداث وتُرسل بيانات النماذج مباشرة إلى Google Sheets.',
    architectureNote:
      'Built with Flutter Web and Dart. Pages are routed with GoRouter, and Easy Localization provides Arabic and English with RTL/LTR layouts. The UI is responsive across screen sizes. Google Tag Manager handles event tracking, and form submissions are sent to Google Sheets where applicable.',
    architectureNoteAr:
      'تم البناء باستخدام Flutter Web و Dart، مع إدارة المسارات عبر GoRouter وتوفير اللغتين العربية والإنجليزية وتخطيطات RTL/LTR عبر Easy Localization. الواجهة متجاوبة عبر جميع أحجام الشاشات، كما يتولى Google Tag Manager تتبع الأحداث وتُرسل بيانات النماذج مباشرة إلى Google Sheets.',
    keyFeatures: [
      'Corporate homepage and company services sections (ERP, CRM, web and app development)',
      'Responsive sections across desktop, tablet, and mobile screens',
      'App download links to App Store and Google Play',
      'Demo booking form with Google Sheets integration and WhatsApp contact for lead generation',
      'FAQ section and Arabic/English language switching (RTL/LTR)',
    ],
    keyFeaturesAr: [
      'صفحة رئيسية مؤسسية وأقسام خدمات الشركة (ERP و CRM وتطوير الويب والتطبيقات)',
      'أقسام متجاوبة عبر شاشات الكمبيوتر والتابلت والموبايل',
      'روابط تحميل التطبيقات على App Store و Google Play',
      'نموذج حجز العرض التجريبي المرتبط بـ Google Sheets والتواصل عبر واتساب لجذب العملاء',
      'قسم الأسئلة الشائعة والتبديل بين اللغتين العربية والإنجليزية (RTL/LTR)',
    ],
    technologies: [
      'Flutter Web',
      'Dart',
      'GoRouter',
      'Easy Localization',
      'Google Tag Manager',
      'Google Sheets',
    ],
    links: {
      website: 'https://asalhtech.com/',
    },
    isMobileApp: false,
  },
  {
    slug: 'engineering-consulting',
    title: 'Engineering Consulting',
    titleAr: 'Engineering Consulting',
    subtitle: 'Engineering Consultations & Property Finishing Platform',
    subtitleAr: 'منصة الاستشارات الهندسية وتشطيبات العقارات',
    category: 'Multi-Role Mobile',
    categoryAr: 'منصة متعددة الأدوار',
    imagesFolder: 'emagin-app',
    shortDescription:
      'Platform for engineering consultations and property finishing services, with separate experiences for clients, engineers, and administrators.',
    shortDescriptionAr:
      'منصة للاستشارات الهندسية وخدمات تشطيب العقارات تضم تجارب منفصلة للعملاء والمهندسين والإدارة عبر REST API.',
    overview:
      'Engineering Consulting is a platform for engineering consultations and property finishing services, with separate application experiences for clients, engineers, and administrators, connected through REST API integration.',
    overviewAr:
      'Engineering Consulting هي منصة للاستشارات الهندسية وخدمات تشطيب العقارات، توفر تجارب تطبيق منفصلة للعملاء والمهندسين والإدارة متصلة عبر تكامل REST API.',
    problem:
      'Managing property finishing projects and engineering consultation requests can be challenging when clients, engineers, and administrators rely on disconnected communication channels. This creates difficulties in coordinating requests, tracking progress, and managing communication between the different parties.\n\nEngineering Consulting aims to address these challenges through a centralized platform that provides dedicated interfaces for clients, engineers, and administrators, helping organize their interactions and streamline the overall workflow.',
    problemAr:
      'قد تكون إدارة مشاريع تشطيب العقارات وطلبات الاستشارات الهندسية صعبة عندما يعتمد العملاء والمهندسون والإدارة على قنوات تواصل متفرقة، مما يخلق صعوبات في تنسيق الطلبات وتتبع التقدم وإدارة التواصل بين الأطراف المختلفة.\n\nتهدف منصة Engineering Consulting إلى معالجة هذه التحديات عبر منصة مركزية توفر واجهات مخصصة للعملاء والمهندسين والإدارة لتنظيم التفاعلات وتبسيط سير العمل بالكامل.',
    solution:
      'Built with Flutter and Dart using Clean Architecture and the Repository Pattern in a modular structure, with role-based experiences for clients, engineers, and admins. The app communicates with the backend through REST API integration.',
    solutionAr:
      'تم البناء باستخدام Flutter و Dart اعتماداً على Clean Architecture ونمط Repository Pattern في بنية معيارية (Modular)، مع تجارب مبنية على الأدوار للعملاء والمهندسين والإدارة، ويتواصل التطبيق مع الخادم عبر REST API.',
    architectureNote:
      'Built with Flutter and Dart using Clean Architecture and the Repository Pattern in a modular structure, with role-based experiences for clients, engineers, and admins. The app communicates with the backend through REST API integration.',
    architectureNoteAr:
      'تم البناء باستخدام Flutter و Dart اعتماداً على Clean Architecture ونمط Repository Pattern في بنية معيارية (Modular)، مع تجارب مبنية على الأدوار للعملاء والمهندسين والإدارة، ويتواصل التطبيق مع الخادم عبر REST API.',
    keyFeatures: [
      'Client: browse offers and pick a location on a map.',
      'Engineer: view statistics and earnings, accept, postpone, or reject requests, review request details, and submit inspection reports.',
      'Admin: request statistics, manage engineers, clients, requests, areas, and supervisors, and assign an engineer to a request.',
      'Shared: sign-in and account creation as a user or service provider.',
    ],
    keyFeaturesAr: [
      'العميل (Client): تصفح العروض وتحديد الموقع على الخريطة.',
      'المهندس (Engineer): عرض الإحصائيات والأرباح، قبول أو تأجيل أو رفض الطلبات، مراجعة تفاصيل الطلب، وتقديم تقارير المعاينة.',
      'الإدارة (Admin): إحصائيات الطلبات، إدارة المهندسين والعملاء والطلبات والمناطق والمشرفين، وتعيين مهندس للطلب.',
      'مشترك (Shared): تسجيل الدخول وإنشاء حساب كمستخدم أو كمقدم خدمة.',
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Clean Architecture',
      'Repository Pattern',
      'REST API',
      'Google Maps',
    ],
    links: {},
    isMobileApp: true,
  },
  {
    slug: 'flosy',
    title: 'Flosy (فلوسي)',
    titleAr: 'فلوسي (Flosy)',
    subtitle: "Gam'eya, Personal Debts, Installments & Daily Expenses Manager",
    subtitleAr: 'مدير الجمعيات والديون الشخصية والأقساط والمصروفات اليومية',
    category: 'Fintech · Offline-First',
    categoryAr: 'تطبيق مالي · بدون إنترنت',
    accentColor: 'teal',
    imagesFolder: 'flosy',
    engineeringHighlights: [
      'Feature-First MVVM',
      'Encrypted Hive (AES-256)',
      '100% Offline-First RTL',
      'Biometric + PIN Lock',
    ],
    engineeringHighlightsAr: [
      'معمارية Feature-First MVVM',
      'تشفير Hive بمفتاح AES-256',
      'يعمل 100% بدون إنترنت · RTL',
      'قفل بالبصمة ورمز PIN',
    ],
    shortDescription:
      "100% Arabic offline-first Fintech app managing rotating savings (Gam'eya), personal debts, installments, and daily expenses with AES-256 encrypted Hive storage.",
    shortDescriptionAr:
      'تطبيق مالي عربي 100% يعمل بدون إنترنت لإدارة الجمعيات والديون الشخصية والأقساط والمصروفات اليومية مع تشفير محلي AES-256 عبر Hive.',
    overview:
      "Flosy (فلوسي) is a 100% Arabic (RTL) offline-first personal finance mobile app crafted with Material 3 (Light & Dark themes) in a clean Deep Emerald Teal Fintech aesthetic (#0F766E & #14B8A6) and Cairo typography. It unifies rotating savings clubs (Gam'eya), personal debts, monthly installments, daily cash expenses, and financial analytics into a single encrypted on-device ledger with zero backend dependency.",
    overviewAr:
      'فلوسي (Flosy) هو تطبيق مالي شخصي عربي 100% (RTL) يعمل بالكامل بدون إنترنت، مصمم بـ Material 3 (الوضع الفاتح والداكن) وبواجهة Fintech أنيقة باللون الأخضر الزمردي (#0F766E و #14B8A6) وخط Cairo. يجمع التطبيق إدارة الجمعيات، والديون الشخصية، والأقساط الشهرية، والمصروفات اليومية، والتحليلات المالية في سجل واحد مشفّر محلياً على الجهاز دون أي اعتماد على خادم خارجي.',
    role: 'Sole Flutter Developer & Architect\n\nDesigned and engineered the complete application end-to-end using strict Feature-First MVVM, BLoC/Cubit state management, AES-256 encrypted Hive persistence, custom financial calculation logic (half-share Gam\'eya slots, net person-grouped debts, installment auto-progress), Arabic PDF reporting, local biometric/PIN security, and scheduled due-date notifications.',
    roleAr:
      'مطور ومعماري التطبيق بالكامل (Flutter)\n\nتصميم وتطوير التطبيق بالكامل باستخدام معمارية Feature-First MVVM وإدارة الحالة بـ BLoC/Cubit، مع تشفير قاعدة بيانات Hive بمفتاح AES-256، ومنطق مالي متكامل (توزيع أنصبة الجمعيات 0.5 / 1 / 2، صافي الديون لكل شخص، وتتبع الأقساط)، وتوليد تقارير PDF عربية، والحماية بالبصمة، وإشعارات المواعيد المجدولة.',
    problem:
      'In many households and communities, tracking rotating savings clubs ("Gam\'eya"), personal loans/debts, monthly installments, and daily cash expenses still relies on scattered paper ledgers or chat messages—leading to forgotten due dates, calculation errors, and privacy concerns.\n\nFlosy replaces paper notebooks with a fast, 100% offline-first, privacy-focused mobile app where all financial records remain strictly on the user’s device.',
    problemAr:
      'في كثير من الأسر والمجتمعات، لا يزال تتبع الجمعيات، والديون الشخصية، والأقساط الشهرية، والمصروفات النقدية اليومية يعتمد على دفاتر ورقية متفرقة أو رسائل محادثة، مما يسبب نسيان مواعيد السداد وأخطاء الحسابات ومخاوف الخصوصية.\n\nيستبدل تطبيق فلوسي الدفاتر الورقية بتطبيق سريع يركز على الخصوصية ويعمل 100% بدون إنترنت مع بقاء كافة السجلات المالية مشفرة بالكامل على جهاز المستخدم.',
    solution:
      'Engineered with strict Feature-First MVVM, BLoC/Cubit (flutter_bloc + equatable), get_it dependency injection, and go_router (StatefulShellRoute persistent 5-tab navigation + AppBar routes for Analytics & Settings). Local persistence runs on Hive encrypted with HiveAesCipher (256-bit AES key stored via flutter_secure_storage) and code-generated TypeAdapters, paired with fl_chart visualizations, Arabic PDF export, JSON backup/restore, local_auth biometric/PIN security, scheduled notifications, and one-tap WhatsApp reminders.',
    solutionAr:
      'تم بناء التطبيق بمعمارية Feature-First MVVM مع BLoC/Cubit و get_it لحقن التبعيات و go_router (شريط تنقل سفلي ثابت من 5 تبويبات عبر StatefulShellRoute مع مسارات منفصلة للتحليلات والإعدادات). تعتمد البيانات المحلية على Hive المشفر عبر HiveAesCipher (مفتاح AES-256 محفوظ في flutter_secure_storage) مع رسوم fl_chart البيانية، وتقارير PDF عربية، والنسخ الاحتياطي JSON، وقفل البصمة وPIN، والتنبيهات المجدولة، وتذكيرات واتساب.',
    architectureNote:
      'Strict Feature-First MVVM architecture separating UI Views, Cubit/BLoC ViewModels, and encrypted Hive Repositories via get_it. Secured with 256-bit HiveAesCipher + flutter_secure_storage, routed via go_router StatefulShellRoute, and equipped with fl_chart analytics, Arabic PDF generation (pdf + printing), JSON Backup/Restore (share_plus + file_picker), local_auth, flutter_local_notifications + timezone, url_launcher, and local receipt attachments (image_picker + path_provider).',
    architectureNoteAr:
      'معمارية Feature-First MVVM صارمة تفصل واجهات العرض عن Cubit/BLoC ومستودعات Hive المشفرة عبر get_it. مؤمّن بتشفير HiveAesCipher 256-bit و flutter_secure_storage، مع تنقل go_router StatefulShellRoute، ورسوم fl_chart، وتقارير PDF عربية، ونسخ احتياطي JSON، وقفل البصمة وPIN، وإشعارات مجدولة، وتذكيرات واتساب، ومرفقات الإيصالات المحلية.',
    keyFeatures: [
      'Executive Dashboard: Real-time summary cards for Receivables ("ليك"), Payables ("عليك"), Current Month Obligations, Today\'s Expenses, 7-day "Due Soon" feed, and a Quick-Action bottom sheet',
      'Daily Expenses Tracker: Sub-10-second quick-entry sheet (autofocused numeric input, 8 color-coded categories, Today/Yesterday chips, last-used payment method), category progress breakdown, filters, tap-to-edit, and swipe-to-delete with Undo',
      'Gam\'eya (Rotating Savings) Manager: Organizer & Participant modes, horizontal month strip, half-share (0.5 / 1.0 / 2.0) slot validation, partial payment badges, turn swapping, receipt previews, WhatsApp reminders, and Arabic PDF report export',
      'Personal Debts Ledger: Person-grouped net balances, search by name/phone, status filters (All / Lent / Borrowed / Settled), chronological transaction timeline with local receipt images, and soft-delete archiving for active obligations',
      'Installments Tracker: Automated remaining balance and progress tracking with a monthly checklist that cancels scheduled reminders once paid',
      'Financial Analytics: 6-month projected obligations stacked bar chart (Gam\'eya + Installments) and portfolio breakdown pie chart via fl_chart, accessible from the AppBar',
      'Privacy, Security & Backup: Biometric/4-digit PIN lock screen (local_auth), customizable WhatsApp reminder templates, scheduled due-date notifications, multi-currency support, and full encrypted JSON backup & restore',
    ],
    keyFeaturesAr: [
      'لوحة تحكم تنفيذية: بطاقات فورية لإجمالي المستحقات ("ليك") والديون ("عليك") والتزامات الشهر الحالي ومصروفات اليوم وقائمة المستحق خلال 7 أيام وقائمة إضافة سريعة',
      'تتبع المصروفات اليومية: إدخال سريع في أقل من 10 ثوانٍ (إدخال رقمي تلقائي، 8 فئات ملونة، اختصارات اليوم/أمس، حفظ آخر وسيلة دفع)، توزيع حسب الفئة، فلاتر زمنية وفئوية، وتعديل بالضغط أو حذف بالسحب مع تراجع',
      'إدارة الجمعيات (Gam\'eya): وضع المنظم والمشترك، شريط أشهر أفقي، التحقق من أنصبة 0.5 / 1.0 / 2.0، شارات السداد الجزئي، تبديل الأدوار، معاينة الإيصالات، تذكيرات واتساب، وتصدير تقارير PDF عربية',
      'دفتر الديون الشخصية: تجميع صافي الرصيد لكل شخص، بحث بالاسم أو الهاتف، فلاتر الحالة (الكل / ليك / عليك / مسدد)، سجل زمني للحركات مع صور الإيصالات المحلية، وأرشفة ذكية لجهات الاتصال ذات الالتزامات النشطة',
      'متابعة الأقساط: حساب تلقائي للمتبقي ونسبة الإنجاز مع قائمة شهرية تلغي الإشعارات المجدولة تلقائياً عند السداد',
      'التحليلات المالية: رسم بياني شريطي مكدس للالتزامات المتوقعة لـ 6 أشهر (جمعيات + أقساط) ورسم دائري لتوزيع المحفظة عبر fl_chart',
      'الخصوصية والأمان والنسخ الاحتياطي: شاشة قفل بالبصمة أو رمز PIN من 4 أرقام، قوالب رسائل واتساب قابلة للتخصيص، تنبيهات مواعيد الاستحقاق، دعم عملات متعددة، وتصدير/استعادة نسخة احتياطية JSON كاملة',
    ],
    technologies: [
      'Flutter',
      'Dart',
      'MVVM',
      'BLoC / Cubit',
      'Hive (AES-256)',
      'Secure Storage',
      'GoRouter',
      'get_it',
      'fl_chart',
      'Arabic PDF',
      'Biometric Auth',
      'Local Notifications',
      'RTL / Localization',
    ],
    links: {
      github: 'https://github.com/ENGMohamedAbdo-55/Fosy-App',
    },
    isMobileApp: true,
  },
  {
    slug: 'hive-schema-guard',
    title: 'Hive Schema Guard',
    titleAr: 'Hive Schema Guard (إضافة VS Code)',
    subtitle:
      'Static analyzer, interactive Schema Map, 1-click Quick Fixes, and Git HEAD breaking-change guard for Flutter & Dart apps using Hive / hive_ce.',
    subtitleAr:
      'محلل ثابت وخريطة مخطط تفاعلية وإصلاحات سريعة بنقرة واحدة وحارس تغييرات Git HEAD لتطبيقات Flutter و Dart المعتمدة على Hive / hive_ce.',
    category: 'Developer Tool · VS Code Extension',
    categoryAr: 'أداة مطورين · إضافة VS Code',
    imagesFolder: 'hive-schema-guard',
    customPreview: 'vscode-hive-guard',
    accentColor: 'cyan',
    publishedBadge: 'Published on VS Code Marketplace',
    publishedBadgeAr: 'منشورة على VS Code Marketplace',
    extensionMeta: {
      id: '30208191201951.hive-schema-guard',
      version: 'v0.1.0',
      license: 'MIT License',
      previewAssetPath: 'resources/preview.png',
      iconAssetPath: 'resources/icon.png',
    },
    engineeringHighlights: [
      'TypeScript (Strict Mode)',
      'Zero Runtime Dependencies',
      '300ms Debounced Analysis',
      'Git HEAD Breaking-Change Guard',
    ],
    engineeringHighlightsAr: [
      'TypeScript (Strict Mode)',
      'بدون أي اعتماديات تشغيل خارجية',
      'تحليل حي خلال 300ms',
      'حارس تغييرات Git HEAD',
    ],
    shortDescription:
      'Published VS Code extension preventing HiveError crashes and local DB corruption with real-time typeId/HiveField conflict detection, Git HEAD guards, and 1-click Quick Fixes.',
    shortDescriptionAr:
      'إضافة VS Code منشورة تمنع أعطال HiveError وتلف قاعدة البيانات المحلية عبر كشف تعارضات typeId و HiveField فورياً وحماية تغييرات Git HEAD والإصلاح بنقرة واحدة.',
    overview:
      'Hive Schema Guard is a published Visual Studio Code extension for the Flutter & Dart ecosystem supporting Hive and hive_ce. It provides real-time static analysis, an interactive "Hive Schema Map" sidebar explorer, 1-click Quick Fixes, and a Git HEAD breaking-change guard—engineered in strict TypeScript with a custom offset-preserving Dart static parser and zero external runtime dependencies.',
    overviewAr:
      'Hive Schema Guard هي إضافة منشورة لـ Visual Studio Code مخصصة لمنظومة Flutter و Dart ومكتبات Hive و hive_ce. توفر تحليلاً ثابتاً فورياً، ومستكشف "Hive Schema Map" تفاعلي في الشريط الجانبي، وإصلاحات سريعة بنقرة واحدة، وحارس تغييرات كاسرة مقارنة بـ Git HEAD—ومبنية بـ TypeScript الصارم مع محلل Dart مخصص يحافظ على المواقع بدون أي اعتماديات تشغيل خارجية.',
    role: 'Creator & Maintainer\n\nArchitected and published the complete VS Code extension—building the custom offset-preserving Dart static parser (zero external runtime dependencies), diagnostic & CodeAction Quick Fix providers, TreeDataProvider sidebar explorer, Git CLI HEAD diffing, and Marketplace release.',
    roleAr:
      'المبتكر والمطور الرئيسي\n\nتصميم وبناء ونشر إضافة VS Code بالكامل—بما في ذلك محلل Dart الثابت المخصص بدون اعتماديات خارجية، ومزود التشخيصات والإصلاحات السريعة، ومستكشف الشريط الجانبي التفاعلي، وفحص فروقات Git HEAD، والنشر على المتجر.',
    problem:
      'In offline-first Flutter and Dart apps using Hive or hive_ce, subtle schema mistakes—such as typeId collisions across files, out-of-range typeIds, duplicate @HiveField indices, unregistered adapters, or breaking edits to committed fields—do not fail at Dart compile time. Instead, they cause runtime HiveError crashes or silent local database corruption on user devices.',
    problemAr:
      'في تطبيقات Flutter و Dart المعتمدة على Hive أو hive_ce، قد تؤدي أخطاء المخطط الدقيقة—مثل تكرار typeId عبر الملفات، أو القيم خارج النطاق، أو تكرار فهارس @HiveField، أو نسيان تسجيل المحولات، أو تعديلات كاسرة لحقول محفوظة مسبقاً—إلى أعطال HiveError أثناء التشغيل أو تلف صامت لقاعدة البيانات المحلية دون أن يكتشفها مترجم Dart.',
    solution:
      'Built a fast, zero-dependency static analyzer inside VS Code using a custom offset-preserving Dart parser in strict TypeScript and Git CLI integration (git show HEAD). Every 300ms on file edits, it scans the workspace for schema conflicts and breaking changes against HEAD, surfaces actionable diagnostics with 1-click Quick Fixes, and renders a navigable Hive Schema Map directly in the VS Code sidebar.',
    solutionAr:
      'تم بناء محلل ثابت فائق السرعة داخل VS Code باستخدام محلل Dart مخصص بـ TypeScript الصارم وتكامل مع Git CLI (git show HEAD) دون أي اعتماديات تشغيل خارجية. يقوم بفحص مساحة العمل خلال 300ms لاكتشاف التعارضات والتعديلات الكاسرة مقارنة بـ HEAD، مع توفير إصلاحات سريعة بنقرة واحدة وخريطة تفاعلية لجميع نماذج وحقول Hive.',
    architectureNote:
      'Engineered in strict TypeScript using the VS Code Extension API, a custom offset-preserving Dart static parser (zero external runtime dependencies), and Git CLI integration (git show HEAD). Supports 300ms debounced live scanning plus configurable enableGitDiffCheck, checkUnregisteredAdapters, and excludePatterns settings.',
    architectureNoteAr:
      'مبنية بـ TypeScript (Strict Mode) باستخدام VS Code Extension API ومحلل Dart ثابت مخصص يحافظ على الإزاحات النصية (بدون اعتماديات تشغيل خارجية) وتكامل Git CLI (git show HEAD)، مع فحص مباشر بتأخير 300ms وإعدادات قابلة للتخصيص مثل enableGitDiffCheck و checkUnregisteredAdapters و excludePatterns.',
    keyFeatures: [
      'Real-Time Conflict Detection: Flags out-of-range typeIds (outside 0..223), duplicate typeIds across the workspace, duplicate @HiveField indices inside classes/enums, and missing Hive.registerAdapter(...) calls in lib/',
      'Git HEAD Breaking-Change Guard: Compares modified Dart models against Git HEAD (git show HEAD) and warns when committed @HiveField indices are removed, renamed, or change type',
      '1-Click Quick Fixes: Automatically replaces conflicting/invalid typeIds with the next available ID (0..223) and reassigns duplicate @HiveField indices to the smallest unused index',
      'Interactive Sidebar Explorer ("Hive Schema Map"): Displays the next available typeId (click to copy), total models & error counts, and expandable @HiveType models/fields sorted by typeId with click-to-jump code navigation',
      'Configurable & Live Analysis: Supports 300ms debounced live scanning along with enableGitDiffCheck, checkUnregisteredAdapters, and excludePatterns settings',
    ],
    keyFeaturesAr: [
      'اكتشاف التعارضات فورياً: رصد قيم typeId خارج النطاق (0..223)، وتكرار typeId عبر المشروع، وتكرار فهارس @HiveField داخل الكلاسات والـ enums، واستدعاءات Hive.registerAdapter(...) المفقودة داخل lib/',
      'حارس التغييرات الكاسرة مقارنة بـ Git HEAD: مقارنة نماذج Dart المعدلة مع Git HEAD (git show HEAD) والتنبيه عند حذف أو إعادة تسمية أو تغيير نوع حقل @HiveField محفوظ مسبقاً',
      'إصلاحات سريعة بنقرة واحدة: استبدال قيم typeId المتعارضة أو غير الصالحة بأقرب رقم متاح (0..223) وإعادة ترقيم فهارس @HiveField المكررة لأصغر فهرس غير مستخدم',
      'مستكشف الشريط الجانبي التفاعلي ("Hive Schema Map"): يعرض أقرب typeId متاح (نسخ بنقرة)، وإجمالي النماذج والأخطاء، وشجرة قابلة للتوسيع لنماذج @HiveType مرتبة حسب typeId مع الانتقال المباشر للكود',
      'تحليل مباشر وإعدادات مرنة: فحص تلقائي بتأخير 300ms مع إعدادات enableGitDiffCheck و checkUnregisteredAdapters و excludePatterns',
    ],
    technologies: [
      'TypeScript',
      'VS Code Extension API',
      'Dart Static Parser',
      'Git CLI',
      'Hive',
      'Flutter',
    ],
    links: {
      vsCodeMarketplace:
        'https://marketplace.visualstudio.com/items?itemName=30208191201951.hive-schema-guard',
      github: 'https://github.com/ENGMohamedAbdo-55/hive-schema-guard-extension',
    },
    isMobileApp: false,
  },
  {
    slug: 'green-cycle',
    title: 'Green Cycle App',
    titleAr: 'تطبيق Green Cycle (إعادة التدوير)',
    subtitle: 'Eco-Friendly Recycling Marketplace (Graduation Project — Grade: Excellent)',
    subtitleAr: 'سوق إعادة التدوير الصديق للبيئة (مشروع التخرج — تقدير امتياز)',
    category: 'Mobile App · Graduation',
    categoryAr: 'مشروع تخرج · امتياز',
    customPreview: 'emerald-recycle',
    shortDescription:
      'Eco-friendly recycling marketplace connecting buyers and sellers with Google Maps discovery and Firebase real-time chat.',
    shortDescriptionAr:
      'منصة لإعادة التدوير تربط البائعين والمشترين مع تحديد نقاط التجميع على خرائط جوجل ومحادثات فورية عبر Firebase.',
    overview:
      'Recycling platform connecting eco-conscious buyers and sellers to trade recyclable materials with real-time communication and location-based discovery.',
    overviewAr:
      'منصة لإعادة التدوير تربط المشترين والبائعين المهتمين بالبيئة لتداول المواد القابلة لإعادة التدوير مع تواصل فوري واكتشاف حسب الموقع الجغرافي.',
    role: 'Graduation Project Team — Achieved Grade: Excellent (M.E.T Computer Science, 2024).',
    roleAr: 'فريق مشروع التخرج — حاصل على تقدير امتياز (علوم الحاسب M.E.T، 2024).',
    keyFeatures: [
      'Google Maps integration for locating nearby recycling exchange points and users',
      'Real-time chat between buyers and sellers',
      'Eco-friendly listing and trading workflow',
    ],
    keyFeaturesAr: [
      'تكامل خرائط جوجل لتحديد نقاط تبادل المواد القابلة للتدوير والمستخدمين القريبين',
      'محادثات فورية (Real-time Chat) بين المشترين والبائعين',
      'تدفق سهل لإضافة العروض وتداول المواد القابلة لإعادة التدوير',
    ],
    technologies: ['Flutter', 'Dart', 'Google Maps', 'Firebase', 'Real-Time Chat'],
    links: {
      github: 'https://github.com/ENGMohamedAbdo-55/Green-Cycle-App',
    },
    isMobileApp: true,
  },
  {
    slug: 'rawanella-web',
    title: 'Rawanella Web',
    titleAr: 'منصة Rawanella Web (الكويت)',
    subtitle: 'University Student Services & Book Marketplace (Kuwait)',
    subtitleAr: 'خدمات طلاب الجامعات ومتجر الكتب (الكويت)',
    category: 'Flutter Web',
    categoryAr: 'منصة ويب جامعية',
    customPreview: 'indigo-dashboard',
    shortDescription:
      'Flutter Web platform built for universities in Kuwait offering digital student portals, book marketplace, and admin dashboards.',
    shortDescriptionAr:
      'منصة Flutter Web لجامعات في الكويت توفر بوابات خدمات الطلاب ومتجراً للكتب ولوحات تحكم إدارية.',
    overview:
      'Flutter Web platform built for universities in Kuwait, providing digital student services, book sales, and administrative dashboards.',
    overviewAr:
      'منصة Flutter Web مصممة للجامعات في دولة الكويت، تقدم خدمات طلابية رقمية وبيع الكتب الدراسية ولوحات تحكم إدارية متكاملة.',
    keyFeatures: [
      'Student service portals tailored for university workflows',
      'Online book catalog and purchasing flow',
      'Administrative dashboards for managing content, orders, and students',
    ],
    keyFeaturesAr: [
      'بوابات خدمات طلابية مصممة لاحتياجات الجامعات',
      'كتالوج كتب إلكتروني وتدفق شراء سلس',
      'لوحات تحكم إدارية لإدارة المحتوى والطلبات والطلاب',
    ],
    technologies: ['Flutter Web', 'Dart', 'Responsive UI', 'Admin Dashboard'],
    links: {},
    isMobileApp: false,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infosas',
    role: 'Flutter Developer',
    roleAr: 'مطور Flutter',
    company: 'Infosas',
    companyAr: 'Infosas',
    location: 'Mansoura, Egypt',
    locationAr: 'المنصورة، مصر',
    period: 'April 2024 – Present',
    periodAr: 'أبريل 2024 – حتى الآن',
    highlights: [
      {
        text: 'Developed and maintained Infosas-HR, implementing Cubit and the Interface Segregation Principle to decouple HR services and support employee leave and attendance workflows.',
        textAr:
          'تطوير وصيانة تطبيق Infosas-HR باستخدام Cubit ومبدأ فصل الواجهات (ISP) لفصل خدمات الموارد البشرية ودعم إجازات وحضور الموظفين.',
      },
      {
        text: 'Engineered Infosas-Sales, a B2B sales and accounting application featuring offline invoice issuance (cached locally in Hive and uploaded online once connected), local stock validation, voucher management, and Bluetooth thermal printing for PDF invoices.',
        textAr:
          'هندسة تطبيق Infosas-Sales للمبيعات الميدانية والمحاسبة مع ميزة إصدار الفواتير في وضع عدم الاتصال (تُخزن مؤقتاً في Hive وتُرفع أونلاين عند الاتصال بالإنترنت) والتحقق المحلي من المخزون وإدارة السندات والطباعة الحرارية لفواتير PDF.',
      },
      {
        text: 'Built a responsive corporate Flutter Web platform, Asallah Tech, integrating Google Tag Manager (GTM) for event tracking and automated Google Sheets form submissions.',
        textAr:
          'بناء منصة ويب مؤسسية متجاوبة (Asallah Tech) بـ Flutter Web مع دمج Google Tag Manager لتتبع الأحداث وإرسال النماذج تلقائياً إلى Google Sheets.',
      },
      {
        text: 'Improved data-loading performance by 30% through optimized Hive caching strategies and integrated 50+ RESTful APIs using Dio.',
        textAr:
          'تحسين أداء تحميل البيانات بنسبة 30% عبر استراتيجيات تخزين مؤقت محسنة بـ Hive ودمج أكثر من 50 واجهة RESTful API باستخدام Dio.',
        metric: '30% faster · 50+ APIs',
      },
      {
        text: 'Implemented Firebase Authentication, local data storage, and cross-platform releases to Google Play, the App Store, and the web through CI/CD pipelines using Git.',
        textAr:
          'تنفيذ مصادقة Firebase والتخزين المحلي وإطلاق الإصدارات عبر المنصات إلى Google Play وApp Store والويب عبر مسارات CI/CD باستخدام Git.',
      },
    ],
  },
  {
    id: 'freelance',
    role: 'Freelance Flutter Developer',
    roleAr: 'مطور Flutter مستقل (Freelance)',
    company: 'Self-Employed / Freelance',
    companyAr: 'عمل حر (Freelance)',
    location: 'Remote · Egypt',
    locationAr: 'عن بُعد · مصر',
    period: '2023 – Present',
    periodAr: '2023 – حتى الآن',
    highlights: [
      {
        text: "Engineered Flosy (فلوسي), a 100% Arabic (RTL) offline-first personal finance Flutter app for Gam'eya, personal debts, installments, and daily expenses using strict Feature-First MVVM, BLoC/Cubit, get_it, GoRouter, and AES-256 encrypted Hive storage.",
        textAr:
          'هندسة وتطوير تطبيق فلوسي (Flosy)، وهو تطبيق مالي شخصي عربي 100% (RTL) يعمل بدون إنترنت لإدارة الجمعيات والديون والأقساط والمصروفات اليومية باستخدام Feature-First MVVM و BLoC/Cubit و get_it و GoRouter وتشفير Hive بمفتاح AES-256.',
        metric: 'AES-256 · Offline-First',
      },
      {
        text: 'Implemented fl_chart analytics, Arabic PDF report exports, encrypted JSON backup/restore, biometric & 4-digit PIN lock (local_auth), scheduled due-date notifications, and WhatsApp reminder templates.',
        textAr:
          'تنفيذ تحليلات fl_chart البيانية، وتصدير تقارير PDF عربية، والنسخ الاحتياطي والاستعادة بصيغة JSON، وقفل البصمة ورمز PIN، وتنبيهات مواعيد الاستحقاق المجدولة، وقوالب تذكير واتساب.',
      },
    ],
  },
  {
    id: 'na3ml',
    role: 'Hackathon Team Lead (Project-Based)',
    roleAr: 'قائد فريق الهاكاثون (قائم على المشاريع)',
    company: 'Na3ml Hackathon',
    companyAr: 'هاكاثون نعمل (Na3ml)',
    location: 'Mansoura, Egypt',
    locationAr: 'المنصورة، مصر',
    period: 'Jan 2024 – Nov 2024',
    periodAr: 'يناير 2024 – نوفمبر 2024',
    highlights: [
      {
        text: 'Led a 5-member Flutter team to deliver a functional Home Services App MVP with 20+ screens within a one-month sprint.',
        textAr:
          'قيادة فريق Flutter مكون من 5 مطورين لتسليم نموذج أولي متكامل لتطبيق خدمات منزلية بأكثر من 20 شاشة خلال سبرينت مدته شهر واحد.',
        metric: '5 devs · 20+ screens',
      },
      {
        text: 'Designed the app architecture and modular, reusable UI components; managed state using BLoC and conducted code reviews.',
        textAr:
          'تصميم معمارية التطبيق ومكونات واجهة مستخدم معيارية قابلة لإعادة الاستخدام، وإدارة الحالة بـ BLoC وإجراء مراجعات الكود.',
      },
    ],
  },
  {
    id: 'roqay',
    role: 'Flutter Developer Trainee',
    roleAr: 'متدرب تطوير Flutter',
    company: 'Roqay',
    companyAr: 'شركة رقي (Roqay)',
    location: 'Mansoura, Egypt',
    locationAr: 'المنصورة، مصر',
    period: 'July 2023 – October 2023',
    periodAr: 'يوليو 2023 – أكتوبر 2023',
    highlights: [
      {
        text: 'Developed multiple Flutter applications, including an E-commerce app with a dedicated admin panel, focusing on responsive UI and state management.',
        textAr:
          'تطوير عدة تطبيقات Flutter من بينها تطبيق تجارة إلكترونية مع لوحة تحكم مخصصة بالتركيز على الواجهات المتجاوبة وإدارة الحالة.',
      },
      {
        text: 'Implemented user authentication, local storage, and dynamic deep links; performed unit testing and debugging.',
        textAr:
          'تنفيذ مصادقة المستخدمين والتخزين المحلي والروابط العميقة الديناميكية مع إجراء اختبارات الوحدة وتصحيح الأخطاء.',
      },
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Computer Science',
  degreeAr: 'بكالوريوس علوم الحاسب',
  institution: 'Misr Higher Institute of Commerce and Computers (M.E.T)',
  institutionAr: 'معهد مصر العالي للتجارة والحاسبات (M.E.T)',
  period: '2020 – 2024',
  grade: 'Graduation Project Grade: Excellent',
  gradeAr: 'تقدير مشروع التخرج: امتياز',
  languages: [
    { name: 'Arabic', nameAr: 'العربية', level: 'Native', levelAr: 'اللغة الأم' },
    { name: 'English', nameAr: 'الإنجليزية', level: 'Fluent', levelAr: 'طلاقة' },
  ],
};

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'clean-arch',
    title: 'Deep Dive into Clean Architecture',
    titleAr: 'التعمق في Clean Architecture',
    issuer: 'Udemy',
    issuerAr: 'يوديمي (Udemy)',
    category: 'Architecture',
    categoryAr: 'معمارية البرمجيات',
    badgeText: 'UDEMY',
    accent: 'purple',
  },
  {
    id: 'bloc-mvvm',
    title: 'Flutter Advanced: BLoC & MVVM Pattern',
    titleAr: 'فلاتر المتقدم: BLoC ونمط MVVM',
    issuer: 'Udemy',
    issuerAr: 'يوديمي (Udemy)',
    category: 'State Management',
    categoryAr: 'إدارة الحالة',
    badgeText: 'UDEMY',
    accent: 'indigo',
  },
  {
    id: 'responsive-ui',
    title: 'Mastering Responsive & Adaptive UI',
    titleAr: 'إتقان الواجهات المتجاوبة والمتكيفة',
    issuer: 'Udemy',
    issuerAr: 'يوديمي (Udemy)',
    category: 'UI / UX',
    categoryAr: 'واجهات المستخدم',
    badgeText: 'UDEMY',
    accent: 'cyan',
  },
  {
    id: 'payment-integration',
    title: 'Flutter Payment Integration (Stripe, PayPal)',
    titleAr: 'تكامل الدفع الإلكتروني في Flutter (Stripe و PayPal)',
    issuer: 'Udemy',
    issuerAr: 'يوديمي (Udemy)',
    category: 'Payments',
    categoryAr: 'بوابات الدفع',
    badgeText: 'UDEMY',
    accent: 'purple',
  },
  {
    id: 'google-maps',
    title: 'Google Maps Integration in Flutter',
    titleAr: 'تكامل خرائط جوجل في Flutter',
    issuer: 'Udemy',
    issuerAr: 'يوديمي (Udemy)',
    category: 'Location & Maps',
    categoryAr: 'الخرائط والموقع',
    badgeText: 'UDEMY',
    accent: 'indigo',
  },
  {
    id: 'bsc-cs',
    title: 'Bachelor of Computer Science (Graduation Project: Excellent)',
    titleAr: 'بكالوريوس علوم الحاسب (مشروع التخرج: امتياز)',
    issuer: 'M.E.T (2020–2024)',
    issuerAr: 'معهد مصر العالي M.E.T (2020–2024)',
    category: 'Academic Degree',
    categoryAr: 'درجة جامعية',
    badgeText: 'B.SC.',
    year: '2020–2024',
    accent: 'emerald',
  },
];

export const TECH_STACK: TechStackItem[] = [
  { name: 'Flutter', category: 'Core', iconKey: 'flutter', color: '#38BDF8' },
  { name: 'Dart', category: 'Core', iconKey: 'dart', color: '#22D3EE' },
  { name: 'TypeScript', category: 'Core', iconKey: 'typescript', color: '#3178C6' },
  { name: 'Java (Basic)', category: 'Core', iconKey: 'java', color: '#FB923C' },
  { name: 'BLoC', category: 'State & Arch', iconKey: 'bloc', color: '#818CF8' },
  { name: 'Cubit', category: 'State & Arch', iconKey: 'cubit', color: '#A855F7' },
  { name: 'RESTful APIs', category: 'Data & API', iconKey: 'api', color: '#34D399' },
  { name: 'Dio', category: 'Data & API', iconKey: 'dio', color: '#60A5FA' },
  { name: 'Firebase Auth', category: 'Data & API', iconKey: 'firebase', color: '#FBBF24' },
  { name: 'Firebase FCM', category: 'Data & API', iconKey: 'fcm', color: '#F59E0B' },
  { name: 'Google Maps', category: 'Data & API', iconKey: 'googlemaps', color: '#4ADE80' },
  { name: 'Hive', category: 'Data & API', iconKey: 'hive', color: '#FACC15' },
  { name: 'Shared Preferences', category: 'Data & API', iconKey: 'storage', color: '#C084FC' },
  { name: 'Secure Storage', category: 'Data & API', iconKey: 'lock', color: '#F472B6' },
  { name: 'Clean Architecture', category: 'State & Arch', iconKey: 'clean', color: '#A855F7' },
  { name: 'MVVM', category: 'State & Arch', iconKey: 'mvvm', color: '#818CF8' },
  { name: 'Repository Pattern', category: 'State & Arch', iconKey: 'repo', color: '#38BDF8' },
  { name: 'SOLID Principles', category: 'State & Arch', iconKey: 'solid', color: '#E879F9' },
  { name: 'Git', category: 'Tools & QA', iconKey: 'git', color: '#F97316' },
  { name: 'GitHub', category: 'Tools & QA', iconKey: 'github', color: '#E2E8F0' },
  { name: 'CI/CD', category: 'Tools & QA', iconKey: 'cicd', color: '#38BDF8' },
  { name: 'Postman', category: 'Tools & QA', iconKey: 'postman', color: '#FB923C' },
  { name: 'VS Code', category: 'Tools & QA', iconKey: 'vscode', color: '#3B82F6' },
  { name: 'Android Studio', category: 'Tools & QA', iconKey: 'androidstudio', color: '#34D399' },
  { name: 'Responsive UI', category: 'Core', iconKey: 'responsive', color: '#A78BFA' },
  { name: 'RTL / Localization', category: 'Core', iconKey: 'rtl', color: '#2DD4BF' },
  { name: 'Unit & Widget Testing', category: 'Tools & QA', iconKey: 'testing', color: '#4ADE80' },
  { name: 'Google Tag Manager', category: 'Tools & QA', iconKey: 'gtm', color: '#60A5FA' },
];

export const INITIAL_GUESTBOOK_COMMENTS: GuestbookComment[] = [
  {
    id: 'pinned-mohamed',
    name: 'Mohamed Abdel Fattah',
    message:
      'Welcome to my portfolio! Feel free to explore my Flutter mobile & web projects, check out the app screens, or drop a message here.',
    createdAt: 'Pinned · Author',
    pinned: true,
  },
];
