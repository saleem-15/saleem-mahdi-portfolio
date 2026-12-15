import type { PortfolioDictionary } from './types';

export const en: PortfolioDictionary = {
  meta: {
    lang: 'en',
    dir: 'ltr',
    title: 'Saleem Mahdi | Flutter Developer',
    description:
      'Flutter developer since 2022. I build apps that stay stable on modest Android phones, work offline, and are easy to hand over. Arabic and English.',
    ogTitle: 'Saleem Mahdi | Flutter Developer',
    ogDescription:
      'Flutter apps tested on real phones: stable video feeds on 3 GB RAM phones, a bilingual news app, tests and automated releases on GitHub.',
    localeName: 'English',
    alternateLocaleName: 'العربية',
    skipToContent: 'Skip to main content',
  },
  nav: {
    brandName: 'Saleem Mahdi',
    brandSublabel: 'Flutter Developer',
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
    primaryLabel: 'Primary',
    mobileLabel: 'Mobile',
    navigationLabel: 'Navigation',
    primaryCta: 'Start a conversation',
  },
  hero: {
    availabilityBadge: 'Available for new Flutter work · Remote',
    eyebrow: 'Flutter developer',
    name: 'Saleem Mahdi',
    role: 'Flutter Developer',
    headline: 'I build Flutter apps that hold up on real phones.',
    subheadline:
      'I help agencies and MENA teams fix video feeds that crash on phones with 3 GB of RAM, add offline caching, and set up tests and releases for a clean handover. Building Flutter apps since 2022, I am now looking for my first agency or client work. I work in Arabic and English.',
    primaryCta: 'See the apps',
    secondaryCta: 'Start a conversation',
    credentials: [
      { label: 'Focus', value: 'Flutter (Mobile)' },
      { label: 'Experience', value: 'Building Flutter apps since 2022' },
      { label: 'How I structure apps', value: 'BLoC / Cubit · GetIt · Clean Architecture · GetX' },
      { label: 'Languages', value: 'Arabic (native) · English (fluent)' },
    ],
    proofChips: [
      { label: 'No OOM crashes seen in my Samsung A12 (3 GB) test', href: '#instagram-client' },
      { label: 'EN/AR runtime RTL switch in Nuntium', href: '#nuntium' },
      { label: '11 test suites · 3 CI workflows in Nuntium', href: '#nuntium' },
    ],
    focusStackLabel: 'Tools I use every week, across the two projects below',
    focusStackItems: [
      'Dart 3 / Flutter',
      'BLoC & Cubit',
      'GetIt Scoped DI',
      'Isar / Hive',
      'Dio Interceptors',
      'GitHub Actions CI/CD',
      'Firebase Auth & Crashlytics',
    ],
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
  positioning: {
    sectionEyebrow: 'Who I work with',
    sectionTitle: 'Two ways I usually work with people',
    sectionIntro:
      'I am looking for my first agency or client work, with software agencies and small product teams in the Gulf and the wider MENA region. The projects below show the kind of work I am ready to do:',
    audiences: [
      {
        id: 'agencies',
        tag: 'Agencies · contract work or extra hands',
        title: 'Help shipping a client app, or untangling one that keeps breaking',
        summary:
          'I can join a sprint, take a module off your plate, or look into why an app crashes on cheaper Android phones. I keep changes small enough to review quickly, and I add tests around the parts I touch.',
        outcomes: [
          'Find and fix the memory crashes that show up on 3 GB phones, then show you the scroll test that proves it.',
          'Add offline caching, secure token storage, and better network error handling to an existing app, in place, without stopping your roadmap for a rewrite.',
          'Open pull requests that pass flutter analyze and tests in GitHub Actions before you even review them.',
        ],
      },
      {
        id: 'mena-clients',
        tag: 'Founders & teams · Gulf / MENA, remote',
        title: 'An Arabic-and-English app, built and handed over properly',
        summary:
          'For a new app I build the Flutter side end to end: the screens, the connection to your backend or Firebase, Arabic RTL layout that actually mirrors, and a release build you can put in front of users. You get documented code the next developer can continue with.',
        outcomes: [
          'Arabic (RTL) and English (LTR) in one app, switchable at runtime. I test the layout in both directions.',
          'Works on shaky connections: content shows from the local cache while fresh data loads behind it.',
          'A handover I would want to receive: short decision notes, a clean dependency tree, and no surprise files.',
        ],
      },
    ],
  },
  capabilities: {
    sectionEyebrow: 'What I can do for you',
    sectionTitle: 'Four things I do, shown in the projects below',
    sectionIntro:
      'These come up in almost every project below. Use the link on each card to jump to the project proof.',
    stackLabel: 'Tools in active use',
    proofLinkLabel: 'See the project proof',
    pillars: [
      {
        id: 'architecture-state',
        code: '01',
        title: 'Structuring an app so it stays easy to change',
        summary:
          'I split apps into features with clear layers (data, domain, presentation) and use BLoC/Cubit for state. Errors come back as typed values, so a screen does not have to guess what went wrong.',
        highlights: [
          'Session-scoped GetIt containers (pushNewScope / popScope) for atomic logout cleanup',
          'bloc_concurrency droppable() pagination and 300ms restartable search debouncing',
          'Optimistic UI updates with snapshot rollback and cross-screen reactive streams',
        ],
        stackTags: ['flutter_bloc', 'bloc_concurrency', 'get_it', 'equatable'],
      },
      {
        id: 'performance-media',
        code: '02',
        title: 'Video and images without the crashes',
        summary:
          'Phones run out of memory when too many video players stay alive or images decode at full size. I cap both, dispose controllers the moment they leave the screen, and test on a 3 GB phone.',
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
        title: 'Offline support and safe login storage',
        summary:
          'Content saved on the phone shows instantly when the app opens, then refreshes in the background. Login tokens live in the device keychain, not in plaintext files.',
        highlights: [
          'Isar async* Stale-While-Revalidate (SWR) streams with flicker-free page patching',
          'Hive-backed local bookmarks and clear network-state handling offline',
          'OS keychain tokens (flutter_secure_storage) and compile-time envied XOR obfuscation',
        ],
        stackTags: ['isar', 'hive', 'dio', 'flutter_secure_storage', 'envied'],
      },
      {
        id: 'testing-cicd',
        code: '04',
        title: 'Tests and automated releases',
        summary:
          'In Nuntium, every pull request runs analysis and tests before merging. GitHub Actions builds releases with obfuscation and uploads crash-report symbols, so anyone on the team can rebuild them.',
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
    sectionEyebrow: 'Case studies',
    sectionTitle: 'Two Flutter apps I built, explained plainly',
    sectionIntro:
      'For each app: what was hard, what I did about it, and how I checked it worked. The source is on GitHub if you want to read the code yourself.',
    labels: {
      role: 'Role',
      scope: 'Project Scope',
      stack: 'Stack used in this project',
      viewRepo: 'View GitHub Repository',
      overviewTab: 'Overview & Metrics',
      architectureTab: 'Architecture explained',
      mediaTab: 'Demos & Screenshots',
      problemLabel: 'Problem',
      mechanismLabel: 'Implementation',
      outcomeLabel: 'Result',
      symbolsLabel: 'Key Symbols',
      highlightsHeading: 'Engineering details',
      gifsHeading: 'Interactive Flow Demos (GIFs)',
      screenshotsHeading: 'Screen Gallery',
      inspectMedia: 'Inspect full size',
      opensNewTab: '(opens in new tab)',
      closeLightbox: 'Close preview',
      prevMedia: 'Previous item',
      nextMedia: 'Next item',
    },
    projects: [
      {
        id: 'instagram-client',
        badge: 'App 01 · Fixing crashes on low-end phones',
        title: 'Instagram-style social app',
        subtitle: 'A feed-and-Reels app I built to stress-test keeping heavy media apps stable on cheap phones',
        role: 'Flutter client developer',
        scopeNote:
          'I built the Flutter app. Mohammed Al-Ajil, a backend developer I worked with, wrote the Laravel / MySQL / Sanctum API it talks to.',
        repoUrl: 'https://github.com/saleem-15/instagram-clone',
        secondaryRepoUrl: 'https://github.com/Mohammed-Alijl/instagram-API',
        secondaryRepoLabel: 'Backend by Mohammed Al-Ajil (Laravel)',
        summary:
          'I built this social feed and Reels app in Flutter, using the Laravel backend above. The first version crashed on phones with little RAM and showed a blank screen when opened offline. Instead of starting over, I fixed it piece by piece: video players that were never disposed, images decoding at full size, and no local cache. In my Samsung A12 test (3 GB RAM), it completed 100+ scrolls without an OOM crash, and the feed opens instantly from local storage.',
        metrics: [
          {
            label: '3 GB RAM Stability',
            value: 'No OOM crashes seen',
            detail: 'My test: 100+ scrolls through feed and Reels on a Samsung A12 (3 GB) after the MediaCodec fixes',
          },
          {
            label: 'Active Decoders',
            value: 'Max 3 live',
            detail: 'Strict [i-1, i, i+1] Rule of 3 controller window on Home & Reels',
          },
          {
            label: 'Image Memory',
            value: 'Decode caps',
            detail: 'Images decode at display size (memCacheWidth / memCacheHeight caps) instead of full resolution',
          },
          {
            label: 'Pre-Caching',
            value: 'Next item ready',
            detail: 'Next Reel pre-initialized (i+1), and the next video downloads in the background',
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
            headline: 'Fixing Android MediaCodec OOM crashes on 3 GB RAM phones',
            problem:
              'Scrolling through 50+ mixed-media posts and full-screen Reels exhausted hardware MediaCodec decoder surfaces and GPU texture memory, causing Out of Memory crashes on my 3 GB Samsung A12 test phone.',
            mechanism:
              'I built a ref-counted VideoService backed by a custom cache manager (50 files, three-day expiry). Empty files are removed, and network failures fall back to fetching online. HomeController and ReelsController keep only the current player and its immediate neighbours alive, the [i-1, i, i+1] window. On disposal, MyVideoController sets its controller to null. A pending-pause guard and a 200 ms visibility debounce prevent playback during initialization.',
            outcome:
              'No OOM crash showed in my 100+ scroll test on the Samsung A12. The next Reel is pre-initialized, and switching tabs triggers cleanupAllVideos().',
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
              'Tokens are stored in secure storage instead of plaintext preferences. API errors map to typed AppException / ApiResult<T> values, and unhandled async failures are caught before crashing.',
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
          'I upgraded the networking, token storage, video cleanup, and offline cache one piece at a time. The screens already built kept working throughout.',
          'Images and videos use separate caches (images: 200 files, 7 days; video: 50 files, 3 days), so scrolling photos does not evict a Reel that is about to play.',
          'Like and save update instantly on screen, then roll back quietly if the server call fails.',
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
            caption: 'Story viewer with hold-to-pause and swipe navigation.',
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
        badge: 'App 02 · Built solo, Arabic + English',
        title: 'Nuntium: a news reader app',
        subtitle: 'A bilingual (Arabic/English) news app with bookmarks, tests, and automated releases',
        role: 'Built it on my own: app, tests, and release setup',
        scopeNote:
          'Solo project in Flutter 3.38 / Dart 3.10. I kept notes on the testing and CI decisions in the repo (docs/TESTING_DECISIONS.md, docs/CI_DECISIONS.md).',
        repoUrl: 'https://github.com/saleem-15/new_nuntium',
        summary:
          'A news reader I designed and built on my own to stress-test how a larger Flutter app is structured: features split into data, domain, and presentation layers, each user session cleaned up on logout, bookmarks that update instantly and stay in sync between screens, and three GitHub Actions workflows that check, distribute, and release the app. It switches between Arabic (RTL) and English (LTR) at runtime.',
        metrics: [
          {
            label: 'Test Coverage',
            value: '11 test suites',
            detail: '21 files under test/ (suites, mockito mocks, http_mock_adapter, fakes)',
          },
          {
            label: 'CI/CD Pipeline',
            value: '3 workflows',
            detail: 'PR validation gate, dev Firebase Distribution, obfuscated prod release',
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
            headline: 'No user state carries over after logout, and pagination and search stay predictable under rapid input',
            problem:
              'Global singletons leak previous user state after logout, while rapid scrolling or typing fires duplicate pagination calls and out-of-order search responses.',
            mechanism:
              'dependency_injection.dart separates app-level services (Firebase, ApiClient, AuthRepository, CrashReporter) from session dependencies inside GetIt.pushNewScope(scopeName: "user_session"). On sign-out, popScope() removes that scope. In HomeBloc, HomeNextPageRequested uses bloc_concurrency droppable() to ignore overlapping scroll triggers. HomeSearchSubmitted uses a custom 300 ms _debounceRestartable transformer.',
            outcome:
              'Signing out clears user-scoped state in one call without resetting app-level services. Feed pagination and search stay predictable under rapid input.',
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
              'HomeBloc tracks _inFlightToggles to block double-taps, flips isSaved optimistically, and rolls back to the pre-toggle snapshot on failure. It subscribes to WatchBookmarksChangesUseCase so edits on ArticleDetailsView sync back to the feed. Bookmarks persist offline in Hive. Auth supports Google and email/password, with EmailVerificationCubit polling Firebase every 3 seconds via Timer.periodic.',
            outcome:
              'Bookmark interactions respond on tap and stay in sync between screens. New users advance past email verification automatically, without a manual refresh.',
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
            headline: 'Secrets encoded at build time, documented test decisions, and obfuscated APKs',
            problem:
              'Bundling .env files as Flutter assets leaks API keys inside APKs, and running release workflows on PRs wastes CI minutes and risks secret exposure.',
            mechanism:
              'I replaced flutter_dotenv with envied (@EnviedField(obfuscate: true)) so secrets are XOR-obfuscated at compile time. GitHub Actions is split into three workflows. validate-pr.yml uses mock secrets, backs up and restores generated files around build_runner --force-jit, then runs flutter analyze and flutter test. release-dev.yml distributes to Firebase App Distribution. release-main.yml builds an obfuscated arm64 APK, uploads Crashlytics symbols, and creates a GitHub Release.',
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
          'I caught a real timing bug in BookmarksCubit (it emitted state before listeners were ready) and fixed it with scheduleMicrotask instead of weakening the test.',
          'Crash reporting sits behind a small CrashReporter interface, so unit tests use a fake instead of Firebase.',
          'I tested the Arabic/English switch on the feed, bookmarks, and login screens. The layout mirrors properly in both.',
        ],
        mediaCaptions: [
          {
            id: 'articles-infinite-scrolling-demo',
            kind: 'gif',
            title: 'Paginated Infinite Scrolling',
            caption: 'HomeBloc pagination uses droppable() so duplicate page requests are dropped.',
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
            caption: 'Instant language and layout direction switching, using easy_localization.',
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
    sectionEyebrow: 'My process',
    sectionTitle: 'How I work on a project',
    sectionIntro:
      'Three habits, in order. They keep the code in the projects above ready for the next change.',
    principles: [
      {
        step: '01',
        title: 'Plan for failure first',
        description:
          'Before I write widgets, I decide how state lives and dies, what depends on what, how errors come back to the screen, and what the phone can actually afford in memory. Most bugs I meet later are design questions I skipped here.',
      },
      {
        step: '02',
        title: 'Fix in small steps',
        description:
          'On an existing app I start with the riskiest part (usually token storage, network errors, or undisposed video controllers) and change one thing at a time. Working screens keep working while I do it.',
      },
      {
        step: '03',
        title: 'Write decisions down, automate the checks',
        description:
          'Tricky fixes and CI workarounds go into a short note in the repo. In Nuntium, analysis and tests run in GitHub Actions on every pull request, so the next person does not make the same mistake.',
      },
    ],
    aiDelivery: {
      eyebrow: 'AI tools',
      title: 'How I use AI coding tools',
      summary:
        'I use AI tools for boilerplate and test scaffolding, in Flutter and in web work outside it (this site included). The architecture decisions stay mine, and I review everything a tool generates before it goes in.',
      guardrails: [
        {
          title: 'A written spec before any code is generated',
          detail:
            'The tool follows layer rules, naming conventions, and an edge-case checklist that I wrote.',
        },
        {
          title: 'I check state and cleanup paths by hand',
          detail:
            'Every BLoC event, GetIt scope, stream subscription, and controller disposal the tool produces gets read before merging.',
        },
        {
          title: 'Nothing merges on trust',
          detail:
            'Changes still have to pass flutter analyze, the test suite, and a run on a real phone before they land.',
        },
      ],
    },
  },
  faq: {
    sectionEyebrow: 'Engagement',
    sectionTitle: 'Working with me',
    sectionIntro:
      'Price and timing depend on the app, so I will not quote figures here. These are the questions people ask first, answered straight.',
    modelsHeading: 'Ways we can work together',
    engagementModels: [
      {
        id: 'agency-reinforcement',
        title: 'Contract work for agencies',
        fit: 'For agencies with Flutter work in their backlog',
        details:
          'I join your Git workflow, sprint board, and code reviews. Good fits: shipping features, stabilizing a shaky module, or setting up tests and CI where there were none.',
      },
      {
        id: 'project-delivery',
        title: 'Building your app end to end',
        fit: 'For founders in the Gulf/MENA with a REST backend or Firebase',
        details:
          'I build the Flutter app from the first screen to a distributable build: Arabic/English included, crash reporting wired up, and a handover note for whoever maintains it next.',
      },
      {
        id: 'full-time-remote',
        title: 'A longer-term remote role',
        fit: 'For product teams hiring a dedicated Flutter developer',
        details:
          'Ongoing responsibility for the Flutter app, including new features, test coverage, and Android releases. I have not shipped an iOS build yet, so I would flag iOS needs before agreeing a timeline.',
      },
    ],
    faqHeading: 'Common Questions',
    items: [
      {
        question: 'Can you work inside an existing GetX or legacy codebase, or only greenfield Clean Architecture?',
        answer:
          'Both. Nuntium started from scratch with Feature-First Clean Architecture, BLoC/Cubit, and GetIt scopes. The Instagram-style social app started as a rough prototype in GetX. I upgraded it in place (Isar offline caching, Dio interceptors, keychain token storage, and the video memory fixes) without breaking the screens that already worked.',
      },
      {
        question: 'How do you handle Arabic RTL and English LTR in Flutter apps?',
        answer:
          'I plan for direction from the start. The app switches locale at runtime with easy_localization or GetX translations, spacing and alignment follow the layout direction, and phone numbers and code strings keep their own direction. I test both layouts before release. This site itself is a live example: open the Arabic version.',
      },
      {
        question: 'How do you verify stability before handing off a build to QA or clients?',
        answer:
          'In Nuntium, every PR passes flutter analyze and unit/BLoC tests in GitHub Actions. Dev branches deploy to Firebase App Distribution for device testing, and release builds enable Dart obfuscation plus Crashlytics symbol uploads. I use the same gates on client work.',
      },
      {
        question: 'Do you build backends too, or collaborate with backend teams?',
        answer:
          'My focus is the Flutter client for mobile. I regularly integrate against custom REST APIs, such as working alongside a Laravel Sanctum backend engineer, as well as Firebase Auth, Crashlytics, and App Distribution.',
      },
      {
        question: 'How long will my app take?',
        answer:
          'Honestly, it depends on the screens and the backend. A focused app (a feed, a list, a login, settings in two languages) usually takes weeks. Share what you picture and I will propose milestones with dates, and warn you early if a date is at risk.',
      },
      {
        question: 'Can I try your apps before we talk?',
        answer:
          'Yes. Scroll to Case Studies above: each app has screenshots and short demos you can play, with file sizes shown before you load them. The full source is on GitHub too. If you would like an installable build to test on your own phone, email me and I will send the latest tester build.',
      },
      {
        question: 'Where do you work, and how do we stay in touch day to day?',
        answer:
          'I work remotely and reply in Arabic or English. Send me your timezone, your deadline, and how your team communicates (GitHub, Jira, Linear, Slack). I can fit into your tools, and I will tell you plainly whether I can make your timeline before we agree anything.',
      },
    ],
  },
  contact: {
    sectionEyebrow: 'Contact',
    sectionTitle: 'Tell me about your app',
    sectionSubtitle:
      'A few lines will do: what the app is, where the code stands, and when you need it. I reply in English or Arabic.',
    email: 'saleemmahdi10@gmail.com',
    copyEmailLabel: 'Copy email',
    copiedLabel: 'Email copied',
    copyFailedLabel: 'Copy did not work here. My email is:',
    emailActionLabel: 'Send email',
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
    ],
    responseNote:
      'Email is the fastest way to reach me. If you are hiring for a role, a line or two about the team and the codebase helps me reply properly.',
  },
  footer: {
    name: 'Saleem Mahdi',
    role: 'Flutter Developer',
    copyright: 'Saleem Mahdi. Project figures link to the repositories named above.',
    builtWith: 'Built with Astro · English / العربية',
    backToTop: 'Back to top',
    localeNote: 'Switch to العربية',
  },
};
