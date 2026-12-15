# Portfolio Source of Truth — Saleem Mahdi

Last updated: 2026-12-15
Owner: Saleem Mahdi (سليم مهدي)
Status: Active v1 baseline (pending Saleem review on Open Decisions in Section 7)

---

## 1. Positioning & Core Narrative

- **Name:** Saleem Mahdi (سليم مهدي)
- **Primary Title (EN):** Saleem Mahdi | Flutter Developer
- **Primary Title (AR):** سليم مهدي | مطوّر Flutter
- **Background:** Building Flutter applications since 2022; looking for first agency/client work (no professional client experience claimed yet).
- **Contact & Profiles:**
  - Email: `saleemmahdi10@gmail.com`
  - LinkedIn: `https://www.linkedin.com/in/saleem-mahdi`
  - GitHub: `https://github.com/saleem-15`

### Positioning Thesis
Saleem builds production-minded Flutter clients focused on runtime stability, clean module boundaries, offline-first data flows, and automated delivery pipelines. Rather than presenting UI clones or surface-level prototypes, this portfolio foregrounds how he diagnoses hardware bottlenecks, enforces state and dependency lifecycles, retrofits existing codebases safely, and ships verifiable builds.

---

## 2. Audience Matrix

| Audience | Priority | What They Are Hiring For | What This Portfolio Proves | Primary Sections Serving Them |
| :--- | :--- | :--- | :--- | :--- |
| **Software Agencies (MENA & Global)** | Primary | Dependable Flutter engineers/contractors who can step into active client codebases, refactor legacy modules without breaking releases, prevent crashes on budget Android hardware, and ship clean PRs under CI checks. | Refactoring a live GetX/Dio/Isar client to zero OOM crashes on a 3 GB RAM Samsung A12; strict Feature-First Clean Architecture with BLoC/Cubit and scoped GetIt DI; 3-workflow GitHub Actions CI/CD; candid engineering trade-off logs. | Hero, Capabilities Matrix, Flagship Case Studies (Architecture Deep-Dive), Workflow & AI Delivery, Agency Engagement FAQ |
| **Gulf / MENA Freelance Clients & Remote Product Teams** | Secondary | Clear Arabic/English communication, native LTR/RTL support, reliable auth and offline caching, predictable milestone delivery, and maintainable handover. | Native bilingual Arabic (RTL) and English (LTR) experience; runtime i18n switching (`easy_localization`); Firebase Auth + social sign-in + Laravel REST integration; clean handover backed by documentation and tests. | Hero, Value Prop Split, Flagship Media Demos, Contact & Engagement Model |

---

## 3. Guardrails & Verification Rules

1. **Zero Mention of Career Gap or Personal Hardship:** Never reference any career gap, hiatus, conflict, or personal circumstances anywhere in portfolio copy, metadata, or case studies. In particular, do **not** mirror the developer note from `nuntium/README.md` that mentions a hiatus. Focus 100% on engineering capabilities, shipped architecture, and value to teams and clients.
2. **Excluded Work:** Do **not** include the Flutter version of Tracklet or 2022–2023 learning clones anywhere in the portfolio.
3. **Ground-Truth Fact Policy:** Every package name, version, file count, device test note, and architectural mechanism in `src/i18n/en.ts` and `src/i18n/ar.ts` must trace directly to inspected source files in `D:\Programming\Flutter projects\instagram-clone` and `D:\Programming\Flutter projects\nuntium`. Never invent benchmarks, user counts, or client metrics.
   - Verified Nuntium test count: 11 `*_test.dart` test suites (21 files total under `test/`, including 8 generated `.mocks.dart` files and 2 test helpers). Always phrase accurately so technical reviewers inspecting the repo see exact numbers.
   - Verified Nuntium repo URL: `https://github.com/saleem-15/new_nuntium` (verified from `.git/config` remote `origin`).
   - Verified Instagram Client repo URL: `https://github.com/saleem-15/instagram-clone`, paired with backend collaborator Mohammed Al-Ajil (`https://github.com/Mohammed-Alijl/instagram-API`).
4. **Honest Attribution:** State clearly that the Instagram UI client was a collaborative full-stack project where Saleem owned the Flutter architecture and client implementation while a collaborator built the Laravel/MySQL/Sanctum backend. State clearly that Nuntium was built solo end-to-end.
5. **Humanizer Prose Standard:** Keep English and Arabic copy direct, concrete, and free of AI writing tells (no em dashes, no "not X, but Y" contrasts, no forced triads, no inflated claims, no generic buzzwords).

---

## 4. Strategic Decision: Tracklet (React Web, AI-Directed)

- **Decision:** **Exclude Tracklet from flagship project cards.**
- **Rationale:** The primary target audience (software agencies) evaluates specialists quickly. Placing a React web app beside two deep Flutter mobile case studies risks diluting the Flutter positioning and inviting generalist assumptions.
- **How Its Value Is Captured:** The core signal from Tracklet, which is using AI coding tools under strict architectural discipline to ship faster without losing code quality, is integrated into the dedicated **Engineering Workflow & AI-Accelerated Delivery** section.
- **Framing Rule:** Frame AI-assisted development as an engineering workflow multiplier governed by human architectural ownership: explicit specs before generation, strict module boundaries, manual inspection of state/memory/DI lifecycles, and mandatory automated gates (`flutter analyze`, unit/BLoC tests, and CI). Never present AI as replacing engineering judgment.

---

## 5. Visual Identity & Typography Decisions

- **Aesthetic Direction:** Editorial Technical Craft. Warm charcoal-brown dark default theme paired with an optional warm paper light theme (persisted in `localStorage`, zero-flash head initialization, OS preference respected on first visit).
- **Color Discipline:** Warm ink/paper surfaces, crisp `1px` hairline structural borders (border tokens raised for visibility), and a muted clay/terracotta accent reserved for primary actions and active states. Avoid generic purple/indigo gradient aesthetics. Light-theme small text must pass WCAG AA (muted `#655c4d`, accent text `#9c4523`).
- **Typography:**
  - English Display: `Bricolage Grotesque`
  - English Body: `Public Sans`
  - Arabic Display & Body: `IBM Plex Sans Arabic` at weight 600 max for headings (tuned line-height and logical spacing for `:lang(ar)`; Arabic display line-height at least 1.35)
  - Technical Tags, Metrics & Symbols: `JetBrains Mono` / `IBM Plex Mono`
- **LTR / RTL Parity:** Full CSS logical properties (`margin-inline`, `padding-inline`, `inset-inline-start`, `text-align: start`) so `/ar` renders as a native RTL layout rather than a mirrored afterthought. Code symbols, package names, and URLs remain LTR inside RTL prose.

---

## 6. Bilingual Copy & Technical Glossary Decisions

- **Positioning (v2, post-review):** Honest Flutter developer building since 2022, looking for first agency/client work (no client experience is claimed until there is a named engagement). Lead with reliability, execution, and visible proof (real phone screenshots in the hero, playable demos), not senior/architect framing. Experience wording is "Building Flutter apps since 2022" in both locales, with no years-of-experience number. Projects are named for what they are: an "Instagram-style social app" built to stress-test video/memory on low-end phones, and a solo bilingual news app, never "production-grade systems".
- **English Tone:** Plain, direct sentences a person would say on a call. No "not X, but Y" contrasts, no forced triads, no staged essay openers. Specifics (device, class, number) over slogans.
- **Arabic Tone:** Conversational-professional Arabic as a MENA developer actually writes to founders and tech leads — written natively, not translated from English. Banned calques: `أنابيب الوسائط`, `ميزانية الذاكرة`, `سلامة الذاكرة`, `هندسة الإطلاق`, `تهيئة دافئة`, `حارس` for a code guard, `بوابة تحقق لطلبات السحب`, `الوكالات البرمجية`, `المهندس المنفرد`. Inline Latin code tokens in Arabic prose are phrased so they sit mid-sentence followed by Arabic words (no trailing `()`, `[]`, `*` clusters that invert under BiDi); standalone symbols live in isolated `.tech-tag` chips.

### Canonical EN ↔ AR Technical Glossary

| English Term | Canonical Arabic Rendering | Notes |
| :--- | :--- | :--- |
| Clean Architecture (Feature-First) | البنية النظيفة المقسمة حسب الميزات (Feature-First Clean Architecture) | Keep English term on first reference for agency technical leads |
| State Management (BLoC / Cubit / GetX) | إدارة الحالة (BLoC / Cubit / GetX) | Keep library names in Latin |
| Stale-While-Revalidate (SWR) | نمط العرض الفوري مع التحديث الخلفي (SWR) | Emphasizes instant local render + background refresh |
| Session-Scoped Dependency Injection | حقن التبعيات المرتبط بنطاق الجلسة (Scoped DI) | Explains `GetIt.pushNewScope` / `popScope` clearly |
| Optimistic UI with Rollback | التحديث التفاؤلي للواجهة مع التراجع التلقائي عند الفشل | Direct and practical |
| Out-of-Memory (OOM) Crash | انهيار التطبيق بسبب نفاد الذاكرة (OOM) | Clear to both technical and business readers |
| Reference-Counted Service | خدمة إدارة الموارد بعدّاد المراجع (Ref-Counted) | Accurate description of `VideoService` |
| Native Video Decoders (`MediaCodec`) | مفككات الفيديو الأصلية في النظام (`MediaCodec`) | Keep `MediaCodec` in Latin |
| Functional Error Handling (`Either`) | معالجة الأخطاء الوظيفية عبر `Either` | Avoid literal "أيهما" |
| CI/CD Pipeline | خطوط التكامل والتسليم المستمر (CI/CD) | Standard Gulf/MENA usage |
| Runtime LTR/RTL Localization | تعدد اللغات وتبديل الاتجاه (LTR/RTL) أثناء التشغيل | Distinguishes from compile-time-only locale |

### Canonical Media Asset IDs (Synced with `public/media/`)

| Project | Repo Source File | Canonical Media ID (`i18n` & Manifest) | Kind |
| :--- | :--- | :--- | :--- |
| Instagram | `docs/videos/home_feed_demo.gif` | `home-feed-demo` | `gif` |
| Instagram | `docs/videos/reels_demo.gif` | `reels-demo` | `gif` |
| Instagram | `docs/videos/stories_demo.gif` | `stories-demo` | `gif` |
| Instagram | `docs/videos/quick_peek_demo.gif` | `quick-peek-demo` | `gif` |
| Instagram | `docs/videos/offline_mode_demo.gif` | `offline-mode-demo` | `gif` |
| Instagram | `docs/screenshots/home.jpg` | `home` | `screenshot` |
| Instagram | `docs/screenshots/post on home feed.jpg` | `post-on-home-feed` | `screenshot` |
| Instagram | `docs/screenshots/reel.jpg` | `reel` | `screenshot` |
| Instagram | `docs/screenshots/story.jpg` | `story` | `screenshot` |
| Instagram | `docs/screenshots/explorer.jpg` | `explorer` | `screenshot` |
| Instagram | `docs/screenshots/comments.jpg` | `comments` | `screenshot` |
| Instagram | `docs/screenshots/profile.jpg` | `profile` | `screenshot` |
| Instagram | `docs/screenshots/followers.jpg` | `followers` | `screenshot` |
| Instagram | `docs/screenshots/edit profile.jpg` | `edit-profile` | `screenshot` |
| Instagram | `docs/screenshots/Quick Peek.jpg` | `quick-peek` | `screenshot` |
| Nuntium | `docs/media/articles_infinite_scrolling_demo.gif` | `articles-infinite-scrolling-demo` | `gif` |
| Nuntium | `docs/media/bookmark_article_demo.gif` | `bookmark-article-demo` | `gif` |
| Nuntium | `docs/media/change_language_demo.gif` | `change-language-demo` | `gif` |
| Nuntium | `docs/media/google_sign_in_demo.gif` | `google-sign-in-demo` | `gif` |

> **QA Note on Instagram GIFs (Verified):** In `instagram-clone/README.md`, the table headings placed "Offline Mode" above `home_feed_demo.gif` and "Double-Tap to Like" above `offline_mode_demo.gif`. Frame-level verification confirmed `home_feed_demo.gif` (113 frames) shows an offline launch from Android home screen loading and scrolling the Isar-cached feed, while `offline_mode_demo.gif` (30 frames) shows the double-tap-to-like heart animation on a feed post. Both `en.ts` and `ar.ts` captions are aligned with the actual GIF frames while preserving the canonical kebab-case IDs.

---

## 7. Personal Touch & Open Decisions for Saleem

### Bio Tone Options
1. **Option A — Direct Systems Engineer (v1, retired):** Matter-of-fact tone centered on runtime stability, clean module boundaries, memory budgets, and testable delivery. Best fit for agency technical leads and senior hiring managers. Retired in v2: it clashed with the honest ~2-years-post-grad positioning and read as senior cosplay.
2. **Option B — Agency Delivery Partner:** Emphasizes dropping into existing client repositories, resolving technical debt incrementally, and hitting sprint milestones.
3. **Option C — Product-Minded Builder:** Balances mobile UX craft and Arabic/English product polish with architectural rigor for direct MENA founders.
4. **Option D — Honest builder with visible proof (Shipped in v2):** Plain-spoken Flutter developer (~2 yrs post-graduation); headline promise is apps that hold up on real phones; three real phone screenshots sit in the hero; every claim traces to linked repos.

### Custom Tagline Candidates (EN + AR)
1. **Candidate 1 (v1, retired):**
   - EN: `Flutter engineering built for real device limits, offline networks, and clean handover.`
   - AR: `تطوير تطبيقات Flutter بمعايير الإنتاج الفعلية، تحت قيود الأجهزة والشبكات الحقيقية.`
2. **Candidate 1 (Shipped in v2):**
   - EN: `I build Flutter apps that hold up on real phones.`
   - AR: `أبني تطبيقات Flutter تصمد على الهواتف الحقيقية.`
2. **Candidate 2:**
   - EN: `Memory-safe media pipelines, Clean Architecture, and automated Flutter releases.`
   - AR: `إدارة دقيقة للذاكرة، بنية نظيفة، وخطوط إطلاق مؤتمتة لتطبيقات Flutter.`
3. **Candidate 3:**
   - EN: `Reliable Flutter delivery for software agencies and bilingual product teams.`
   - AR: `شريك تقني موثوق في Flutter للوكالات البرمجية وفرق المنتجات ثنائية اللغة.`
4. **Candidate 4:**
   - EN: `Shippable Flutter architecture, tested under real device and network limits.`
   - AR: `هندسة برمجية لتطبيقات Flutter مختبرة تحت قيود الأجهزة والشبكات الحقيقية.`

### Avatar / Headshot Status
- **Current Status:** No headshot asset is committed in v1. The portfolio uses the `"SM"` architectural monogram mark cleanly without broken or stock imagery.
- **Recommendation:** Add a crisp, neutral-background portrait photo later if desired for direct MENA client trust; keep it optional so layout balance never depends on an image.

### Open Decisions for Saleem Tracker

| ID | Topic | Default Shipped in v1 | Options for Saleem | Status |
| :--- | :--- | :--- | :--- | :--- |
| `OD-01` | Bio Tone | Option A (Direct Systems Engineer) | Keep A, or shift emphasis toward Option B (Agency Partner) / Option C (Product Builder) | Pending review |
| `OD-02` | Tagline Pair | Candidate 1 | Pick from Candidates 1–4 or supply custom line | Pending review |
| `OD-03` | Availability Label | "Available for new Flutter work · Remote" | Customize to specific availability window or contract-only / full-time-only | Decided 2026-12-15: keep general label; no price, timezone, start date, or hours published yet (never invent these) |
| `OD-04` | Headshot Photo | Monogram `"SM"` only | Provide high-res portrait (`public/media/avatar.jpg`) or keep typographic mark | Pending review |
| `OD-05` | GIF Caption Verification | Frame-verified captions for `home-feed-demo` (offline launch + SWR feed) and `offline-mode-demo` (double-tap to like) | Canonical IDs kept synced with `media-manifest.ts`; optional file rename post-v1 | Verified & aligned |
| `OD-06` | Resume / CV Link | Omitted (not fabricated) | Add `public/resume.pdf` (EN and optional AR) and wire CTA | Decided 2026-12-15: omitted for now; add only when a real file exists |
| `OD-07` | Contact Mechanism | Visible email text + copy-email button + `mailto:` + LinkedIn/GitHub | Keep zero-backend static contact, or add static form endpoint (Formspree/Web3Forms) | Decided 2026-12-15: keep zero-backend static contact with visible address |
| `OD-08` | Custom Domain & Canonical URL | No `site` key in Astro config yet; canonical/hreflang fall back to relative paths | Set final production domain as `site:` for absolute `og:url`, `hreflang` canonicals, sitemap, and `og:image` | Pending deploy: domain still needed from Saleem; do not invent one |

---

## 8. Maintenance Rules

1. **Source First:** Update `PORTFOLIO_SOURCE_OF_TRUTH.md` before editing copy in `src/i18n/en.ts` or `src/i18n/ar.ts`.
2. **Type-Checked Parity:** Both `en.ts` and `ar.ts` must implement `PortfolioDictionary` from `src/i18n/types.ts`. Never add keys to one locale without adding the matching key to `types.ts` and the other locale.
3. **Media Sync:** Whenever a media file is added, renamed, or removed in `public/media/`, update `src/data/media-manifest.ts`, the canonical table in Section 6 above, and the corresponding `mediaCaptions` entries in `en.ts` and `ar.ts`.
4. **Fact Audit on Updates:** Any new project metric, test count, or dependency claim must be verified directly against the target repository's `pubspec.yaml`, `lib/`, `test/`, or `.github/workflows/` before publishing.
5. **Bilingual Prose Pass:** Run a humanizer check on both English and Arabic edits so neither language drifts into promotional filler, em-dash clutter, or literal translationese.
