import type { PortfolioDictionary } from './types';

export const ar: PortfolioDictionary = {
  meta: {
    lang: 'ar',
    dir: 'rtl',
    title: 'سليم مهدي | مطوّر Flutter',
    description:
      'مطوّر Flutter منذ 2022. أبني تطبيقات ثابتة على هواتف 3 جيجابايت، تعمل دون اتصال، وسهلة التسليم لغيري. بالعربية والإنجليزية.',
    ogTitle: 'سليم مهدي | مطوّر Flutter',
    ogDescription:
      'تطبيقات Flutter مختبرة على هواتف حقيقية: خلاصات فيديو مستقرة على 3 جيجابايت، وتطبيق أخبار بالعربية والإنجليزية، و11 حزمة اختبار، و3 مسارات GitHub Actions.',
    localeName: 'العربية',
    alternateLocaleName: 'English',
    skipToContent: 'تخطَّ إلى المحتوى الرئيسي',
  },
  nav: {
    brandName: 'سليم مهدي',
    links: [
      { id: 'capabilities', label: 'ماذا أجيد', href: '#capabilities' },
      { id: 'work', label: 'دراسات حالة', href: '#work' },
      { id: 'workflow', label: 'طريقة عملي', href: '#workflow' },
      { id: 'faq', label: 'العمل معي', href: '#faq' },
      { id: 'contact', label: 'تواصل معي', href: '#contact' },
    ],
    langToggle: {
      label: 'English',
      shortLabel: 'EN',
      ariaLabel: 'Switch language to English',
      targetHref: '/',
    },
    menuCloseLabel: 'إغلاق القائمة',
    menuOpenLabel: 'فتح القائمة',
    primaryLabel: 'التنقل الرئيسي',
    mobileLabel: 'قائمة الجوال',
    navigationLabel: 'التنقل',
    primaryCta: 'لنبدأ محادثة',
  },
  hero: {
    role: 'مطوّر Flutter · متاح لعمل جديد · عن بُعد',
    headline: 'أبني تطبيقات Flutter تصمد على الهواتف الحقيقية.',
    subheadline:
      'أساعد شركات التطوير وفرق المنطقة في إصلاح خلاصات الفيديو على هواتف 3 جيجابايت، وإضافة الحفظ المحلي، وتسليم نسخ مختبرة. أبني تطبيقات Flutter منذ 2022، وأبحث عن أول عمل مع شركة أو عميل. بالعربية والإنجليزية.',
    primaryCta: 'شاهد التطبيقات',
    secondaryCta: 'لنبدأ محادثة',
    proofLine:
      'Samsung A12 (3 جيجابايت): 100+ تمريرة دون عطل OOM · 11 حزمة اختبار و3 مسارات CI · عربي وإنجليزي باتجاهين.',
    showcaseLabel: 'من أحدث أعمالي. المس أي هاتف لفتح دراسة الحالة.',
    showcaseItems: [
      {
        assetId: 'hero-home',
        title: 'الخلاصة الرئيسية',
        alt: 'الخلاصة الرئيسية في تطبيقي للتواصل الاجتماعي بأسلوب إنستغرام، مع شريط القصص والمنشورات',
      },
      {
        assetId: 'hero-reel',
        title: 'مشغّل الريلز',
        alt: 'مشغّل فيديو الريلز بملء الشاشة في تطبيقي للتواصل الاجتماعي بأسلوب إنستغرام',
      },
      {
        assetId: 'hero-story',
        title: 'عارض القصص',
        alt: 'عارض القصص مع أشرطة التقدم في تطبيقي للتواصل الاجتماعي بأسلوب إنستغرام',
      },
    ],
  },
  metricsBand: {
    ariaLabel: 'أرقام هندسية رئيسية',
    items: [
      {
        value: '3 GB',
        label: 'هاتف الاختبار (Samsung A12): دون عطل OOM في أكثر من 100 تمريرة',
      },
      {
        value: '3 كحد أقصى',
        label: 'مشغلات فيديو نشطة في أي لحظة (قاعدة الثلاثة)',
      },
      {
        value: '11',
        label: 'حزمة اختبار في نونتيوم (21 ملفًا تحت مجلد test/)',
      },
      {
        value: '3',
        label: 'مسارات GitHub Actions: فحص PR، تطوير، إطلاق',
      },
    ],
  },
  capabilities: {
    sectionEyebrow: 'ماذا أجيد لك',
    sectionTitle: 'أربع مهام أتقنها، كل منها ظاهرة في مشروع حقيقي.',
    sectionIntro: 'انتقل من أي مهمة مباشرة إلى كود المشروع ولقطاته.',
    proofLinkLabel: 'شاهد إثبات المشروع',
    pillars: [
      {
        id: 'architecture-state',
        code: '01',
        title: 'تطبيقات تبقى سهلة التعديل',
        summary:
          'تقسيم حسب الميزات إلى طبقات واضحة (data، domain، presentation) مع BLoC/Cubit وأخطاء محددة النوع فلا تخمّن الشاشة ما حدث.',
        stackTags: ['flutter_bloc', 'bloc_concurrency', 'get_it', 'equatable'],
      },
      {
        id: 'performance-media',
        code: '02',
        title: 'فيديو وصور دون أعطال ذاكرة',
        summary:
          'خدمة بعدّاد مراجع للمشغلات، ونافذة محددة لما يبقى حيًا، وفك الصور بأبعاد العرض. مختبر على هاتف 3 جيجابايت.',
        stackTags: ['video_player', 'cached_network_image', 'flutter_cache_manager', 'visibility_detector'],
      },
      {
        id: 'offline-security',
        code: '03',
        title: 'العمل دون اتصال وحفظ آمن للدخول',
        summary:
          'المحتوى المحفوظ يظهر فورًا ثم يتحدث في الخلفية، ورموز الدخول تُحفظ في مخزن النظام الآمن لا في ملفات مكشوفة.',
        stackTags: ['isar', 'hive', 'dio', 'flutter_secure_storage', 'envied'],
      },
      {
        id: 'testing-cicd',
        code: '04',
        title: 'اختبارات وإطلاقات تلقائية',
        summary:
          'كل طلب دمج يمر بفحص التحليل والاختبارات، ونسخ الإطلاق تُبنى مع إخفاء الكود ورفع رموز Crashlytics.',
        stackTags: ['bloc_test', 'mockito', 'http_mock_adapter', 'GitHub Actions', 'Crashlytics'],
      },
    ],
  },
  caseStudies: {
    sectionEyebrow: 'دراسات حالة',
    sectionTitle: 'تطبيقان بنيتهما بـ Flutter، بشرح مباشر.',
    sectionIntro: 'المشكلة، وما نفذته، والنتيجة على الهاتف الحقيقي. الكود الكامل على GitHub.',
    labels: {
      role: 'دوري',
      scope: 'نطاق المشروع',
      stack: 'التقنيات المستخدمة',
      viewRepo: 'عرض المستودع على GitHub',
      problemLabel: 'المشكلة',
      whatIDidLabel: 'ما نفذته',
      resultLabel: 'النتيجة',
      screensHeading: 'شاشات من التطبيق',
      viewAllMediaLabel: 'تشغيل العروض وكل اللقطات',
      overviewTab: 'نظرة عامة وأرقام',
      architectureTab: 'شرح تقني مفصّل',
      mediaTab: 'العروض واللقطات',
      mechanismLabel: 'التنفيذ',
      outcomeLabel: 'النتيجة',
      symbolsLabel: 'مكونات أساسية في الكود',
      highlightsHeading: 'تفاصيل إضافية',
      videosHeading: 'عروض تفاعلية قصيرة (MP4)',
      screenshotsHeading: 'معرض الشاشات',
      inspectMedia: 'تكبير العرض',
      opensNewTab: '(يُفتح في تبويب جديد)',
      showAllMedia: 'عرض كل اللقطات',
      showFewerMedia: 'عرض أقل',
      closeLightbox: 'إغلاق المعاينة',
      prevMedia: 'العنصر السابق',
      nextMedia: 'العنصر التالي',
    },
    projects: [
      {
        id: 'instagram-client',
        badge: 'التطبيق الأول · إصلاح الأعطال على الهواتف الاقتصادية',
        title: 'تطبيق تواصل اجتماعي بأسلوب إنستغرام',
        subtitle: 'تطبيق خلاصة وريلز بنيته لأختبر استقرار الوسائط الثقيلة على هواتف أندرويد الاقتصادية.',
        role: 'مطوّر تطبيق Flutter',
        scopeNote: 'بنيت تطبيق Flutter بنفسي، وكتب محمد العجيل واجهة Laravel و MySQL و Sanctum.',
        repoUrl: 'https://github.com/saleem-15/instagram-clone',
        secondaryRepoUrl: 'https://github.com/Mohammed-Alijl/instagram-API',
        secondaryRepoLabel: 'الواجهة الخلفية لمحمد العجيل (Laravel)',
        problem:
          'التمرير عبر أكثر من 50 منشورًا ومقاطع ريلز استنفد مفككات الفيديو وذاكرة الرسوميات، فانهار هاتف Samsung A12 (3 جيجابايت) بأعطال OOM مع شاشات فارغة دون اتصال.',
        whatIDid:
          'بنيت VideoService بعدّاد مراجع ونافذة مشغلات [i-1, i, i+1] صارمة، وتصفير المراجع مع حماية _pendingPause، وفك الصور بحجم العرض، وتخزين الرموز في FlutterSecureStorage، وخلاصة Isar بـ SWR.',
        result:
          'لم أر أي عطل OOM خلال أكثر من 100 تمريرة في الخلاصة والريلز على A12. تُفتح الخلاصة فورًا من المحلي، وتتم تهيئة مسبقة للمقطع التالي.',
        previewScreenIds: ['home', 'reel', 'story', 'explorer'],
        ruleOfThreeDiagram: {
          title: 'قاعدة الثلاثة · نافذة الريلز والخلاصة',
          slots: [
            { label: 'i − 1', note: 'حي، متوقف مؤقتًا', state: 'paused' },
            { label: 'i · يعمل الآن', note: 'مفكّك واحد قيد العرض', state: 'active' },
            { label: 'i + 1', note: 'تهيئة مسبقة وجاهز', state: 'ready' },
            { label: 'i + 2', note: 'مغلق والذاكرة محررة', state: 'disposed' },
          ],
        },
        metrics: [
          {
            label: 'الاستقرار على 3 جيجابايت',
            value: 'لم أر أعطال OOM',
            detail: 'أكثر من 100 تمريرة على Samsung A12 بعد إصلاحات MediaCodec',
          },
          {
            label: 'المشغلات النشطة',
            value: '3 كحد أقصى',
            detail: 'نافذة [i-1, i, i+1] الثابتة في الرئيسية والريلز',
          },
          {
            label: 'ذاكرة الصور',
            value: 'حدود الفك',
            detail: 'تحديد memCacheWidth و memCacheHeight بأبعاد العرض',
          },
          {
            label: 'التحميل المسبق',
            value: 'العنصر التالي جاهز',
            detail: 'تهيئة مسبقة للريلز التالي (i+1) مع تنزيله في الخلفية',
          },
        ],
        stack: [
          'Flutter 3 / Dart 3',
          'GetX 4.7',
          'Dio 5.9',
          'Isar 3.1',
          'flutter_secure_storage',
          'video_player',
          'cached_network_image',
          'Laravel Sanctum API',
        ],
        architectureTabs: [
          {
            id: 'rule-of-3',
            label: 'ذاكرة الفيديو وقاعدة الثلاثة',
            headline: 'إصلاح أعطال MediaCodec OOM على هواتف 3 جيجابايت',
            problem:
              'تمرير 50+ منشورًا ومقاطع ريلز استنفد مفككات MediaCodec وذاكرة الرسوميات على هاتف Samsung A12 بذاكرة 3 جيجابايت.',
            mechanism:
              'تدير VideoService المشغلات بعدّاد مراجع فوق مخزن فيديو (50 ملفًا، 3 أيام). يبقي HomeController و ReelsController نافذة [i-1, i, i+1] فقط. ويصفّر MyVideoController مرجعه عند الإغلاق مع قيمة _pendingPause وتأخير رؤية 200 مللي ثانية.',
            outcome:
              'دون أعطال OOM في 100+ تمريرة على A12، مع تهيئة مسبقة للمقطع التالي وتنظيف cleanupAllVideos() عند تبديل التبويبات.',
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
            label: 'تحديث Isar في الخلفية',
            headline: 'تشغيل فوري من المحلي ثم تحديث صامت من الشبكة',
            problem:
              'الاعتماد على الشبكة فقط كان يظهر مؤشرات انتظار عند الفتح أو شاشة فارغة دون اتصال.',
            mechanism:
              'تعيد fetchPostsService تدفق async* Stream<PaginatedResult<Post>>: ترسل الصفحة الأولى فورًا أول 20 منشورًا من Isar، ثم تجلب الجديد عبر Dio وتحدّث writeTxn() وتعدّل pages[0] في موضعها عبر copyWith().',
            outcome:
              'تظهر المنشورات فورًا من القرص المحلي وتتحدث دون فقدان موضع التمرير.',
            codeSymbols: [
              'fetchPostsService',
              'FeedCacheService.cacheHomeFeed',
              'HomeController.fetchPosts',
              'PagingController',
            ],
          },
          {
            id: 'security-boundary',
            label: 'الأمان واحتواء الأخطاء',
            headline: 'مخزن النظام الآمن لرموز الدخول واحتواء الأعطال',
            problem:
              'كانت النسخة الأولى تحفظ الرموز في SharedPreferences النصية وتترك الأخطاء غير المتزامنة دون التقاط.',
            mechanism:
              'نقلت StorageService رموز Sanctum إلى FlutterSecureStorage مع _cachedToken في الذاكرة لقراءة Dio المتزامنة، وغلّفت التشغيل بـ runZonedGuarded مع توجيه أخطاء الواجهة إلى MyErrorWidget.',
            outcome:
              'لا تلامس الرموز التخزين المكشوف، وتتحول أخطاء API إلى AppException / ApiResult<T> محددة النوع.',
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
          'مخزنان منفصلان للصور (200 ملف، 7 أيام) والفيديو (50 ملفًا، 3 أيام) حتى لا يطرد تصفح الصور الريلز التالي.',
          'الإعجاب والحفظ يتحدثان فورًا على الشاشة ويتراجعان تلقائيًا إذا فشل الخادم.',
        ],
        mediaCaptions: [
          {
            id: 'home-feed-demo',
            kind: 'video',
            title: 'الفتح دون اتصال والخلاصة المحلية',
            caption: 'يفتح دون Wi-Fi ويعرض منشورات Isar المحفوظة فورًا ويمرر بسلاسة.',
            alt: 'عرض فيديو لفتح التطبيق دون اتصال وتصفح الخلاصة المحلية',
          },
          {
            id: 'reels-demo',
            kind: 'video',
            title: 'تشغيل الريلز بالتهيئة المسبقة',
            caption: 'تمرير رأسي مع تهيئة مسبقة للمقطع التالي وقاعدة المشغلات الثلاثة.',
            alt: 'عرض فيديو لتشغيل مقاطع الريلز',
          },
          {
            id: 'stories-demo',
            kind: 'video',
            title: 'القصص مع الإيقاف والاستئناف',
            caption: 'عارض قصص يتوقف بالضغط المطول ويستأنف عند الإفلات.',
            alt: 'عرض فيديو لعارض القصص مع الإيقاف والاستئناف',
          },
          {
            id: 'quick-peek-demo',
            kind: 'video',
            title: 'المعاينة السريعة بالضغط المطول',
            caption: 'معاينة منشور من شبكة الاستكشاف دون مغادرة موضع التمرير.',
            alt: 'عرض فيديو للمعاينة السريعة من شبكة الاستكشاف',
          },
          {
            id: 'offline-mode-demo',
            kind: 'video',
            title: 'الإعجاب بنقر مزدوج',
            caption: 'حركة قلب تفاعلية مع تحديث فوري للإعجاب وتراجع عند الفشل.',
            alt: 'عرض فيديو للإعجاب بنقر مزدوج على منشور',
          },
          {
            id: 'home',
            kind: 'screenshot',
            title: 'الخلاصة الرئيسية',
            caption: 'شريط القصص وبطاقات المنشورات المختلطة الوسائط.',
            alt: 'لقطة شاشة للخلاصة الرئيسية',
          },
          {
            id: 'post-on-home-feed',
            kind: 'screenshot',
            title: 'منشور متعدد الصور',
            caption: 'بطاقة منشور مع مؤشر صفحات وشريط التفاعل.',
            alt: 'لقطة شاشة لمنشور متعدد الوسائط في الخلاصة',
          },
          {
            id: 'reel',
            kind: 'screenshot',
            title: 'مشغّل الريلز',
            caption: 'فيديو بملء الشاشة مع بيانات الناشر وأزرار التفاعل.',
            alt: 'لقطة شاشة لمشغّل الريلز',
          },
          {
            id: 'story',
            kind: 'screenshot',
            title: 'عارض القصص',
            caption: 'أشرطة تقدم مجزأة وعرض بملء الشاشة.',
            alt: 'لقطة شاشة لعارض القصص',
          },
          {
            id: 'explorer',
            kind: 'screenshot',
            title: 'شبكة الاستكشاف',
            caption: 'شبكة اكتشاف المحتوى بحدود فك واضحة لحجم الصور.',
            alt: 'لقطة شاشة لشبكة الاستكشاف',
          },
          {
            id: 'comments',
            kind: 'screenshot',
            title: 'التعليقات',
            caption: 'واجهة التعليقات والردود وحقل الكتابة.',
            alt: 'لقطة شاشة لشاشة التعليقات',
          },
          {
            id: 'profile',
            kind: 'screenshot',
            title: 'الملف الشخصي',
            caption: 'رأس الملف وعدد المتابعين وشبكة المنشورات.',
            alt: 'لقطة شاشة للملف الشخصي',
          },
          {
            id: 'followers',
            kind: 'screenshot',
            title: 'قائمة المتابعين',
            caption: 'إدارة المتابعة متزامنة مع واجهة Laravel Sanctum.',
            alt: 'لقطة شاشة لقائمة المتابعين',
          },
          {
            id: 'edit-profile',
            kind: 'screenshot',
            title: 'تعديل الملف الشخصي',
            caption: 'نموذج تعديل البيانات ورفع الصورة الشخصية مع التحقق.',
            alt: 'لقطة شاشة لنموذج تعديل الملف الشخصي',
          },
          {
            id: 'quick-peek',
            kind: 'screenshot',
            title: 'نافذة المعاينة السريعة',
            caption: 'نافذة منبثقة لمعاينة منشور من الاستكشاف بالضغط المطول.',
            alt: 'لقطة شاشة لنافذة المعاينة السريعة',
          },
        ],
      },
      {
        id: 'nuntium',
        badge: 'التطبيق الثاني · طوّرته بالكامل بنفسي وباللغتين',
        title: 'نونتيوم: تطبيق أخبار ثنائي اللغة',
        subtitle: 'صممته وبنيته بنفسي: التطبيق، و11 حزمة اختبار، و3 مسارات CI/CD.',
        role: 'مطوّر التطبيق بالكامل (التطبيق، الاختبارات، CI/CD)',
        scopeNote: 'Flutter 3.38 / Dart 3.10. وثّقت القرارات في docs/TESTING_DECISIONS.md و docs/CI_DECISIONS.md.',
        repoUrl: 'https://github.com/saleem-15/new_nuntium',
        problem:
          'المكوّنات العامة تسرب حالة المستخدم السابق بعد الخروج، والتمرير أو الكتابة السريعة ترسل طلبات صفحات مكررة ونتائج بحث بترتيب خاطئ.',
        whatIDid:
          'بنيت Feature-First Clean Architecture مع BLoC/Cubit، ونطاقات GetIt للجلسة تُغلق عند الخروج، وترقيم droppable()، وبحث _debounceRestartable خلال 300 مللي ثانية، ومفضلة Hive متفائلة، وتبديل فوري بين العربية والإنجليزية (RTL/LTR).',
        result:
          'تنظف الجلسة عند الخروج بأمر واحد. تفحص 11 حزمة اختبار (21 ملفًا تحت test/) و3 مسارات GitHub Actions كل طلب دمج وتصدر نسخًا مخفاة الكود مع رموز Crashlytics.',
        previewScreenIds: [
          'nuntium-articles-poster',
          'nuntium-bookmark-poster',
          'nuntium-language-poster',
          'nuntium-signin-poster',
        ],
        metrics: [
          {
            label: 'الاختبارات',
            value: '11 حزمة اختبار',
            detail: '21 ملفًا تحت test/ تغطي الوحدات والمحاكاة و BLoC',
          },
          {
            label: 'مسارات CI/CD',
            value: '3 مسارات',
            detail: 'فحص PR، توزيع تطويري عبر Firebase، وإطلاق بإخفاء الكود',
          },
          {
            label: 'عزل الجلسة',
            value: 'تنظيف popScope',
            detail: 'إغلاق كل BLoC ومستودع مرتبط بالمستخدم عند الخروج',
          },
          {
            label: 'اللغتان',
            value: 'EN + AR (LTR/RTL)',
            detail: 'تبديل فوري للغة واتجاه الواجهة عبر easy_localization',
          },
        ],
        stack: [
          'Flutter 3.38 / Dart 3.10',
          'flutter_bloc 9.1',
          'bloc_concurrency',
          'get_it 9.2 (Scopes)',
          'Hive 2.2',
          'Firebase Auth & Crashlytics',
          'easy_localization',
          'envied 1.3',
          'bloc_test & mockito',
          'GitHub Actions',
        ],
        architectureTabs: [
          {
            id: 'clean-bloc-di',
            label: 'نطاقات DI وتزامن BLoC',
            headline: 'لا تسريب بعد الخروج، وطلبات منضبطة مع الإدخال السريع',
            problem:
              'المكوّنات الدائمة تسرّب بيانات المستخدم السابق بعد الخروج، والتمرير أو الكتابة السريعة يكرران الطلبات.',
            mechanism:
              'يفصل dependency_injection.dart خدمات الجلسة داخل GetIt.pushNewScope(scopeName: "user_session") ويزيلها بـ popScope() عند الخروج. ويجمع HomeBloc بين droppable() للترقيم و _debounceRestartable لمدة 300 مللي ثانية للبحث.',
            outcome:
              'تصفير حالة الجلسة بأمر واحد دون إعادة تهيئة التطبيق، وبقاء الطلبات مرتبة.',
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
            label: 'المفضلة الفورية والدخول',
            headline: 'حفظ متزامن بين الشاشات والتحقق التلقائي من البريد',
            problem:
              'انتظار القرص قبل تحديث الأيقونة يبطئ التفاعل، وتعديل المفضلة من شاشة المقال قد يترك الخلاصة غير متزامنة.',
            mechanism:
              'يتتبع HomeBloc حالة _inFlightToggles، ويقلب isSaved فورًا مع تراجع عند الفشل، ويشترك في WatchBookmarksChangesUseCase فوق Hive. ويفحص EmailVerificationCubit التأكيد كل 3 ثوانٍ عبر Timer.periodic.',
            outcome:
              'استجابة فورية للمفضلة وتطابق بين الشاشات وانتقال تلقائي بعد تأكيد البريد.',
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
            label: 'الاختبارات والأمان و CI/CD',
            headline: 'مفاتيح مخفاة وقت التجميع وإطلاقات أندرويد مؤتمتة',
            problem:
              'تضمين ملفات .env كأصول يكشف المفاتيح داخل APK، وتشغيل الإطلاق على كل طلب دمج يعرّض الأسرار.',
            mechanism:
              'تخفي envied المفاتيح بـ XOR وقت التجميع. وتقسم GitHub Actions العمل إلى validate-pr.yml (بأسرار وهمية و build_runner --force-jit و analyze و test)، و release-dev.yml، و release-main.yml (APK مخفى الكود مع رموز Crashlytics).',
            outcome:
              '11 حزمة اختبار تتحقق من السلوك قبل الدمج، مع توثيق القرارات في docs/TESTING_DECISIONS.md و docs/CI_DECISIONS.md.',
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
          'أصلحت خطأ توقيت حقيقي في BookmarksCubit عبر scheduleMicrotask بدل تخفيف شروط الاختبار.',
          'فصلت تقارير الأعطال خلف CrashReporter لتعمل الاختبارات بـ FakeCrashReporter دون Firebase.',
        ],
        mediaCaptions: [
          {
            id: 'articles-infinite-scrolling-demo',
            kind: 'video',
            title: 'تمرير لا نهائي للأخبار',
            caption: 'يستخدم HomeBloc قيمة droppable() لإسقاط طلبات التمرير المتداخلة.',
            alt: 'عرض فيديو للتمرير اللانهائي للأخبار في نونتيوم',
          },
          {
            id: 'bookmark-article-demo',
            kind: 'video',
            title: 'مفضلة فورية ومزامنة محلية',
            caption: 'حفظ فوري في Hive مع مزامنة متفاعلة بين الشاشات.',
            alt: 'عرض فيديو لحفظ مقال في المفضلة في نونتيوم',
          },
          {
            id: 'change-language-demo',
            kind: 'video',
            title: 'تبديل فوري بين العربية والإنجليزية',
            caption: 'تغيير اللغة واتجاه الواجهة (LTR/RTL) أثناء التشغيل عبر easy_localization.',
            alt: 'عرض فيديو لتبديل اللغة والاتجاه في نونتيوم',
          },
          {
            id: 'google-sign-in-demo',
            kind: 'video',
            title: 'الدخول بـ Google وتهيئة الجلسة',
            caption: 'تدفق Firebase Auth الذي ينشئ نطاق user_session في GetIt.',
            alt: 'عرض فيديو لتسجيل الدخول عبر Google في نونتيوم',
          },
        ],
      },
    ],
  },
  workflow: {
    sectionEyebrow: 'أسلوب العمل',
    sectionTitle: 'كيف أعمل على أي مشروع',
    sectionIntro: 'ثلاث عادات أتبعها بالترتيب.',
    principles: [
      {
        step: '01',
        title: 'تخطيط الحالة والذاكرة أولًا',
        description: 'رسم دورة حياة الحالة وأنواع الأخطاء وحدود ذاكرة الهاتف قبل كتابة الواجهات.',
      },
      {
        step: '02',
        title: 'تحسين تدريجي دون كسر القائم',
        description:
          'إصلاح الطبقة الأخطر أولًا (الرموز، أو الشبكة، أو الفيديو) مع بقاء الشاشات تعمل.',
      },
      {
        step: '03',
        title: 'توثيق القرارات وأتمتة الفحص',
        description:
          'كتابة ملاحظات القرارات الصعبة في المستودع، وفحص كل طلب دمج بـ flutter analyze والاختبارات.',
      },
    ],
    aiDelivery: {
      eyebrow: 'أدوات الذكاء الاصطناعي',
      title: 'كيف أستخدم أدوات البرمجة بالذكاء الاصطناعي',
      summary: 'أستخدمها للكود المتكرر وهياكل الاختبارات، وتبقى قرارات البنية ومراجعة كل سطر لي.',
      guardrails: [
        {
          title: 'مواصفة مكتوبة أولًا',
          detail: 'تلتزم الأداة بحدود الطبقات والحالات الحدية التي أحددها.',
        },
        {
          title: 'مراجعة مسارات التنظيف يدويًا',
          detail: 'أفحص كل حدث BLoC ونطاق GetIt وتدفق وإغلاق مشغل بنفسي.',
        },
        {
          title: 'التحقق عبر CI والهاتف',
          detail: 'لا يُدمج تعديل دون اجتياز flutter analyze والاختبارات والهاتف الحقيقي.',
        },
      ],
    },
  },
  faq: {
    sectionEyebrow: 'العمل معي',
    sectionTitle: 'ثلاث طرق يمكننا العمل بها.',
    sectionIntro: 'نطاق واضح لشركات التطوير، ومؤسسي الخليج والمنطقة، وفرق المنتجات عن بُعد.',
    modelsHeading: 'طرق العمل',
    engagementModels: [
      {
        id: 'agency-reinforcement',
        title: 'يد إضافية على تطبيق عميل',
        fit: 'شركات التطوير · تعاقد',
        details:
          'العمل ضمن مسار Git ومراجعات الكود: تنفيذ ميزات، إصلاح أعطال 3 جيجابايت، أو إضافة اختبارات و CI.',
      },
      {
        id: 'project-delivery',
        title: 'بناء تطبيقك وتسليمه بإتقان',
        fit: 'مؤسسون · الخليج والمنطقة، عن بُعد',
        details:
          'تطبيق Flutter كاملًا: واجهة EN/AR متطابقة، حفظ دون اتصال، Crashlytics، وملاحظات تسليم.',
      },
      {
        id: 'full-time-remote',
        title: 'دور Flutter طويل المدى',
        fit: 'فرق المنتجات · عن بُعد',
        details: 'متابعة مستمرة للتطبيق: ميزات جديدة، وتغطية اختبارات، وإصدارات أندرويد.',
      },
    ],
    starterOffer: {
      label: 'ابدأ بمهمة صغيرة',
      text: 'تفضل تجربة الكود قبل مشروع كبير؟ يمكننا البدء بمهمة واحدة محددة النطاق: إصلاح عطل أو مشكلة ذاكرة، أو إضافة حفظ محلي لشاشة واحدة، أو إعداد اختبارات وفحص طلبات الدمج.',
    },
    honestyNote:
      'لم أشحن نسخة iOS بعد، لذا أوضّح احتياجات iOS قبل الاتفاق على الجدول. ولا أضع أسعارًا هنا لأنها تعتمد على التطبيق.',
  },
  contact: {
    sectionEyebrow: 'تواصل',
    sectionTitle: 'أخبرني عن تطبيقك.',
    sectionSubtitle: 'بضعة أسطر تكفي: ما التطبيق، وأين وصل الكود، ومتى تحتاجه. أردّ بالعربية أو الإنجليزية.',
    email: 'saleemmahdi10@gmail.com',
    copyEmailLabel: 'نسخ البريد',
    copiedLabel: 'نُسخ البريد',
    copyFailedLabel: 'تعذّر النسخ هنا. بريدي هو:',
    emailActionLabel: 'saleemmahdi10@gmail.com',
    opensNewTab: '(يُفتح في تبويب جديد)',
    links: [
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
      {
        id: 'whatsapp',
        label: 'واتساب',
        handle: '+972 56 724 4416',
        url: `https://wa.me/972567244416?text=${encodeURIComponent('مرحبًا سليم، تصفحت موقعك وأود التحدث عن تطبيق Flutter. فكرة التطبيق أو وضع الكود حاليًا: ')}`,
      },
    ],
    responseNote: 'توظيف لفريق؟ أضف سطرًا عن الفريق والكود.',
  },
  footer: {
    name: 'سليم مهدي',
    role: 'مطوّر Flutter · عن بُعد',
    copyright: 'سليم مهدي. أرقام المشاريع مرتبطة بالمستودعات المذكورة أعلاه.',
    backToTop: 'العودة للأعلى',
  },
};
