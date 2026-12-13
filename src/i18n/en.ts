import type { PortfolioDictionary } from './types';

export const en: PortfolioDictionary = {
  meta: {
    lang: 'en',
    dir: 'ltr',
    title: 'Saleem Mahdi | Flutter Software Engineer (Mobile & Web)',
    description:
      'Flutter Software Engineer specializing in memory-safe media feeds, Clean Architecture (BLoC/GetIt), offline-first caching, and automated GitHub Actions CI/CD for agencies and product teams.',
    ogTitle: 'Saleem Mahdi | Flutter Software Engineer',
    ogDescription:
      'Production-minded Flutter engineering: zero-OOM video pipelines, Feature-First Clean Architecture, bilingual LTR/RTL apps, and automated CI/CD.',
    localeName: 'English',
    alternateLocaleName: 'العربية',
    skipToContent: 'Skip to main content',
  },
  nav: {
    brandName: 'Saleem Mahdi',
    brandSublabel: 'Flutter Engineer',
    brandMark: 'SM',
    links: [
      { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
      { id: 'work', label: 'Case Studies', href: '#work' },
      { id: 'workflow', label: 'Workflow', href: '#workflow' },
      { id: 'faq', label: 'Engagement', href: '#faq' },
      { id: 'contact', label: 'Contact', href: '#contact' },
    ],
    themeToggle: {
      label: 'Toggle color theme',
      toLight: 'Switch to light theme',
      toDark: 'Switch to dark theme',
    },
    langToggle: {
      label: 'العربية',
      shortLabel: 'AR',
      ariaLabel: 'Switch language to Arabic',
      targetHref: '/ar/',
    },
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
    primaryCta: 'Start a conversation',
  },
  hero: {
    availabilityBadge: 'Available for agency contracts & Flutter roles',
    eyebrow: 'Software Engineer · Flutter (Mobile & Web)',
    name: 'Saleem Mahdi',
    role: 'Flutter Software Engineer',
    headline: 'Flutter engineering built for real device limits, offline networks, and clean handover.',
    subheadline:
      'CS/SE graduate building Flutter applications since 2022. I specialize in stabilizing media-heavy feeds on budget Android hardware, structuring modular Clean Architecture codebases, and automating release pipelines for software agencies and remote product teams.',
    primaryCta: 'Inspect flagship systems',
    secondaryCta: 'Work together',
    credentials: [
      { label: 'Focus', value: 'Flutter (Mobile & Web)' },
      { label: 'Experience', value: 'Building since 2022 · ~2 yrs post-grad' },
      { label: 'Core Architectures', value: 'BLoC / Cubit · GetIt · Clean Arch · GetX' },
      { label: 'Languages', value: 'Arabic (Native RTL) & English (Fluent)' },
    ],
    focusStackLabel: 'Primary Engineering Stack',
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
    sectionEyebrow: 'Who I Work With',
    sectionTitle: 'Built to slot into agency delivery or ship bilingual client products cleanly.',
    sectionIntro:
      'Different teams hire a Flutter engineer for different bottlenecks. My work centers on the two failure points that cost teams the most time: unstable runtime behavior on real user devices and tightly coupled codebases that slow down every new feature.',
    audiences: [
      {
        id: 'agencies',
        tag: 'Primary · Software Agencies',
        title: 'Reliable Flutter capacity for client delivery and codebase rescue',
        summary:
          'When an agency needs an engineer who can join mid-sprint, audit a fragile prototype, or take ownership of a module without constant supervision, predictable engineering habits matter more than flashy UI.',
        outcomes: [
          'Diagnose and eliminate native memory crashes on low-RAM client devices (such as 3 GB Android phones) without degrading UX.',
          'Retrofit Dio interceptors, OS keychain token storage, and offline caching into existing apps incrementally without requiring a full rewrite.',
          'Ship reviewable PRs backed by flutter analyze, BLoC/unit tests, and separated GitHub Actions validation workflows.',
        ],
      },
      {
        id: 'mena-clients',
        tag: 'Secondary · Gulf / MENA & Remote Teams',
        title: 'Bilingual Arabic/English apps ready for App Distribution and release',
        summary:
          'For startups and remote teams across the Gulf and MENA region, shipping an app means proper RTL layout behavior, resilient offline states on spotty connections, and clean handover.',
        outcomes: [
          'Native Arabic (RTL) and English (LTR) execution with runtime language switching and proper bidirectional layout discipline.',
          'End-to-end integration with REST backends (Laravel Sanctum) or Firebase (Auth, Crashlytics, App Distribution).',
          'Clear architectural documentation, decision logs, and scoped dependency cleanup so future developers can onboard fast.',
        ],
      },
    ],
  },
  capabilities: {
    sectionEyebrow: 'Technical Capabilities',
    sectionTitle: 'Architecture, memory safety, and release engineering.',
    sectionIntro:
      'Core systems I design, debug, and maintain across client applications.',
    stackLabel: 'Tools in active use',
    pillars: [
      {
        id: 'architecture-state',
        code: '01',
        title: 'Modular Architecture & Concurrency',
        summary:
          'Feature-First Clean Architecture separating data, domain, and presentation boundaries, paired with reactive BLoC/Cubit streams and functional Either error handling.',
        highlights: [
          'Session-scoped GetIt containers (pushNewScope / popScope) for atomic logout cleanup',
          'bloc_concurrency droppable() pagination and 300ms restartable search debouncing',
          'Optimistic UI updates with snapshot rollback and cross-screen reactive streams',
        ],
        stackTags: ['flutter_bloc', 'bloc_concurrency', 'get_it', 'dartz', 'equatable'],
      },
      {
        id: 'performance-media',
        code: '02',
        title: 'Media Pipelines & Memory Budgets',
        summary:
          'Lifecycle-safe video and image handling engineered to prevent Android MediaCodec exhaustion and GPU texture bloat under rapid scrolling.',
        highlights: [
          'Ref-counted VideoService with strict Rule of 3 active controller windows',
          'Nullable controller disposal with pending-pause guards against mid-init races',
          'memCacheWidth / memCacheHeight decode budgets and separated disk cache managers',
        ],
        stackTags: ['video_player', 'cached_network_image', 'flutter_cache_manager', 'visibility_detector'],
      },
      {
        id: 'offline-security',
        code: '03',
        title: 'Offline-First Data & Client Security',
        summary:
          'Local persistence that keeps feeds usable offline while synchronizing silently once connectivity returns, paired with proper credential storage.',
        highlights: [
          'Isar async* Stale-While-Revalidate (SWR) streams with flicker-free page patching',
          'Hive-backed local bookmarks and typed OfflineFailure network detection',
          'OS keychain tokens (flutter_secure_storage) and compile-time envied XOR obfuscation',
        ],
        stackTags: ['isar', 'hive', 'dio', 'flutter_secure_storage', 'envied'],
      },
      {
        id: 'testing-cicd',
        code: '04',
        title: 'Testing & Automated CI/CD',
        summary:
          'Separated validation, tester distribution, and production release pipelines so pull requests stay safe and releases remain repeatable.',
        highlights: [
          'Unit, repository, Dio adapter, and BLoC tests with mockito and bloc_test',
          'PR validation gates running analyze and test without exposing release secrets',
          'Obfuscated arm64 release APKs with automated Firebase Crashlytics symbol uploads',
        ],
        stackTags: ['bloc_test', 'mockito', 'http_mock_adapter', 'GitHub Actions', 'Crashlytics'],
      },
    ],
  },
  caseStudies: {
    sectionEyebrow: 'Flagship Case Studies',
    sectionTitle: 'Two production-grade Flutter systems inspected down to the service layer.',
    sectionIntro:
      'Each breakdown below reflects verified code in the repository: the concrete bottleneck, the exact class or pipeline built to fix it, and the trade-offs accepted along the way.',
    labels: {
      role: 'Role',
      scope: 'Project Scope',
      stack: 'Verified Stack',
      viewRepo: 'View GitHub Repository',
      overviewTab: 'Overview & Metrics',
      architectureTab: 'Architecture Deep-Dive',
      mediaTab: 'Demos & Screenshots',
      problemLabel: 'Problem',
      mechanismLabel: 'Implementation',
      outcomeLabel: 'Result',
      symbolsLabel: 'Key Symbols',
      highlightsHeading: 'Additional Engineering Details',
      gifsHeading: 'Interactive Flow Demos (GIFs)',
      screenshotsHeading: 'Screen Gallery',
      inspectMedia: 'Inspect full size',
      closeLightbox: 'Close preview',
      prevMedia: 'Previous item',
      nextMedia: 'Next item',
    },
    projects: [
      {
        id: 'instagram-client',
        badge: 'Flagship 01 · Performance & Refactoring',
        title: 'Social Media Architecture (Instagram UI Client)',
        subtitle: 'Offline-first, memory-bounded social feed and Reels client in Flutter',
        role: 'Flutter Architecture & Client Engineer',
        scopeNote:
          'Built the Flutter client alongside backend collaborator Mohammed Al-Ajil, who authored the Laravel / MySQL / Sanctum REST API.',
        repoUrl: 'https://github.com/saleem-15/instagram-clone',
        secondaryRepoUrl: 'https://github.com/Mohammed-Alijl/instagram-API',
        secondaryRepoLabel: 'Collaborator Backend (Laravel)',
        summary:
          'Started as a prototype with scattered HTTP calls and undisposed video controllers, then refactored incrementally into a memory-safe, offline-capable client. The focus was solving real Android hardware limits (3 GB RAM devices) and blank offline screens without rewriting the app from scratch.',
        metrics: [
          {
            label: '3 GB RAM Stability',
            value: '0 OOM crashes',
            detail: 'Verified across 100+ scroll cycles on a Samsung A12 after MediaCodec fixes',
          },
          {
            label: 'Active Decoders',
            value: 'Max 3 live',
            detail: 'Strict [i-1, i, i+1] Rule of 3 controller window on Home & Reels',
          },
          {
            label: 'Bitmap Memory',
            value: '~40% reduction',
            detail: 'Peak memory drop on Pixel 4a via memCacheWidth / memCacheHeight decode caps',
          },
          {
            label: 'Pre-Caching',
            value: '2 items ahead',
            detail: 'Background video download + Reels i+1 warm controller pre-init',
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
            label: 'Video Memory & Rule of 3',
            headline: 'Eliminating Android MediaCodec OOM crashes on 3 GB RAM devices',
            problem:
              'Scrolling through 50+ mixed-media posts and full-screen Reels exhausted hardware MediaCodec decoder surfaces and GPU texture memory, causing Out of Memory crashes on devices with 3 GB RAM or less.',
            mechanism:
              'Built a centralized ref-counted VideoService (GetxService) backed by CustomCacheManager (50 objects, 3-day TTL) with 0-byte file purge and PlatformException network fallback. HomeController and ReelsController enforce _enforceRuleOfThree(currentIndex), disposing every MyVideoController outside {i-1, i, i+1}, while MyVideoController sets _controller = null on disposal and uses _pendingPause plus a 200ms VisibilityDetector debounce to stop mid-init playback races.',
            outcome:
              'OOM crashes dropped to zero across 100+ scroll cycles on a Samsung A12. Transitions stay instant via 2-ahead pre-caching (_preCacheAhead) and warm i+1 controller initialization, while tab switches trigger cleanupAllVideos().',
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
            label: 'Isar SWR Stream',
            headline: 'Instant local feed startup with flicker-free background refresh',
            problem:
              'Direct API-only fetching left users staring at loading spinners on cold start or blank error screens on offline launches.',
            mechanism:
              'fetchPostsService returns a Dart async* Stream<PaginatedResult<Post>>. For page 1, it yields the top 20 posts from FeedCacheService (Isar @collection schemas) immediately, then fetches fresh data over Dio, updates Isar inside writeTxn(), and emits a second result. HomeController resolves the PagingController future on the first emission and patches pages[0] in place via copyWith().',
            outcome:
              'The feed renders from local disk on launch, swaps in fresh API data without resetting scroll position or rebuilding the entire list, and falls back gracefully when offline.',
            codeSymbols: [
              'fetchPostsService',
              'FeedCacheService.cacheHomeFeed',
              'HomeController.fetchPosts',
              'PagingController',
            ],
          },
          {
            id: 'security-boundary',
            label: 'Security & Error Boundary',
            headline: 'OS keychain auth and global zone crash containment',
            problem:
              'Early prototype code stored auth tokens in plaintext SharedPreferences and left async errors unhandled.',
            mechanism:
              'StorageService moved Sanctum bearer tokens into FlutterSecureStorage (OS keychain) with an in-memory _cachedToken for synchronous Dio interceptor reads. main.dart wraps startup in runZonedGuarded, routes widget errors through FlutterError.onError and MyErrorWidget, and filters logs through environment-gated AppLogger.',
            outcome:
              'Tokens never touch plaintext local preferences, API errors map cleanly to typed AppException / ApiResult<T> values, and unhandled async failures are caught before crashing the Dart isolate.',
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
          'Incremental legacy refactoring: upgraded networking, token storage, video disposal, and offline caching in-place while keeping existing screens shipping.',
          'Separated cache budgets: ImageCacheService (200 objects, 7-day TTL) isolated from CustomCacheManager video cache (50 objects, 3-day TTL) so images never evict pre-cached Reels.',
          'Optimistic like and save mutations with rollback on API failure.',
        ],
        mediaCaptions: [
          {
            id: 'home-feed-demo',
            kind: 'gif',
            title: 'Offline Launch & Isar SWR Feed',
            caption: 'Launches without Wi-Fi, renders cached Isar posts immediately, and scrolls the feed cleanly.',
            alt: 'Animated demo of offline app launch and cached Isar home feed scrolling',
          },
          {
            id: 'reels-demo',
            kind: 'gif',
            title: 'Reels Pre-Initialized Playback',
            caption: 'Vertical Reels swipe with warm i+1 pre-initialization and Rule of 3 controller disposal.',
            alt: 'Animated demo of vertical Reels playback',
          },
          {
            id: 'stories-demo',
            kind: 'gif',
            title: 'Stories Auto-Advance',
            caption: 'Story viewer using pausable_timer for hold-to-pause and swipe navigation.',
            alt: 'Animated demo of Stories viewer with pause and resume',
          },
          {
            id: 'quick-peek-demo',
            kind: 'gif',
            title: 'Explorer Long-Press Quick Peek',
            caption: 'Hold-to-preview gesture in the Explorer grid without leaving the scroll context.',
            alt: 'Animated demo of Explorer long-press quick peek',
          },
          {
            id: 'offline-mode-demo',
            kind: 'gif',
            title: 'Double-Tap to Like (Optimistic UI)',
            caption: 'Animated heart overlay with immediate optimistic like state and rollback protection on failure.',
            alt: 'Animated demo of double-tap to like interaction on a home feed post',
          },
          {
            id: 'home',
            kind: 'screenshot',
            title: 'Home Feed',
            caption: 'Main feed layout with story tray and mixed-media post cards.',
            alt: 'Screenshot of the Home feed screen',
          },
          {
            id: 'post-on-home-feed',
            kind: 'screenshot',
            title: 'Carousel Post in Feed',
            caption: 'Multi-media post card with carousel indicator and action bar.',
            alt: 'Screenshot of a carousel post inside the Home feed',
          },
          {
            id: 'reel',
            kind: 'screenshot',
            title: 'Reels Player',
            caption: 'Full-screen vertical video player with overlay metadata and actions.',
            alt: 'Screenshot of the Reels full-screen player',
          },
          {
            id: 'story',
            kind: 'screenshot',
            title: 'Story Viewer',
            caption: 'Segmented progress bars and full-bleed story presentation.',
            alt: 'Screenshot of the Story viewer screen',
          },
          {
            id: 'explorer',
            kind: 'screenshot',
            title: 'Explorer Grid',
            caption: 'Discovery grid constrained with memCacheWidth image decode budgets.',
            alt: 'Screenshot of the Explorer discovery grid',
          },
          {
            id: 'comments',
            kind: 'screenshot',
            title: 'Comments Sheet',
            caption: 'Post comments view with reply layout and input bar.',
            alt: 'Screenshot of the Comments screen',
          },
          {
            id: 'profile',
            kind: 'screenshot',
            title: 'User Profile',
            caption: 'Profile header, follower counts, and user post grid.',
            alt: 'Screenshot of the User Profile screen',
          },
          {
            id: 'followers',
            kind: 'screenshot',
            title: 'Followers List',
            caption: 'Follow management screen synced with Laravel Sanctum endpoints.',
            alt: 'Screenshot of the Followers list screen',
          },
          {
            id: 'edit-profile',
            kind: 'screenshot',
            title: 'Edit Profile',
            caption: 'Profile editing form with avatar upload and field validation.',
            alt: 'Screenshot of the Edit Profile screen',
          },
          {
            id: 'quick-peek',
            kind: 'screenshot',
            title: 'Quick Peek Overlay',
            caption: 'Modal post preview triggered on long press from Explorer.',
            alt: 'Screenshot of the Quick Peek preview overlay',
          },
        ],
      },
      {
        id: 'nuntium',
        badge: 'Flagship 02 · Clean Architecture & CI/CD',
        title: 'Nuntium: Clean Architecture News Client',
        subtitle: 'Modular BLoC news reader with scoped DI, optimistic sync, and automated releases',
        role: 'Sole Flutter Engineer (Architecture, Tests, CI/CD)',
        scopeNote:
          'Designed, tested, and automated solo in Flutter 3.38 / Dart 3.10 with documented testing and CI trade-off logs.',
        repoUrl: 'https://github.com/saleem-15/new_nuntium',
        summary:
          'A strictly layered Feature-First Clean Architecture news client engineered for long-term maintainability. Every feature isolates data, domain, and presentation behind functional Either<Failure, Success> boundaries, paired with session-scoped dependency injection, BLoC concurrency transformers, unit tests, and a 3-stage GitHub Actions release pipeline.',
        metrics: [
          {
            label: 'Test Coverage',
            value: '11 test suites',
            detail: '21 files under test/ (suites, mockito mocks, http_mock_adapter, fakes)',
          },
          {
            label: 'CI/CD Pipeline',
            value: '3 workflows',
            detail: 'PR validation gate, Dev Firebase Distribution, obfuscated Prod release',
          },
          {
            label: 'Session Isolation',
            value: 'Atomic popScope',
            detail: 'User-specific BLoCs & repos disposed cleanly on logout via GetIt scopes',
          },
          {
            label: 'Localization',
            value: 'EN + AR (LTR/RTL)',
            detail: 'Runtime locale and layout direction switching via easy_localization',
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
            label: 'Scoped DI & BLoC Concurrency',
            headline: 'Zero stale session leaks and race-free pagination/search',
            problem:
              'Global singletons leak previous user state after logout, while rapid scrolling or typing fires duplicate pagination calls and out-of-order search responses.',
            mechanism:
              'dependency_injection.dart separates stateless app infrastructure (Firebase, ApiClient, AuthRepository, CrashReporter) from mutable session dependencies inside GetIt.pushNewScope(scopeName: "user_session"), calling popScope() atomically on sign-out. In HomeBloc, HomeNextPageRequested uses bloc_concurrency droppable() to ignore overlapping scroll triggers, while HomeSearchSubmitted uses a custom 300ms _debounceRestartable transformer.',
            outcome:
              'Signing out clears all user-scoped state in one call without resetting app adapters, and feed pagination/search remains deterministic under rapid user input.',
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
            label: 'Optimistic Sync & Auth',
            headline: 'Instant bookmark state across screens and auto-polled email verification',
            problem:
              'Waiting on storage writes before updating bookmark icons makes feeds feel sluggish, and toggling a bookmark inside Article Details can leave the Home feed out of sync.',
            mechanism:
              'HomeBloc tracks _inFlightToggles to block double-taps, flips isSaved optimistically, rolls back to the pre-toggle snapshot on failure, and subscribes to WatchBookmarksChangesUseCase so edits on ArticleDetailsView sync straight back to the feed. Bookmarks persist offline in Hive. Auth supports Google, Facebook, and email/password, with EmailVerificationCubit polling Firebase every 3 seconds via Timer.periodic.',
            outcome:
              'Bookmark interactions respond on tap, never drift between screens, and new users advance past email verification automatically without manual refreshes.',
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
            label: 'Tests, Security & 3-Stage CI/CD',
            headline: 'Hardened secrets, documented test decisions, and obfuscated APKs',
            problem:
              'Bundling .env files as Flutter assets leaks API keys inside APKs, and running release workflows on PRs wastes CI minutes and risks secret exposure.',
            mechanism:
              'Replaced flutter_dotenv with envied (@EnviedField(obfuscate: true)) for compile-time XOR obfuscation. Split GitHub Actions into validate-pr.yml (mock secrets, backup/restore pre-committed generated files around build_runner --force-jit, flutter analyze, flutter test), release-dev.yml (Firebase App Distribution via Service Account), and release-main.yml (arm64 --obfuscate --split-debug-info APK + Crashlytics symbol upload + GitHub Release).',
            outcome:
              '11 unit, data-source (http_mock_adapter), and BLoC test suites verify behavior before merge, with non-obvious fixes captured in docs/TESTING_DECISIONS.md and docs/CI_DECISIONS.md.',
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
          'Caught and fixed a real BookmarksCubit constructor emission race (using scheduleMicrotask) instead of loosening blocTest assertions.',
          'Decoupled ErrorHandler from FirebaseCrashlytics behind a CrashReporter interface registered in GetIt for clean unit testing.',
          'Runtime Arabic (RTL) and English (LTR) switching verified across feeds, bookmarks, and auth flows.',
        ],
        mediaCaptions: [
          {
            id: 'articles-infinite-scrolling-demo',
            kind: 'gif',
            title: 'Paginated Infinite Scrolling',
            caption: 'HomeBloc pagination throttled with droppable() concurrency to prevent duplicate page requests.',
            alt: 'Animated demo of infinite article scrolling in Nuntium',
          },
          {
            id: 'bookmark-article-demo',
            kind: 'gif',
            title: 'Optimistic Bookmarks & Offline Sync',
            caption: 'Instant bookmark toggle backed by Hive storage and reactive cross-screen stream sync.',
            alt: 'Animated demo of optimistic article bookmarking in Nuntium',
          },
          {
            id: 'change-language-demo',
            kind: 'gif',
            title: 'Runtime EN / AR (LTR / RTL) Switch',
            caption: 'Instant language and layout direction switching powered by easy_localization.',
            alt: 'Animated demo of runtime LTR and RTL language switching in Nuntium',
          },
          {
            id: 'google-sign-in-demo',
            kind: 'gif',
            title: 'Google Sign-In & Scoped Session Init',
            caption: 'Firebase Auth flow initializing the user_session GetIt scope upon login.',
            alt: 'Animated demo of Google Sign-In flow in Nuntium',
          },
        ],
      },
    ],
  },
  workflow: {
    sectionEyebrow: 'How I Deliver',
    sectionTitle: 'Disciplined engineering workflow, accelerated by AI without sacrificing architecture.',
    sectionIntro:
      'Speed only helps a client or agency if the code stays readable six months later. My workflow pairs structured architectural boundaries with modern AI-assisted execution.',
    principles: [
      {
        step: '01',
        title: 'Boundary & Failure-Mode Design First',
        description:
          'Before writing widgets, I define state lifecycles, dependency scopes, error types (Either or sealed results), and device constraints like decoder or image memory caps.',
      },
      {
        step: '02',
        title: 'Incremental Refactoring Over Risky Rewrites',
        description:
          'When joining an existing app, I isolate the highest-risk failure points first (auth token storage, network error mapping, controller disposal) while keeping features deliverable.',
      },
      {
        step: '03',
        title: 'Decision Logs & Reproducible CI Gates',
        description:
          'Non-obvious fixes, test seams, and CI workarounds are documented in the repo alongside automated analyze and test checks so the next engineer never hits the same trap twice.',
      },
    ],
    aiDelivery: {
      eyebrow: 'AI-Accelerated Delivery',
      title: 'Using AI coding agents under strict architectural control',
      summary:
        'In modern delivery workflows, including AI-directed web builds outside my Flutter work, I use AI tools to accelerate boilerplate, test scaffolding, and repetitive refactors while keeping architectural ownership completely human.',
      guardrails: [
        {
          title: 'Spec-driven prompts before code generation',
          detail:
            'Models work from explicit layer contracts, naming rules, and edge-case checklists rather than vague feature requests.',
        },
        {
          title: 'Human ownership of state & lifecycles',
          detail:
            'Every generated BLoC event, GetIt scope boundary, stream subscription, and controller disposal path is reviewed manually.',
        },
        {
          title: 'Automated gates on every change',
          detail:
            'Nothing merges without passing flutter analyze, unit/BLoC tests, and real-device checks for memory and layout direction.',
        },
      ],
    },
  },
  faq: {
    sectionEyebrow: 'Engagement & FAQ',
    sectionTitle: 'Working together with agencies and product teams.',
    sectionIntro:
      'Clear expectations for contract delivery, team integration, and technical scope.',
    modelsHeading: 'Engagement Models',
    engagementModels: [
      {
        id: 'agency-reinforcement',
        title: 'Agency Contract / Team Reinforcement',
        fit: 'Best for software agencies with active Flutter client backlogs',
        details:
          'Plug directly into your Git workflow, Jira/Linear sprints, and PR reviews to deliver features, stabilize legacy modules, or set up CI/CD.',
      },
      {
        id: 'project-delivery',
        title: 'End-to-End Flutter Client Delivery',
        fit: 'Best for MENA startups & teams pairing Flutter with REST or Firebase',
        details:
          'Full client implementation from Clean Architecture setup through bilingual LTR/RTL polish, Crashlytics, and App Distribution / store-ready builds.',
      },
      {
        id: 'full-time-remote',
        title: 'Full-Time / Long-Term Flutter Role',
        fit: 'Best for product teams hiring a dedicated mobile engineer',
        details:
          'Long-term ownership of Flutter architecture, automated test coverage, and release reliability across Android, iOS, and Web.',
      },
    ],
    faqHeading: 'Common Questions',
    items: [
      {
        question: 'Can you work inside an existing GetX or legacy codebase, or only greenfield Clean Architecture?',
        answer:
          'Both. Nuntium is greenfield Feature-First Clean Architecture with BLoC/Cubit and GetIt scopes, while the Instagram UI Client started as a prototype and was refactored incrementally in GetX to add Isar SWR caching, Dio interceptors, OS keychain storage, and zero-OOM video management without breaking existing screens.',
      },
      {
        question: 'How do you handle Arabic RTL and English LTR in production Flutter apps?',
        answer:
          'I build with directional awareness from day one: runtime locale switching (easy_localization or GetX translations), directional padding and alignment, proper text direction overrides for phone numbers or code strings, and testing both RTL and LTR layouts before release.',
      },
      {
        question: 'How do you verify stability before handing off a build to QA or clients?',
        answer:
          'Every PR passes flutter analyze and unit/BLoC tests in GitHub Actions, dev branches deploy automatically to Firebase App Distribution for device testing, and release builds enable Dart obfuscation plus Crashlytics symbol uploads.',
      },
      {
        question: 'Do you build backends too, or collaborate with backend teams?',
        answer:
          'My focus is the Flutter client (mobile and web). I regularly integrate against custom REST APIs (such as collaborating alongside a Laravel Sanctum backend engineer) as well as Firebase Auth, Crashlytics, and App Distribution.',
      },
    ],
  },
  contact: {
    sectionEyebrow: 'Contact',
    sectionTitle: 'Need a dependable Flutter engineer on your next build?',
    sectionSubtitle:
      'Send a brief note about your codebase, timeline, or open role. I reply promptly in English or Arabic.',
    email: 'saleemmahdi10@gmail.com',
    copyEmailLabel: 'Copy email',
    copiedLabel: 'Email copied',
    emailActionLabel: 'Send email',
    links: [
      {
        id: 'email',
        label: 'Email',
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
    responseNote: 'Available for remote contracts, agency partnerships, and Flutter engineering roles.',
  },
  footer: {
    name: 'Saleem Mahdi',
    role: 'Software Engineer · Flutter (Mobile & Web)',
    copyright: '© 2026 Saleem Mahdi. Engineered with verified project metrics.',
    builtWith: 'Static bilingual Astro build (EN / AR)',
    backToTop: 'Back to top',
    localeNote: 'Switch to العربية',
  },
};
