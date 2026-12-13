import type { PortfolioDictionary } from './types';

export const ar: PortfolioDictionary = {
  meta: {
    lang: 'ar',
    dir: 'rtl',
    title: 'سليم مهدي | مهندس برمجيات Flutter (الهواتف والويب)',
    description:
      'مهندس برمجيات متخصص في Flutter لبناء تطبيقات مستقرة الذاكرة، وهيكلة مشاريع Clean Architecture باستخدام BLoC و GetIt، وأنظمة التخزين المحلي، وخطوط GitHub Actions CI/CD للوكالات البرمجية وفرق المنتجات.',
    ogTitle: 'سليم مهدي | مهندس برمجيات Flutter',
    ogDescription:
      'هندسة تطبيقات Flutter بمعايير الإنتاج: إدارة ذاكرة الفيديو دون انهيار، البنية النظيفة، دعم العربية والاتجاهين LTR/RTL، وأتمتة الإطلاق.',
    localeName: 'العربية',
    alternateLocaleName: 'English',
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
  },
  nav: {
    brandName: 'سليم مهدي',
    brandSublabel: 'مهندس Flutter',
    brandMark: 'SM',
    links: [
      { id: 'capabilities', label: 'القدرات', href: '#capabilities' },
      { id: 'work', label: 'دراسات الحالة', href: '#work' },
      { id: 'workflow', label: 'منهجية العمل', href: '#workflow' },
      { id: 'faq', label: 'نموذج التعاون', href: '#faq' },
      { id: 'contact', label: 'التواصل', href: '#contact' },
    ],
    themeToggle: {
      label: 'تبديل المظهر',
      toLight: 'التبديل إلى الوضع الفاتح',
      toDark: 'التبديل إلى الوضع الداكن',
    },
    langToggle: {
      label: 'English',
      shortLabel: 'EN',
      ariaLabel: 'Switch language to English',
      targetHref: '/',
    },
    menuOpenLabel: 'فتح قائمة التنقل',
    menuCloseLabel: 'إغلاق قائمة التنقل',
    primaryCta: 'لنتحدث عن مشروعك',
  },
  hero: {
    availabilityBadge: 'متاح لعقود الوكالات البرمجية وفرص تطوير Flutter',
    eyebrow: 'مهندس برمجيات · متخصص في Flutter (الهواتف والويب)',
    name: 'سليم مهدي',
    role: 'مهندس برمجيات Flutter',
    headline: 'تطوير تطبيقات Flutter بمعايير الإنتاج الفعلية، تحت قيود الأجهزة والشبكات الحقيقية.',
    subheadline:
      'خريج علوم وهندسة البرمجيات وأعمل على تطوير تطبيقات Flutter منذ عام 2022. أركز على استقرار التطبيقات الغنية بالوسائط على أجهزة Android الاقتصادية، وبناء الأنظمة وفق البنية النظيفة (Clean Architecture)، وأتمتة خطوط الفحص والإطلاق للوكالات البرمجية وفرق العمل عن بُعد.',
    primaryCta: 'استعراض المشاريع الرئيسية',
    secondaryCta: 'ابدأ التعاون',
    credentials: [
      { label: 'التخصص', value: 'Flutter (الهواتف والويب)' },
      { label: 'الخبرة', value: 'تطوير Flutter منذ 2022 · نحو عامين بعد التخرج' },
      { label: 'الأنماط المعمارية', value: 'BLoC / Cubit · GetIt · Clean Arch · GetX' },
      { label: 'اللغات', value: 'العربية (لغة أم / RTL) والإنجليزية بطلاقة' },
    ],
    focusStackLabel: 'المجموعة التقنية الأساسية',
    focusStackItems: [
      'Dart 3 / Flutter',
      'BLoC & Cubit',
      'GetIt Scoped DI',
      'Isar / Hive',
      'Dio Interceptors',
      'GitHub Actions CI/CD',
      'Firebase Auth & Crashlytics',
    ],
  },
  positioning: {
    sectionEyebrow: 'لمن أقدم خدماتي',
    sectionTitle: 'جاهز للاندماج في فرق الوكالات البرمجية أو تسليم تطبيقات ثنائية اللغة لعملاء الخليج والمنطقة.',
    sectionIntro:
      'تواجه الفرق التقنية عادةً عائقين يستهلكان وقت التطوير: انهيار التطبيق على أجهزة المستخدمين الفعلية، وتشابك الكود الذي يبطئ إضافة الميزات الجديدة. عملي مصمم لمعالجة هذين التحديين مباشرة.',
    audiences: [
      {
        id: 'agencies',
        tag: 'الجمهور الأساسي · الوكالات البرمجية',
        title: 'دعم هندسي موثوق لتسليم مشاريع العملاء ومعالجة الديون التقنية',
        summary:
          'عندما تحتاج الوكالة إلى مهندس ينضم في منتصف المشروع، أو يعيد هيكلة تطبيق قائم دون تعطيل الإطلاق، فإن الانضباط المعماري أهم من الحلول المؤقتة.',
        outcomes: [
          'تشخيص ومعالجة انهيارات نفاد الذاكرة (OOM) على الهواتف منخفضة المواصفات (مثل أجهزة Android بذاكرة 3GB RAM) مع الحفاظ على سلاسة العرض.',
          'ترقية التطبيقات القائمة تدريجياً عبر Dio Interceptors، وحفظ الرموز في Keychain النظام، والتخزين المحلي دون الحاجة لإعادة كتابة المشروع من الصفر.',
          'رفع طلبات سحب (PRs) نظيفة ومفحوصة آلياً عبر flutter analyze واختبارات BLoC وخطوط GitHub Actions.',
        ],
      },
      {
        id: 'mena-clients',
        tag: 'الجمهور الثانوي · عملاء الخليج والشرق الأوسط والفرق عن بُعد',
        title: 'تطبيقات عربية وإنجليزية متكاملة الاتجاهين وجاهزة للنشر',
        summary:
          'للشركات الناشئة والفرق في الخليج والشرق الأوسط، جودة التطبيق تعني دعماً أصيلاً للغة العربية (RTL)، واستمرارية العمل عند ضعف الاتصال، وتسليماً واضحاً يسهل صيانته لاحقاً.',
        outcomes: [
          'تنفيذ دقيق لتبديل اللغة والاتجاهين (RTL/LTR) أثناء التشغيل مع ضبط الهوامش والمحاذاة المنطقية.',
          'ربط موثوق مع خوادم REST API (مثل Laravel Sanctum) وخدمات Firebase (المصادقة، Crashlytics، وتوزيع نسخ الاختبار).',
          'توثيق تقني واضح لقرارات البنية والاختبارات وفصل نطاقات الجلسة لضمان تسليم سلس لأي فريق لاحق.',
        ],
      },
    ],
  },
  capabilities: {
    sectionEyebrow: 'القدرات الهندسية',
    sectionTitle: 'البنية المعمارية، سلامة الذاكرة، وهندسة الإطلاق.',
    sectionIntro: 'الأنظمة الأساسية التي أصممها وأصلحها وأديرها داخل تطبيقات العملاء.',
    stackLabel: 'الأدوات المعتمدة',
    pillars: [
      {
        id: 'architecture-state',
        code: '01',
        title: 'البنية المعيارية وإدارة التزامن',
        summary:
          'تطبيق Feature-First Clean Architecture لفصل طبقات البيانات والمنطق والواجهة، مع تدفقات BLoC/Cubit ومعالجة الأخطاء الوظيفية عبر Either.',
        highlights: [
          'إدارة حقن التبعيات بنطاق الجلسة عبر GetIt (pushNewScope / popScope) لتنظيف البيانات فور تسجيل الخروج',
          'منع تكرار طلبات التصفح عبر droppable() وتأخير البحث التلقائي 300ms مع إلغاء الطلبات السابقة',
          'تحديث تفاؤلي للواجهة (Optimistic UI) مع التراجع عند الفشل ومزامنة الحالة عبر الشاشات',
        ],
        stackTags: ['flutter_bloc', 'bloc_concurrency', 'get_it', 'dartz', 'equatable'],
      },
      {
        id: 'performance-media',
        code: '02',
        title: 'أنابيب الوسائط وضبط ميزانية الذاكرة',
        summary:
          'إدارة دورة حياة مشغلات الفيديو والصور لتجنب استنزاف مفككات النظام (MediaCodec) وذاكرة الرسوميات أثناء التمرير السريع.',
        highlights: [
          'خدمة VideoService بعدّاد مراجع (Ref-Counted) مع قاعدة "ثلاثة مشغلات كحد أقصى" (Rule of 3)',
          'تصفير مرجع المشغل بعد الإغلاق مع حارس _pendingPause لمنع التشغيل العرضي أثناء التهيئة غير المتزامنة',
          'تحديد أبعاد فك تشفير الصور عبر memCacheWidth / memCacheHeight وفصل مخزن الفيديو عن الصور',
        ],
        stackTags: ['video_player', 'cached_network_image', 'flutter_cache_manager', 'visibility_detector'],
      },
      {
        id: 'offline-security',
        code: '03',
        title: 'العمل دون اتصال وأمن بيانات العميل',
        summary:
          'طبقات تخزين محلية تعرض المحتوى المخزن فوراً وتحدثه في الخلفية عند توفر الشبكة، مع حماية مفاتيح التشفير والرموز.',
        highlights: [
          'نمط العرض الفوري مع التحديث الخلفي (SWR) عبر Isar وتدفق async* دون وميض في القائمة',
          'حفظ الإشارات المرجعية محلياً في Hive مع تمييز أعطال الاتصال عبر OfflineFailure',
          'تخزين رموز الدخول في Keychain النظام (flutter_secure_storage) وتعتيم مفاتيح البيئة عبر envied',
        ],
        stackTags: ['isar', 'hive', 'dio', 'flutter_secure_storage', 'envied'],
      },
      {
        id: 'testing-cicd',
        code: '04',
        title: 'الاختبارات وأتمتة CI/CD',
        summary:
          'فصل مسارات التحقق من الجودة عن توزيع نسخ الاختبار وإصدارات الإنتاج لضمان أمان الأسرار وقابلية تكرار الإطلاق.',
        highlights: [
          'اختبارات الوحدات والمستودعات و Dio و BLoC باستخدام mockito و bloc_test و http_mock_adapter',
          'بوابة تحقق لطلبات السحب تشغل analyze و test دون تعريض أسرار التوقيع والإنتاج',
          'بناء حزم arm64 مع التعتيم (--obfuscate) ورفع رموز التتبع تلقائياً إلى Crashlytics',
        ],
        stackTags: ['bloc_test', 'mockito', 'http_mock_adapter', 'GitHub Actions', 'Crashlytics'],
      },
    ],
  },
  caseStudies: {
    sectionEyebrow: 'دراسات الحالة الرئيسية',
    sectionTitle: 'نظامين متكاملين في Flutter موثقين حتى مستوى الخدمات والاختبارات.',
    sectionIntro:
      'تستند كل دراسة حالة أدناه إلى الشيفرة الفعلية في المستودع: المشكلة التقنية المحددة، الآلية الهندسية المبنية لحلها، والنتائج المتحققة.',
    labels: {
      role: 'الدور',
      scope: 'نطاق المشروع',
      stack: 'التقنيات الموثقة',
      viewRepo: 'استعراض المستودع على GitHub',
      overviewTab: 'نظرة عامة والمؤشرات',
      architectureTab: 'التفصيل المعماري',
      mediaTab: 'العروض واللقطات',
      problemLabel: 'التحدي',
      mechanismLabel: 'التنفيذ الهندسي',
      outcomeLabel: 'النتيجة',
      symbolsLabel: 'المكونات الأساسية',
      highlightsHeading: 'تفاصيل هندسية إضافية',
      gifsHeading: 'عروض تفاعلية لتدفق العمل (GIF)',
      screenshotsHeading: 'معرض الشاشات',
      inspectMedia: 'عرض بالحجم الكامل',
      closeLightbox: 'إغلاق المعاينة',
      prevMedia: 'العنصر السابق',
      nextMedia: 'العنصر التالي',
    },
    projects: [
      {
        id: 'instagram-client',
        badge: 'المشروع 01 · الأداء وإعادة الهيكلة',
        title: 'معمارية تطبيق تواصل اجتماعي (واجهة Instagram)',
        subtitle: 'تطبيق وسائط اجتماعية في Flutter يعمل دون اتصال ومضبوط استهلاك الذاكرة',
        role: 'مهندس واجهات ومعمارية Flutter',
        scopeNote:
          'طورت تطبيق Flutter بالكامل بالتعاون مع مهندس الخلفية محمد العجيل الذي بنى واجهة Laravel / MySQL / Sanctum API.',
        repoUrl: 'https://github.com/saleem-15/instagram-clone',
        secondaryRepoUrl: 'https://github.com/Mohammed-Alijl/instagram-API',
        secondaryRepoLabel: 'مستودع الخلفية (Laravel)',
        summary:
          'بدأ المشروع كنموذج أولي باستدعاءات شبكة متفرقة ومشغلات فيديو غير محررة، ثم أعدت هيكلته تدريجياً ليصبح تطبيقاً آمناً على الذاكرة وقادراً على العمل دون اتصال. كان الهدف حل حدود أجهزة Android الاقتصادية (3GB RAM) وعرض المحتوى فورياً دون إعادة بناء التطبيق من الصفر.',
        metrics: [
          {
            label: 'استقرار 3GB RAM',
            value: 'صفر انهيارات OOM',
            detail: 'تم التحقق عبر أكثر من 100 دورة تمرير على هاتف Samsung A12 بعد ضبط MediaCodec',
          },
          {
            label: 'المفككات النشطة',
            value: '3 كحد أقصى',
            detail: 'تطبيق نافذة Rule of 3 الصارمة [i-1, i, i+1] في الرئيسية والـ Reels',
          },
          {
            label: 'ذاكرة الصور',
            value: 'خفض ~40%',
            detail: 'تقليص ذروة الذاكرة على Pixel 4a عبر حدود memCacheWidth و memCacheHeight',
          },
          {
            label: 'التحميل المسبق',
            value: 'عنصران مقدماً',
            detail: 'تنزيل مسبق للفيديو وتهيئة دافئة للمقطع التالي i+1 في Reels',
          },
        ],
        stack: [
          'Flutter 3.x / Dart 3',
          'GetX 4.7',
          'Dio 5.9',
          'Isar 3.1 (NoSQL)',
          'flutter_secure_storage 10',
          'video_player',
          'cached_network_image',
          'infinite_scroll_pagination 5.1',
          'Laravel Sanctum API',
        ],
        architectureTabs: [
          {
            id: 'rule-of-3',
            label: 'ذاكرة الفيديو وقاعدة الـ 3',
            headline: 'إنهاء انهيارات MediaCodec ونفاد الذاكرة على أجهزة 3GB RAM',
            problem:
              'أثناء التمرير عبر أكثر من 50 منشوراً مختلطاً ومقاطع Reels، استهلكت مفككات الفيديو الأصلية في Android وذاكرة GPU كامل المساحة المتاحة، ما تسبب في انهيارات Out of Memory على الأجهزة ذات 3GB RAM أو أقل.',
            mechanism:
              'بنيت خدمة VideoService المركزية (GetxService) بعدّاد مراجع مع CustomCacheManager (حد 50 ملفاً وصلاحية 3 أيام)، وتنظيف تلقائي للملفات الفارغة (0-byte) مع الرجوع للشبكة عند PlatformException. يفرض HomeController و ReelsController دالة _enforceRuleOfThree لإغلاق أي مشغل خارج نطاق {i-1, i, i+1}، بينما يصفر MyVideoController مرجع _controller ويستخدم _pendingPause ومؤقت ارتداد 200ms عبر VisibilityDetector.',
            outcome:
              'انخفضت انهيارات الذاكرة إلى الصفر عبر أكثر من 100 دورة تمرير على Samsung A12، مع بقاء التنقل فورياً بفضل التحميل المسبق لعنصرين (_preCacheAhead) وتنظيف جميع المشغلات عبر cleanupAllVideos() عند تبديل التبويبات.',
            codeSymbols: [
              'VideoService',
              'MyVideoController',
              'HomeController._enforceRuleOfThree',
              'ReelsController._preInitAhead',
              'AppNetworkImage.memCacheWidth',
            ],
          },
          {
            id: 'swr-isar',
            label: 'تدفق Isar بنمط SWR',
            headline: 'إقلاع فوري من القرص المحلي وتحديث خلفي دون وميض القائمة',
            problem:
              'الاعتماد المباشر على الشبكة كان يجبر المستخدم على انتظار مؤشرات التحميل عند الفتح أو مواجهة شاشة فارغة عند انقطاع الإنترنت.',
            mechanism:
              'تعيد دالة fetchPostsService تدفق Stream<PaginatedResult<Post>> باستخدام async*. في الصفحة الأولى، ترسل أول 20 منشوراً مخزناً في Isar فوراً عبر FeedCacheService، ثم تجلب البيانات الحديثة عبر Dio وتحدث قاعدة Isar داخل writeTxn() وتصدر النتيجة الثانية. يمرر HomeController الدفعة الأولى لـ PagingController ثم يحدث pages[0] موضعياً عبر copyWith().',
            outcome:
              'تظهر المنشورات فور فتح التطبيق من الذاكرة المحلية، ثم تتحدث بالبيانات الجديدة دون إعادة بناء القائمة أو فقدان موضع التمرير.',
            codeSymbols: [
              'fetchPostsService',
              'FeedCacheService.cacheHomeFeed',
              'HomeController.fetchPosts',
              'PagingController',
            ],
          },
          {
            id: 'security-boundary',
            label: 'الأمن وحدود الأخطاء',
            headline: 'حفظ رموز الدخول في Keychain وحماية التطبيق بـ runZonedGuarded',
            problem:
              'النسخة الأولية كانت تحفظ رمز المصادقة كنص واضح في SharedPreferences وتترك الأخطاء غير المتزامنة دون معالجة شاملة.',
            mechanism:
              'نقل StorageService رموز Sanctum إلى FlutterSecureStorage (خزنة النظام الآمنة) مع متغير _cachedToken في الذاكرة للقراءة المتزامنة داخل اعتراضات Dio. كما يغلف main.dart التطبيق بـ runZonedGuarded مع توجيه أخطاء الواجهة عبر FlutterError.onError و MyErrorWidget وتسجيل منضبط عبر AppLogger.',
            outcome:
              'عُزلت رموز الدخول عن التخزين النصي العادي، وتحولت أخطاء الشبكة والتخزين إلى أنواع AppException و ApiResult<T> محددة دون سقوط التطبيق.',
            codeSymbols: [
              'StorageService.setUserToken',
              'ApiService',
              'runZonedGuarded',
              'AppException',
              'AppLogger',
            ],
          },
        ],
        engineeringHighlights: [
          'إعادة هيكلة تدريجية لنظام قائم: تحديث طبقة الشبكة، أمان الرموز، دورة حياة الفيديو، والتخزين المحلي دون إيقاف الميزات القائمة.',
          'عزل مخازن الكاش: ImageCacheService (200 عنصر، 7 أيام) منفصل عن CustomCacheManager للفيديو (50 عنصراً، 3 أيام) كي لا تحذف الصور مقاطع Reels المخزنة مسبقاً.',
          'تحديثات تفاؤلية للإعجاب والحفظ مع التراجع التلقائي عند فشل الطلب.',
        ],
        mediaCaptions: [
          {
            id: 'home-feed-demo',
            kind: 'gif',
            title: 'الإقلاع دون اتصال وتدفق Isar SWR',
            caption: 'فتح التطبيق دون اتصال Wi-Fi وعرض المنشورات المخزنة في Isar فوراً مع تمرير مستقر.',
            alt: 'عرض متحرك لإقلاع التطبيق دون اتصال وتصفح المنشورات المخزنة',
          },
          {
            id: 'reels-demo',
            kind: 'gif',
            title: 'تشغيل Reels بالتهيئة المسبقة',
            caption: 'تمرير رأسي فوري مع تهيئة مسبقة للمقطع i+1 وتطبيق قاعدة Rule of 3.',
            alt: 'عرض متحرك لتشغيل مقاطع Reels',
          },
          {
            id: 'stories-demo',
            kind: 'gif',
            title: 'القصص مع الإيقاف والاستئناف',
            caption: 'عارض القصص المعتمد على pausable_timer للتوقف المؤقت عند الضغط المطول.',
            alt: 'عرض متحرك لعارض القصص',
          },
          {
            id: 'quick-peek-demo',
            kind: 'gif',
            title: 'المعاينة السريعة في الاستكشاف',
            caption: 'معاينة المنشور بالضغط المطول في شبكة الاستكشاف دون مغادرة موضع التمرير.',
            alt: 'عرض متحرك للمعاينة السريعة في الاستكشاف',
          },
          {
            id: 'offline-mode-demo',
            kind: 'gif',
            title: 'الإعجاب بالنقر المزدوج (تحديث تفاؤلي)',
            caption: 'حركة القلب التفاعلية مع تحديث تفاؤلي فوري لحالة الإعجاب وحماية التراجع عند فشل الطلب.',
            alt: 'عرض متحرك للتفاعل بالنقر المزدوج للإعجاب على منشور',
          },
          {
            id: 'home',
            kind: 'screenshot',
            title: 'الشاشة الرئيسية',
            caption: 'شريط القصص وبطاقات المنشورات متعددة الوسائط.',
            alt: 'لقطة شاشة للشاشة الرئيسية',
          },
          {
            id: 'post-on-home-feed',
            kind: 'screenshot',
            title: 'منشور متعدد الصور في الرئيسية',
            caption: 'بطاقة منشور بدوار وسائط ومؤشر صفحات وشريط تفاعل.',
            alt: 'لقطة شاشة لمنشور متعدد الوسائط في الرئيسية',
          },
          {
            id: 'reel',
            kind: 'screenshot',
            title: 'شاشة Reels',
            caption: 'مشغل فيديو بملء الشاشة مع بيانات الناشر وأزرار التفاعل.',
            alt: 'لقطة شاشة لمشغل Reels',
          },
          {
            id: 'story',
            kind: 'screenshot',
            title: 'عارض القصص',
            caption: 'أشرطة تقدم مجزأة وعرض كامل للشاشة.',
            alt: 'لقطة شاشة لعارض القصص',
          },
          {
            id: 'explorer',
            kind: 'screenshot',
            title: 'شبكة الاستكشاف',
            caption: 'شبكة اكتشاف المحتوى مضبوطة بحدود فك تشفير memCacheWidth.',
            alt: 'لقطة شاشة لشبكة الاستكشاف',
          },
          {
            id: 'comments',
            kind: 'screenshot',
            title: 'التعليقات',
            caption: 'واجهة التعليقات والردود وحقل الإدخال.',
            alt: 'لقطة شاشة لواجهة التعليقات',
          },
          {
            id: 'profile',
            kind: 'screenshot',
            title: 'الملف الشخصي',
            caption: 'رأس الملف الشخصي، إحصاءات المتابعين، وشبكة المنشورات.',
            alt: 'لقطة شاشة للملف الشخصي',
          },
          {
            id: 'followers',
            kind: 'screenshot',
            title: 'قائمة المتابعين',
            caption: 'إدارة المتابعة والمزامنة مع نقاط نهاية Laravel Sanctum.',
            alt: 'لقطة شاشة لقائمة المتابعين',
          },
          {
            id: 'edit-profile',
            kind: 'screenshot',
            title: 'تعديل الملف الشخصي',
            caption: 'نموذج تعديل البيانات الشخصية ورفع الصورة الرمزية.',
            alt: 'لقطة شاشة لتعديل الملف الشخصي',
          },
          {
            id: 'quick-peek',
            kind: 'screenshot',
            title: 'نافذة المعاينة السريعة',
            caption: 'نافذة منبثقة لمعاينة المنشور عند الضغط المطول من الاستكشاف.',
            alt: 'لقطة شاشة للمعاينة السريعة',
          },
        ],
      },
      {
        id: 'nuntium',
        badge: 'المشروع 02 · البنية النظيفة و CI/CD',
        title: 'Nuntium: تطبيق أخبار ببنية Clean Architecture',
        subtitle: 'تطبيق إخباري معياري بـ BLoC ونطاقات GetIt ومزامنة تفاعلية وخطوط إطلاق مؤتمتة',
        role: 'مهندس Flutter المنفرد (المعمارية، الاختبارات، CI/CD)',
        scopeNote:
          'مبني ومختبر ومؤتمت بالكامل في Flutter 3.38 / Dart 3.10 مع سجلات موثقة لقرارات الاختبار وخطوط CI.',
        repoUrl: 'https://github.com/saleem-15/new_nuntium',
        summary:
          'تطبيق أخبار مبني بصرامة وفق Feature-First Clean Architecture لضمان قابلية التوسع والصيانة. تفصل كل ميزة طبقات البيانات والمنطق والعرض خلف حدود Either<Failure, Success>، مع نطاقات جلسة في GetIt، ومعالجة تزامن BLoC، واختبارات وحدة و BLoC، وثلاثة مسارات GitHub Actions.',
        metrics: [
          {
            label: 'الاختبارات',
            value: '11 حزمة اختبار',
            detail: '21 ملفاً ضمن test/ (اختبارات، ملفات mockito، ومحاكاة http_mock_adapter)',
          },
          {
            label: 'مسارات CI/CD',
            value: '3 مسارات عمل',
            detail: 'فحص PRs، توزيع Dev عبر Firebase، وإصدار إنتاجي معتّم',
          },
          {
            label: 'عزل الجلسة',
            value: 'popScope ذري',
            detail: 'إتلاف كامل تبعيات المستخدم فور تسجيل الخروج عبر نطاقات GetIt',
          },
          {
            label: 'التعريب',
            value: 'AR + EN (RTL/LTR)',
            detail: 'تبديل فوري للغة واتجاه الواجهة أثناء التشغيل عبر easy_localization',
          },
        ],
        stack: [
          'Flutter 3.38 / Dart 3.10',
          'flutter_bloc 9.1',
          'bloc_concurrency',
          'get_it 9.2 (Scopes)',
          'dartz (Either)',
          'Hive 2.2',
          'Firebase Auth & Crashlytics',
          'easy_localization 3.0',
          'envied 1.3',
          'bloc_test & mockito',
          'GitHub Actions',
        ],
        architectureTabs: [
          {
            id: 'clean-bloc-di',
            label: 'نطاقات DI وتزامن BLoC',
            headline: 'منع تسرب بيانات الجلسات وضبط تزامن التصفح والبحث',
            problem:
              'الاعتماد على Singletons عامة يبقي حالة المستخدم السابق بعد تسجيل الخروج، كما يؤدي التمرير أو الكتابة السريعة إلى تداخل طلبات الشبكة ونتائج البحث.',
            mechanism:
              'يفصل ملف dependency_injection.dart البنية عديمة الحالة على مستوى التطبيق (Firebase، ApiClient، AuthRepository، CrashReporter) عن تبعيات المستخدم داخل GetIt.pushNewScope(scopeName: "user_session")، مع استدعاء popScope() ذرياً عند تسجيل الخروج. وفي HomeBloc، يعتمد حدث التصفح على droppable() لتجاهل الطلبات المتداخلة، بينما يستخدم البحث محول _debounceRestartable بمهلة 300ms.',
            outcome:
              'يمسح تسجيل الخروج كامل حالة الجلسة بأمر واحد دون إعادة تهيئة مكونات التطبيق الأساسية، وتبقى استجابة التصفح والبحث منضبطة مهما تسارع إدخال المستخدم.',
            codeSymbols: [
              'initSession',
              'resetSession',
              'HomeBloc',
              'droppable()',
              '_debounceRestartable',
            ],
          },
          {
            id: 'optimistic-sync-auth',
            label: 'المزامنة التفاؤلية والمصادقة',
            headline: 'تحديث فوري للإشارات المرجعية ومزامنة عبر الشاشات وتحقق آلي للبريد',
            problem:
              'انتظار اكتمال الحفظ المحلي قبل تحديث أيقونة الإشارة المرجعية يبطئ الاستجابة، وتغيير حالة الحفظ من شاشة التفاصيل قد يترك شاشة الرئيسية غير متزامنة.',
            mechanism:
              'يتتبع HomeBloc المعرفات قيد التنفيذ عبر _inFlightToggles لمنع النقر المزدوج، ويحدث الواجهة تفاؤلياً مع التراجع إلى النسخة السابقة عند الفشل، كما يشترك في تدفق WatchBookmarksChangesUseCase لعكس التغييرات القادمة من شاشة التفاصيل مباشرة. تحفظ المقالات محلياً عبر Hive، وتدعم المصادقة Google و Facebook والبريد مع فحص التحقق آلياً كل 3 ثوانٍ عبر EmailVerificationCubit.',
            outcome:
              'استجابة فورية لإجراءات الحفظ، وتطابق دائم بين الشاشات، وانتقال تلقائي بعد تأكيد البريد الإلكتروني دون الحاجة لتحديث يدوي.',
            codeSymbols: [
              '_onBookmarkToggled',
              '_inFlightToggles',
              'WatchBookmarksChangesUseCase',
              'EmailVerificationCubit',
              'StorageService',
            ],
          },
          {
            id: 'testing-cicd',
            label: 'الاختبارات، الأمن، و 3 مسارات CI/CD',
            headline: 'تعتيم الأسرار، توثيق قرارات الاختبار، وإطلاقات arm64 مؤتمتة',
            problem:
              'تضمين ملفات .env كأصول Flutter يكشف مفاتيح API داخل ملف APK، وتشغيل مسارات البناء الكامل على كل طلب سحب يهدر الوقت ويعرض الأسرار للخطر.',
            mechanism:
              'استبدلت flutter_dotenv بمكتبة envied (@EnviedField(obfuscate: true)) لتعتيم المفاتيح وقت الترجمة بعمليات XOR. وقسّمت GitHub Actions إلى ثلاثة مسارات: validate-pr.yml (أسرار وهمية، حفظ واستعادة الملفات المولدة حول build_runner --force-jit، فحص analyze و test)، و release-dev.yml (التوزيع عبر Firebase App Distribution بحساب خدمة)، و release-main.yml (بناء arm64 معتّم مع رفع رموز Crashlytics وإصدار GitHub Release).',
            outcome:
              '11 حزمة اختبار تغطي الوحدات و http_mock_adapter و BLoC قبل الدمج، مع توثيق القرارات غير البديهية في docs/TESTING_DECISIONS.md و docs/CI_DECISIONS.md.',
            codeSymbols: [
              'validate-pr.yml',
              'release-dev.yml',
              'release-main.yml',
              'envied',
              'FakeCrashReporter',
            ],
          },
        ],
        engineeringHighlights: [
          'اكتشاف وإصلاح سباق إرسال الحالة داخل منشئ BookmarksCubit (باستخدام scheduleMicrotask) بدلاً من تخفيف شروط الاختبار في blocTest.',
          'فصل ErrorHandler عن FirebaseCrashlytics خلف واجهة CrashReporter مسجلة في GetIt لتسهيل اختبارات الوحدة.',
          'دعم تبديل العربية (RTL) والإنجليزية (LTR) أثناء التشغيل عبر التدفقات الرئيسية والمفضلة والمصادقة.',
        ],
        mediaCaptions: [
          {
            id: 'articles-infinite-scrolling-demo',
            kind: 'gif',
            title: 'التصفح اللانهائي المضبوط بالتزامن',
            caption: 'تحميل صفحات الأخبار عبر HomeBloc مع محول droppable() لمنع الطلبات المكررة.',
            alt: 'عرض متحرك للتصفح اللانهائي للمقالات في Nuntium',
          },
          {
            id: 'bookmark-article-demo',
            kind: 'gif',
            title: 'الحفظ التفاؤلي والمزامنة المحلية',
            caption: 'تحديث فوري للإشارة المرجعية مدعوم بقاعدة Hive ومزامنة عبر تدفق الشاشات.',
            alt: 'عرض متحرك لحفظ المقالات في Nuntium',
          },
          {
            id: 'change-language-demo',
            kind: 'gif',
            title: 'تبديل العربية والإنجليزية (RTL/LTR)',
            caption: 'تغيير اللغة واتجاه الواجهة أثناء التشغيل باستخدام easy_localization.',
            alt: 'عرض متحرك لتبديل اللغة والاتجاه في Nuntium',
          },
          {
            id: 'google-sign-in-demo',
            kind: 'gif',
            title: 'تسجيل الدخول بـ Google وتهيئة الجلسة',
            caption: 'تدفق مصادقة Firebase مع تفعيل نطاق user_session في GetIt فور الدخول.',
            alt: 'عرض متحرك لتسجيل الدخول عبر Google في Nuntium',
          },
        ],
      },
    ],
  },
  workflow: {
    sectionEyebrow: 'منهجية التسليم',
    sectionTitle: 'انضباط هندسي واضح، مع الاستفادة من أدوات الذكاء الاصطناعي لتسريع التنفيذ دون التنازل عن المعمارية.',
    sectionIntro:
      'السرعة في التسليم لا تفيد الوكالة أو العميل إذا تحول الكود إلى عبء صيانة بعد أشهر. منهجيتي تجمع بين ضبط الحدود المعمارية منذ البداية واستثمار أدوات التطوير الحديثة بوعي هندسي.',
    principles: [
      {
        step: '01',
        title: 'تصميم الحدود وحالات الفشل أولاً',
        description:
          'قبل كتابة الواجهات، أحدد دورة حياة الحالة، ونطاقات التبعيات، وأنواع الأخطاء (Either أو النتائج المغلفة)، وقيود الذاكرة الخاصة بالصور والفيديو.',
      },
      {
        step: '02',
        title: 'إعادة الهيكلة التدريجية بدل المخاطرة بإعادة البناء',
        description:
          'عند الانضمام إلى تطبيق قائم، أعزل نقاط الفشل الأعلى خطورة أولاً (أمان الرموز، معالجة أخطاء الشبكة، تحرير المشغلات) مع استمرار تسليم الميزات.',
      },
      {
        step: '03',
        title: 'سجلات قرارات وبوابات CI قابلة للتكرار',
        description:
          'أوثق الإصلاحات غير البديهية وقرارات الاختبار و CI داخل المستودع إلى جانب فحوصات analyze والاختبارات الآلية حتى لا يقع المطور التالي في نفس المشكلة.',
      },
    ],
    aiDelivery: {
      eyebrow: 'التسليم المعزز بالذكاء الاصطناعي',
      title: 'توظيف أدوات الذكاء الاصطناعي البرمجية تحت رقابة معمارية صارمة',
      summary:
        'في مسارات العمل الحديثة، بما فيها مشاريع الويب الموجهة بالذكاء الاصطناعي خارج نطاق Flutter، أستفيد من وكلاء البرمجة لتسريع الشيفرة المتكررة وهياكل الاختبارات بينما تظل الملكية المعمارية والقرارات الحرجة بشرية بالكامل.',
      guardrails: [
        {
          title: 'مواصفات دقيقة قبل توليد الكود',
          detail:
            'تعمل النماذج انطلاقاً من عقود الطبقات، وقواعد التسمية، وقوائم الحالات الحدية بدل الطلبات العامة غير المحددة.',
        },
        {
          title: 'مراجعة بشرية لإدارة الحالة ودورة الحياة',
          detail:
            'كل حدث BLoC، ونطاق GetIt، واشتراك Stream، ومسار إغلاق المشغلات يخضع لمراجعة يدوية دقيقة.',
        },
        {
          title: 'التحقق عبر الأدوات والاختبارات الآلية',
          detail:
            'لا يُدمج أي تعديل قبل اجتياز flutter analyze، واختبارات الوحدات و BLoC، وفحص السلوك على الأجهزة الحقيقية.',
        },
      ],
    },
  },
  faq: {
    sectionEyebrow: 'التعاون والأسئلة الشائعة',
    sectionTitle: 'آلية واضحة للعمل مع الوكالات البرمجية وفرق المنتجات.',
    sectionIntro: 'تفاصيل عملية حول صيغ التعاقد، والاندماج مع الفرق، والنطاق التقني.',
    modelsHeading: 'نماذج التعاون',
    engagementModels: [
      {
        id: 'agency-reinforcement',
        title: 'تعاقد مع الوكالات البرمجية / تعزيز الفريق',
        fit: 'مناسب للوكالات التي تدير مشاريع Flutter نشطة للعملاء',
        details:
          'اندماج مباشر في مسار Git وإدارة المهام (Jira/Linear) ومراجعات PR لتسليم الميزات، أو تثبيت استقرار تطبيقات قائمة، أو إعداد CI/CD.',
      },
      {
        id: 'project-delivery',
        title: 'تطوير عميل Flutter متكامل (End-to-End)',
        fit: 'مناسب للشركات الناشئة في الخليج والمنطقة مع خوادم REST أو Firebase',
        details:
          'تنفيذ متكامل من تأسيس Clean Architecture حتى ضبط العربية والإنجليزية (RTL/LTR)، وربط Crashlytics، وتجهيز حزم التوزيع والإطلاق.',
      },
      {
        id: 'full-time-remote',
        title: 'دور وظيفي عن بُعد أو بدوام كامل في Flutter',
        fit: 'مناسب لفرق المنتجات الباحثة عن مهندس تطبيقات متخصص',
        details:
          'مسؤولية مستمرة عن جودة المعمارية، وتغطية الاختبارات، واستقرار الإصدارات على Android و iOS والويب.',
      },
    ],
    faqHeading: 'أسئلة متكررة',
    items: [
      {
        question: 'هل تعمل على مشاريع GetX أو شيفرات قائمة، أم على مشاريع Clean Architecture الجديدة فقط؟',
        answer:
          'أعمل على الحالتين. تطبيق Nuntium مبني من الصفر وفق Feature-First Clean Architecture مع BLoC و GetIt، بينما بدأ تطبيق التواصل الاجتماعي كنموذج أولي في GetX وأعدت هيكلته تدريجياً بإضافة Isar SWR و Dio Interceptors و Keychain وإدارة ذاكرة الفيديو دون كسر الشاشات القائمة.',
      },
      {
        question: 'كيف تتعامل مع اللغة العربية (RTL) والإنجليزية (LTR) في تطبيقات Flutter الإنتاجية؟',
        answer:
          'أؤسس دعم الاتجاهين منذ البداية عبر تبديل اللغة أثناء التشغيل (easy_localization أو ترجمات GetX)، واستخدام الهوامش والمحاذاة المنطقية، وضبط اتجاه النصوص الرقمية أو الأكواد، واختبار الواجهات في الاتجاهين قبل التسليم.',
      },
      {
        question: 'كيف تتحقق من جاهزية النسخة قبل تسليمها لفريق الاختبار أو العميل؟',
        answer:
          'يمر كل طلب سحب بفحص flutter analyze والاختبارات الآلية في GitHub Actions، وترفع فروع التطوير تلقائياً إلى Firebase App Distribution للاختبار على الأجهزة، بينما تبنى نسخ الإنتاج مع التعتيم ورفع رموز Crashlytics.',
      },
      {
        question: 'هل تبني الأنظمة الخلفية (Backend) أم تتعاون مع فرق الخلفية؟',
        answer:
          'تركيزي الأساسي هو تطبيقات Flutter (الهواتف والويب). أتعاون بانتظام مع مهندسي الخلفية لربط REST APIs (مثل Laravel Sanctum) إلى جانب خدمات Firebase للمصادقة ومراقبة الأعطال والتوزيع.',
      },
    ],
  },
  contact: {
    sectionEyebrow: 'التواصل',
    sectionTitle: 'هل تبحث عن مهندس Flutter يعتمد عليه لمشروعك القادم؟',
    sectionSubtitle:
      'أرسل نبذة مختصرة عن التطبيق، أو الفريق، أو الدور المتاح. أرد بسرعة باللغة العربية أو الإنجليزية.',
    email: 'saleemmahdi10@gmail.com',
    copyEmailLabel: 'نسخ البريد الإلكتروني',
    copiedLabel: 'تم نسخ البريد',
    emailActionLabel: 'إرسال رسالة',
    links: [
      {
        id: 'email',
        label: 'البريد الإلكتروني',
        handle: 'saleemmahdi10@gmail.com',
        url: 'mailto:saleemmahdi10@gmail.com',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'linkedin.com/in/saleem-mahdi',
        url: 'https://www.linkedin.com/in/saleem-mahdi',
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/saleem-15',
        url: 'https://github.com/saleem-15',
      },
    ],
    responseNote: 'متاح للعقود عن بُعد، وشراكات الوكالات البرمجية، ووظائف هندسة Flutter.',
  },
  footer: {
    name: 'سليم مهدي',
    role: 'مهندس برمجيات · Flutter (الهواتف والويب)',
    copyright: '© 2026 سليم مهدي. جميع المؤشرات التقنية موثقة من المستودعات الفعلية.',
    builtWith: 'موقع ثنائي اللغة مبني بـ Astro (AR / EN)',
    backToTop: 'العودة للأعلى',
    localeNote: 'Switch to English',
  },
};
