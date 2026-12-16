import type { PortfolioDictionary } from './types';

export const en: PortfolioDictionary = {
  meta: {
    lang: 'en',
    dir: 'ltr',
    title: 'Saleem Mahdi | Flutter Developer',
    description:
      'Flutter developer since 2022. I build apps that stay stable on 3 GB Android phones, work offline, and hand over cleanly. Arabic and English.',
    ogTitle: 'Saleem Mahdi | Flutter Developer',
    ogDescription:
      'Flutter apps tested on real phones: stable video feeds on 3 GB RAM phones, a bilingual news app, 11 test suites, and 3 GitHub Actions workflows.',
    localeName: 'English',
    alternateLocaleName: 'العربية',
    skipToContent: 'Skip to main content',
  },
  nav: {
    brandName: 'Saleem Mahdi',
    links: [
      { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
      { id: 'work', label: 'Case Studies', href: '#work' },
      { id: 'workflow', label: 'Workflow', href: '#workflow' },
      { id: 'faq', label: 'Working Together', href: '#faq' },
      { id: 'contact', label: 'Contact', href: '#contact' },
    ],
    langToggle: {
      label: 'العربية',
      shortLabel: 'AR',
      ariaLabel: 'Switch language to Arabic',
      targetHref: '/ar/',
    },
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
    primaryLabel: 'Primary',
    mobileLabel: 'Mobile',
    navigationLabel: 'Navigation',
    primaryCta: 'Start a conversation',
  },
  hero: {
    role: 'Flutter Developer · Available for new work · Remote',
    headline: 'I build Flutter apps that hold up on real phones.',
    subheadline:
      'I help agencies and MENA teams fix video feeds that crash on 3 GB phones, add offline caching, and ship tested releases. Building Flutter since 2022, looking for my first agency or client work. Arabic and English.',
    primaryCta: 'See the apps',
    secondaryCta: 'Start a conversation',
    proofLine:
      'Samsung A12 (3 GB): 100+ scrolls, no OOM crash · 11 test suites & 3 CI workflows · Native EN/AR RTL.',
    showcaseLabel: 'Recent work. Tap a phone to open the case study.',
    showcaseItems: [
      {
        assetId: 'hero-home',
        title: 'Home feed',
        alt: 'Home feed of my Instagram-style social app, with stories tray and posts',
      },
      {
        assetId: 'hero-reel',
        title: 'Reels player',
        alt: 'Full-screen Reels video player in my Instagram-style social app',
      },
      {
        assetId: 'hero-story',
        title: 'Story viewer',
        alt: 'Story viewer with progress bars in my Instagram-style social app',
      },
    ],
  },
  metricsBand: {
    ariaLabel: 'Key engineering facts',
    items: [
      {
        value: '3 GB',
        label: 'test phone (Samsung A12): no OOM crash seen in 100+ scrolls',
      },
      {
        value: 'Max 3',
        label: 'live video players at any moment (Rule of 3)',
      },
      {
        value: '11',
        label: 'test suites in Nuntium (21 files under test/)',
      },
      {
        value: '3',
        label: 'GitHub Actions workflows: PR gate, dev, release',
      },
    ],
  },
  capabilities: {
    sectionEyebrow: 'What I can do for you',
    sectionTitle: 'Four things I do, each shown in a real project.',
    sectionIntro: 'Jump from any capability straight to the project code and screens.',
    proofLinkLabel: 'See the project proof',
    pillars: [
      {
        id: 'architecture-state',
        code: '01',
        title: 'Apps that stay easy to change',
        summary:
          'Feature-first layers (data, domain, presentation), BLoC/Cubit state, and typed errors so a screen never has to guess what went wrong.',
        stackTags: ['flutter_bloc', 'bloc_concurrency', 'get_it', 'equatable'],
      },
      {
        id: 'performance-media',
        code: '02',
        title: 'Video and images without crashes',
        summary:
          'Ref-counted players, a strict window of live controllers, and images decoded at display size. Tested on a 3 GB phone.',
        stackTags: ['video_player', 'cached_network_image', 'flutter_cache_manager', 'visibility_detector'],
      },
      {
        id: 'offline-security',
        code: '03',
        title: 'Offline support, safe login storage',
        summary:
          'Cached content shows instantly, then refreshes behind it. Tokens live in the device keychain, not plaintext.',
        stackTags: ['isar', 'hive', 'dio', 'flutter_secure_storage', 'envied'],
      },
      {
        id: 'testing-cicd',
        code: '04',
        title: 'Tests and automated releases',
        summary:
          'Every pull request runs analysis and tests. Releases are obfuscated, with Crashlytics symbols uploaded.',
        stackTags: ['bloc_test', 'mockito', 'http_mock_adapter', 'GitHub Actions', 'Crashlytics'],
      },
    ],
  },
  caseStudies: {
    sectionEyebrow: 'Case studies',
    sectionTitle: 'Two Flutter apps, explained plainly.',
    sectionIntro:
      'What broke, what I built, and what changed on real hardware. Full source is on GitHub.',
    labels: {
      role: 'Role',
      scope: 'Scope',
      stack: 'Stack used',
      viewRepo: 'View GitHub Repo',
      problemLabel: 'Problem',
      whatIDidLabel: 'What I did',
      resultLabel: 'Result',
      screensHeading: 'Screens',
      viewAllMediaLabel: 'Play demos & see all',
      overviewTab: 'Overview & Metrics',
      architectureTab: 'Architecture explained',
      mediaTab: 'Demos & Screenshots',
      mechanismLabel: 'Implementation',
      outcomeLabel: 'Result',
      symbolsLabel: 'Key Symbols',
      highlightsHeading: 'Engineering details',
      videosHeading: 'Interactive Flow Demos (MP4)',
      screenshotsHeading: 'Screen Gallery',
      inspectMedia: 'Inspect full size',
      opensNewTab: '(opens in new tab)',
      showAllMedia: 'Show all screenshots',
      showFewerMedia: 'Show fewer',
      closeLightbox: 'Close preview',
      prevMedia: 'Previous item',
      nextMedia: 'Next item',
    },
    projects: [
      {
        id: 'instagram-client',
        badge: 'App 01 · Fixing crashes on low-end phones',
        title: 'Instagram-style social app',
        subtitle: 'A feed-and-Reels client built to stress-test heavy media on cheap Android phones.',
        role: 'Flutter client developer',
        scopeNote: 'I built the Flutter app; Mohammed Al-Ajil wrote the Laravel / MySQL / Sanctum API.',
        repoUrl: 'https://github.com/saleem-15/instagram-clone',
        secondaryRepoUrl: 'https://github.com/Mohammed-Alijl/instagram-API',
        secondaryRepoLabel: 'Backend by Mohammed Al-Ajil (Laravel)',
        problem:
          'Scrolling 50+ mixed-media posts and full-screen Reels exhausted video decoders and GPU memory, crashing a 3 GB Samsung A12 with Out of Memory errors and showing blank screens offline.',
        whatIDid:
          'Built a ref-counted VideoService with a strict [i-1, i, i+1] window of live players, nullable controllers with pending-pause guards, display-sized image decoding, OS keychain token storage, and an Isar stale-while-revalidate feed.',
        result:
          'No OOM crash seen across 100+ scrolls through the feed and Reels on the A12. The feed opens immediately from local cache, and the next Reel is pre-initialized.',
        previewScreenIds: ['home', 'reel', 'story', 'explorer'],
        ruleOfThreeDiagram: {
          title: 'Rule of 3 · Reels & feed window',
          slots: [
            { label: 'i − 1', note: 'alive, paused', state: 'paused' },
            { label: 'i · now playing', note: 'one decoder, in view', state: 'active' },
            { label: 'i + 1', note: 'pre-initialized, ready', state: 'ready' },
            { label: 'i + 2', note: 'disposed, memory freed', state: 'disposed' },
          ],
        },
        metrics: [
          {
            label: '3 GB RAM Stability',
            value: 'No OOM crashes seen',
            detail: '100+ scrolls on Samsung A12 (3 GB) after MediaCodec fixes',
          },
          {
            label: 'Active Decoders',
            value: 'Max 3 live',
            detail: 'Strict [i-1, i, i+1] Rule of 3 controller window',
          },
          {
            label: 'Image Memory',
            value: 'Decode caps',
            detail: 'memCacheWidth / memCacheHeight sized to display bounds',
          },
          {
            label: 'Pre-Caching',
            value: 'Next item ready',
            detail: 'Next Reel pre-initialized (i+1) while video downloads in background',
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
            label: 'Video Memory & Rule of 3',
            headline: 'Fixing Android MediaCodec OOM crashes on 3 GB RAM phones',
            problem:
              'Scrolling 50+ mixed-media posts and Reels exhausted hardware MediaCodec decoders and GPU texture memory on a 3 GB Samsung A12.',
            mechanism:
              'VideoService tracks active players by ref-count over a 50-file, 3-day video cache. HomeController and ReelsController keep only [i-1, i, i+1] alive. MyVideoController sets its controller to null on disposal, with a pending-pause guard and 200 ms visibility debounce.',
            outcome:
              'No OOM crash in 100+ scrolls on the A12. The next Reel pre-initializes ahead, and tab switches run cleanupAllVideos().',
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
            headline: 'Instant local feed startup, then a background refresh',
            problem:
              'API-only fetching left users on loading spinners at cold start or blank error screens offline.',
            mechanism:
              'fetchPostsService returns an async* Stream<PaginatedResult<Post>>: page 1 yields the top 20 cached Isar posts immediately, fetches fresh data via Dio, writes inside writeTxn(), and patches pages[0] in place via copyWith().',
            outcome:
              'The feed renders from disk on launch, swaps in fresh posts without resetting scroll position, and degrades cleanly offline.',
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
              'Prototype code kept auth tokens in plaintext SharedPreferences and left async errors uncaught.',
            mechanism:
              'StorageService moves Sanctum tokens to FlutterSecureStorage with an in-memory _cachedToken for synchronous Dio reads. Startup runs inside runZonedGuarded with FlutterError.onError routing to MyErrorWidget.',
            outcome:
              'Tokens never hit plaintext preferences, API errors map to typed AppException / ApiResult<T> values, and async failures are contained.',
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
          'Separated image cache (200 files, 7 days) and video cache (50 files, 3 days) so image scrolling never evicts the next Reel.',
          'Optimistic like and save actions update immediately and roll back if the server request fails.',
        ],
        mediaCaptions: [
          {
            id: 'home-feed-demo',
            kind: 'video',
            title: 'Offline Launch & Isar SWR Feed',
            caption: 'Launches without Wi-Fi, renders cached Isar posts immediately, and scrolls cleanly.',
            alt: 'Video demo of offline app launch and cached Isar home feed scrolling',
          },
          {
            id: 'reels-demo',
            kind: 'video',
            title: 'Reels Pre-Initialized Playback',
            caption: 'Vertical Reels swipe with warm i+1 pre-initialization and Rule of 3 disposal.',
            alt: 'Video demo of vertical Reels playback',
          },
          {
            id: 'stories-demo',
            kind: 'video',
            title: 'Stories Auto-Advance',
            caption: 'Story viewer with hold-to-pause and swipe navigation.',
            alt: 'Video demo of Stories viewer with pause and resume',
          },
          {
            id: 'quick-peek-demo',
            kind: 'video',
            title: 'Explorer Long-Press Quick Peek',
            caption: 'Hold-to-preview gesture in Explorer without losing scroll position.',
            alt: 'Video demo of Explorer long-press quick peek',
          },
          {
            id: 'offline-mode-demo',
            kind: 'video',
            title: 'Double-Tap to Like (Optimistic UI)',
            caption: 'Heart overlay with immediate optimistic like state and rollback on failure.',
            alt: 'Video demo of double-tap to like interaction on a home feed post',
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
            caption: 'Discovery grid constrained with memCacheWidth decode budgets.',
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
        badge: 'App 02 · Built solo, Arabic + English',
        title: 'Nuntium: a bilingual news reader',
        subtitle: 'Designed and built solo: app, 11 test suites, and 3 CI/CD workflows.',
        role: 'Solo developer (app, tests, CI/CD)',
        scopeNote: 'Flutter 3.38 / Dart 3.10. Decision notes live in docs/TESTING_DECISIONS.md and docs/CI_DECISIONS.md.',
        repoUrl: 'https://github.com/saleem-15/new_nuntium',
        problem:
          'Global singletons leak the previous user state after logout, and rapid scrolling or typing fires duplicate pagination calls and out-of-order search results.',
        whatIDid:
          'Built Feature-First Clean Architecture with BLoC/Cubit, session-scoped GetIt containers disposed on logout, droppable() pagination, 300 ms restartable search, optimistic Hive bookmarks, and a runtime EN/AR (LTR/RTL) switch.',
        result:
          'Logout clears user state in one call. 11 test suites (21 files under test/) and 3 GitHub Actions workflows gate PRs and ship obfuscated builds with Crashlytics symbols.',
        previewScreenIds: [
          'nuntium-articles-poster',
          'nuntium-bookmark-poster',
          'nuntium-language-poster',
          'nuntium-signin-poster',
        ],
        metrics: [
          {
            label: 'Test Coverage',
            value: '11 test suites',
            detail: '21 files under test/ (suites, mockito, http_mock_adapter, fakes)',
          },
          {
            label: 'CI/CD Pipeline',
            value: '3 workflows',
            detail: 'PR gate, dev Firebase Distribution, obfuscated release APK',
          },
          {
            label: 'Session Isolation',
            value: 'Atomic popScope',
            detail: 'User-scoped BLoCs and repos disposed on logout via GetIt',
          },
          {
            label: 'Localization',
            value: 'EN + AR (LTR/RTL)',
            detail: 'Runtime locale and layout mirroring via easy_localization',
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
            label: 'Scoped DI & BLoC Concurrency',
            headline: 'Clean logout teardown and predictable pagination and search',
            problem:
              'Global singletons carry stale user state across logins, and fast scrolling or typing creates duplicate requests and race conditions.',
            mechanism:
              'dependency_injection.dart isolates user dependencies inside GetIt.pushNewScope(scopeName: "user_session") and disposes them via popScope() on sign-out. HomeBloc pairs droppable() pagination with a 300 ms _debounceRestartable search transformer.',
            outcome:
              'Logout clears user state in one call without resetting app services, and feed requests stay ordered under rapid input.',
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
            headline: 'Instant cross-screen bookmarks and auto-polled email verification',
            problem:
              'Blocking UI on storage writes feels slow, and bookmark edits in Article Details can leave the feed out of sync.',
            mechanism:
              'HomeBloc tracks _inFlightToggles, toggles isSaved optimistically with snapshot rollback on failure, and listens to WatchBookmarksChangesUseCase over Hive. EmailVerificationCubit polls Firebase every 3 seconds via Timer.periodic.',
            outcome:
              'Bookmarks respond on tap and sync across screens; verified accounts advance without manual refresh.',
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
            headline: 'Build-time obfuscated secrets and gated Android releases',
            problem:
              'Bundled .env assets leak API keys inside APKs, and running release workflows on PRs wastes CI minutes and risks secrets.',
            mechanism:
              'envied XOR-obfuscates keys at compile time. GitHub Actions splits into validate-pr.yml (mock secrets, build_runner --force-jit, analyze, test), release-dev.yml (Firebase App Distribution), and release-main.yml (obfuscated arm64 APK + Crashlytics symbols).',
            outcome:
              '11 test suites verify unit, API mock, and BLoC behavior before merge, with tradeoffs logged in docs/TESTING_DECISIONS.md and docs/CI_DECISIONS.md.',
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
          'Fixed a real BookmarksCubit timing race with scheduleMicrotask instead of loosening the test.',
          'Abstracted crash reporting behind CrashReporter so unit tests swap in FakeCrashReporter without Firebase.',
        ],
        mediaCaptions: [
          {
            id: 'articles-infinite-scrolling-demo',
            kind: 'video',
            title: 'Paginated Infinite Scrolling',
            caption: 'HomeBloc pagination uses droppable() so duplicate page requests are dropped.',
            alt: 'Video demo of infinite article scrolling in Nuntium',
          },
          {
            id: 'bookmark-article-demo',
            kind: 'video',
            title: 'Optimistic Bookmarks & Offline Sync',
            caption: 'Instant bookmark toggle backed by Hive storage and cross-screen sync.',
            alt: 'Video demo of optimistic article bookmarking in Nuntium',
          },
          {
            id: 'change-language-demo',
            kind: 'video',
            title: 'Runtime EN / AR (LTR / RTL) Switch',
            caption: 'Instant language and layout direction switching via easy_localization.',
            alt: 'Video demo of runtime LTR and RTL language switching in Nuntium',
          },
          {
            id: 'google-sign-in-demo',
            kind: 'video',
            title: 'Google Sign-In & Scoped Session Init',
            caption: 'Firebase Auth flow initializing the user_session GetIt scope upon login.',
            alt: 'Video demo of Google Sign-In flow in Nuntium',
          },
        ],
      },
    ],
  },
  workflow: {
    sectionEyebrow: 'My process',
    sectionTitle: 'How I work on a project',
    sectionIntro: 'Three habits I follow in order.',
    principles: [
      {
        step: '01',
        title: 'Plan state and memory first',
        description:
          'Map state lifetimes, typed errors, and device RAM limits before writing widgets.',
      },
      {
        step: '02',
        title: 'Refactor in small steps',
        description:
          'Fix the riskiest layer first (tokens, errors, or video disposal) while working screens keep running.',
      },
      {
        step: '03',
        title: 'Document decisions, automate checks',
        description:
          'Log tricky fixes in repo notes and gate every PR with flutter analyze and tests.',
      },
    ],
    aiDelivery: {
      eyebrow: 'AI tools',
      title: 'How I use AI coding tools',
      summary:
        'AI handles boilerplate and test scaffolding; architecture stays mine and every line is reviewed.',
      guardrails: [
        {
          title: 'Written spec first',
          detail: 'Tools follow layer boundaries and edge-case checklists I define.',
        },
        {
          title: 'Hand-checked cleanup paths',
          detail: 'I inspect every BLoC event, GetIt scope, stream, and controller disposal.',
        },
        {
          title: 'Verified on CI and phone',
          detail: 'Changes pass flutter analyze, tests, and a real device run before merging.',
        },
      ],
    },
  },
  faq: {
    sectionEyebrow: 'Working together',
    sectionTitle: 'Three ways we can work.',
    sectionIntro: 'Clear scope for agencies, MENA founders, and remote product teams.',
    modelsHeading: 'Ways to work',
    engagementModels: [
      {
        id: 'agency-reinforcement',
        title: 'Extra hands on a client app',
        fit: 'Agencies · contract work',
        details:
          'Join your Git workflow and PR reviews: ship features, fix 3 GB phone crashes, or add tests and CI.',
      },
      {
        id: 'project-delivery',
        title: 'Your app, built and handed over',
        fit: 'Founders · Gulf / MENA, remote',
        details:
          'The Flutter client end to end: mirrored EN/AR layouts, offline cache, Crashlytics, and handover notes.',
      },
      {
        id: 'full-time-remote',
        title: 'A longer-term Flutter role',
        fit: 'Product teams · remote',
        details:
          'Ongoing Flutter ownership: new features, test coverage, and Android releases.',
      },
    ],
    starterOffer: {
      label: 'Start small',
      text: 'Prefer to judge my code before a bigger commitment? Start with one fixed-scope task: fix a crash or memory issue, add offline caching to one screen, or set up PR analysis and tests.',
    },
    honestyNote:
      'I have not shipped an iOS build yet, so I flag iOS needs before agreeing a timeline. No price quotes here: they depend on the app.',
  },
  contact: {
    sectionEyebrow: 'Contact',
    sectionTitle: 'Tell me about your app.',
    sectionSubtitle:
      'A few lines will do: what the app is, where the code stands, and when you need it. I reply in English or Arabic.',
    email: 'saleemmahdi10@gmail.com',
    copyEmailLabel: 'Copy email',
    copiedLabel: 'Email copied',
    copyFailedLabel: 'Copy did not work here. My email is:',
    emailActionLabel: 'saleemmahdi10@gmail.com',
    opensNewTab: '(opens in new tab)',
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
        label: 'WhatsApp',
        handle: '+972 56 724 4416',
        url: 'https://wa.me/972567244416?text=Hi%20Saleem%2C%20I%20saw%20your%20Flutter%20portfolio.%20App%20idea%20or%20codebase%20status%3A%20',
      },
    ],
    responseNote: 'Hiring? Add a line about the team and the codebase.',
  },
  footer: {
    name: 'Saleem Mahdi',
    role: 'Flutter Developer · Remote',
    copyright: 'Saleem Mahdi. Project figures link to the repositories above.',
    backToTop: 'Back to top',
  },
};
