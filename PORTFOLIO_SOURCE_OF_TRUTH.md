# Portfolio Source of Truth — Saleem Mahdi

Last updated: 2026-12-16 (v4.2 polish: flat Case Study blocks, streamlined Media & Contact, FAQ removed)
Owner: Saleem Mahdi (سليم مهدي)
Status: Active. v4.2 shipped: decluttered hero, dark #15181D metrics band, flat zero-click Problem/What I did/Result + clean 4-screen rows (no overlay chips or file-size labels), 3-column Working together + Start small offer (FAQ accordion removed), dark #15181D contact with email-as-primary-button + Copy email + LinkedIn/GitHub/WhatsApp order, and sticky-navbar-only locale toggle.

---

## 1. Positioning & Core Narrative

- **Name:** Saleem Mahdi (سليم مهدي)
- **Primary Title (EN):** Saleem Mahdi | Flutter Developer
- **Primary Title (AR):** سليم مهدي | مطوّر Flutter
- **Background:** Building Flutter applications since 2022; looking for first agency/client work (no professional client experience claimed yet).
- **Contact & Profiles:**
  - Email: `saleemmahdi10@gmail.com`
  - WhatsApp: `+972567244416` (`https://wa.me/972567244416`)
  - LinkedIn: `https://www.linkedin.com/in/saleem-mahdi`
  - GitHub: `https://github.com/saleem-15`

### Positioning Thesis (v3, honest mid-level)
Saleem is a Flutter developer building since 2022, now looking for his first agency or client work, who builds clean mobile apps, fixes hard performance and offline bugs on low-end phones, and writes code other developers can maintain. The portfolio leads with visible proof (real screenshots in the hero, playable demos, linked repos) and names projects for what they are. It never claims senior/principal/architect framing, client experience, or "production-grade systems": the first project is a social feed refactored after OOM crashes on a 3 GB Samsung A12 test, with offline caching added; the second is a modular Clean Architecture news client built with BLoC, tests, and CI/CD. Verified facts (test counts, packages, device tests, solo ownership of Nuntium, backend credit to Mohammed Al-Ajil on `instagram-clone`) stay exact and scoped; no client metrics are invented and no career gap is mentioned.

---

## 2. Audience Matrix

| Audience | Priority | What They Are Hiring For | What This Portfolio Proves | Primary Sections Serving Them |
| :--- | :--- | :--- | :--- | :--- |
| **Software teams & agencies (MENA & Global)** | Primary | A dependable Flutter developer who can step into active codebases, fix crashes on budget Android hardware, and ship clean PRs under CI checks. | Refactoring a live GetX/Dio/Isar client with no OOM crashes seen in a 100+ scroll test on a 3 GB RAM Samsung A12; Feature-First Clean Architecture with BLoC/Cubit and scoped GetIt DI; 3-workflow GitHub Actions CI/CD. | Hero (visual proof), Capabilities, Flagship Case Studies, Workflow, Engagement FAQ |
| **Freelance founders, startups & remote product teams (Gulf / MENA)** | Primary | Clear Arabic/English communication, native LTR/RTL support, reliable auth and offline caching, predictable delivery, maintainable handover. | Native bilingual Arabic (RTL) and English (LTR); runtime i18n switching (`easy_localization`); Firebase Auth + social sign-in + Laravel REST integration (backend by Mohammed Al-Ajil); clean handover backed by documentation and tests. | Hero, Positioning, Flagship Media Demos, Contact & Engagement Model |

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

## 5. Visual Identity & Typography Decisions (v3 — Warm Studio Editorial, shipped)

- **Aesthetic Direction:** Warm Studio Editorial. **Light-only** experience (dark theme toggle removed from `Navbar.astro`, `BaseLayout.astro`, and `global.css`; `color-scheme: light`). The site should read as a personal studio portfolio, not a dark developer template: warm ivory paper, white cards, hairline borders, restrained single accent, real phone screenshots above the fold.
- **Palette (exact tokens in `src/styles/global.css`):**
  - Canvas: `#FAF9F6` · Elevated card surface: `#FFFFFF` · Inset / phone & media frames: `#F1EFE9`
  - Primary ink: `#18181B` · Secondary ink: `#52525B` · Muted: `#6E6D68`
  - Hairline borders: `#E5E1D8` · Interactive borders: `#B8B2A6`
  - Single accent: Deep Forest `#166534` (hover `#14532D`, soft tint `rgba(22, 101, 52, 0.08)`)
- **Strict 90/8/2 color discipline:** `--accent` is used ONLY for primary buttons, active tabs, and key links/focus. It is never applied to `[01]` labels, `/` list markers, checkmarks, metric numbers, FAQ chevrons, contact arrows, badges, or card hovers — those stay in neutral ink/muted stone. `.media-frame`, `.media-gif-poster`, and `.lightbox-stage` use `#F1EFE9` / `#FFFFFF` with subtle borders; no dark rectangles on light cards, no dark pill badges over media.
- **Typography:**
  - English Hero `h1` only: `Newsreader` (500, `-0.02em` tracking)
  - English UI, `h2`–`h4`, body: `DM Sans` (400 / 500 / 600; no 700 blocks)
  - Arabic headings & body (`:lang(ar)`): `IBM Plex Sans Arabic` (400 / 500 / 600 max, generous line-height)
  - Code / technical tags: `IBM Plex Mono` (400 / 500)
  - Removed: `Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono` (and the interim v2 `Bricolage Grotesque` / `Public Sans`).
- **Hero (Visual Proof First, Decluttered v4):** Single eyebrow role line (`Flutter Developer · Available for new work · Remote`), dominant Newsreader `h1` (`I build Flutter apps that hold up on real phones.`), concise subheadline, 2 CTAs, and ONE short proof line underneath. The right column displays only the 3 real phone screenshots (`public/media/hero/`) framed on `#F1EFE9` with a 1-line label (the 4 credential rows and 7-tag stack wall were removed from the hero because that detail lives in Capabilities and Case Studies).
- **Dark Metrics Band & Dark Contact Finale (v4.2):** Full-bleed `#15181D` metrics band directly after the hero (`3 GB`, `Max 3`, `11`, `3`) and a `#15181D` contact finale panel at the end of the page, using AA-verified `#F3F1EB` primary and `#B9BEC7` secondary text (≈ 9.5:1 contrast on `#15181D`). Contact shows the email address once as the primary `mailto:` button (`saleemmahdi10@gmail.com`) alongside a `Copy email` fallback button for webmail users, plus secondary rows ordered `LinkedIn` -> `GitHub` -> `WhatsApp` (`+972 56 724 4416`) with real `simple-icons@^13.21.0` glyphs. The footer omits the duplicate language toggle because the sticky navbar keeps `AR`/`EN` accessible everywhere.
- **v3.1 / v4.2 de-templating & distillation:** Navbar brand is a plain text wordmark only (no `SM` box, no sublabel — name/role appear once). Availability is folded into the hero role line. Positioning's agency/founder framing is folded once into Engagement ("Working together") as a clean 3-column grid + `Start small` entry offer + iOS/pricing honesty note (the redundant FAQ accordion was removed). Capability cards show one plain sentence, a proof link, and a tool line.
- **Case Studies (Zero-Click Summary + Depth Tabs):** Each case study displays header, 4-cell metrics strip, flat open **Problem / What I did / Result** blocks (no nested card containers), and a horizontal row of the first 4 screens with zero clicks. Case Study 01 also includes a compact Rule of 3 window diagram (`[i-1, i, i+1]` + `i+2 disposed`). The "Overview & Metrics / Architecture explained / Demos & Screenshots" tabs remain below for full engineering depth, with Tab 1 rendering Stack + open Engineering details (no nested box) and Media cards keeping clean `Play demo` buttons without file-size labels or corner status chips.
- **LTR / RTL Parity:** Full CSS logical properties so `/ar` renders as a native RTL layout. Inline Latin identifiers inside Arabic prose (`droppable()`, `[i-1, i, i+1]`, `_debounceRestartable`, `async*`) are wrapped at render time in `<bdi dir="ltr">` by `src/utils/rich-text.ts` via the `RichText` component, so they never invert. Directional icons (`ArrowUpRight`, lightbox chevrons) flip correctly under `[dir="rtl"]`.
- **Mobile ergonomics (390×844):** `.icon-btn` and `.media-action-btn` minimum touch targets `>= 44px`; `.tablist` bars get a scroll-fade cue when overflowing; `linkedin.com/in/saleem-mahdi` never wraps mid-handle (nowrap, isolated LTR).
- **Media curation & On-Demand MP4s (v4):** All 9 demo GIFs are converted to H.264 MP4s (`public/media/instagram/*.mp4` and `public/media/nuntium/*.mp4`), loaded strictly on demand behind static poster frames and an explicit `Play demo (X.X MB)` button (`<video controls preload="none">`), with stop/pause, loading state, error rollback, and `<video>` support in the lightbox. Nuntium's 4 demos keep their static first-frame posters in `public/media/nuntium/posters/`. Flagship 01 shows its 6 best screenshots in the Media tab by default with a toggle for all 10. `.metrics-strip` is 2×2 on small screens, 4×1 on desktop — never an orphan tile.

---

## 6. Bilingual Copy & Technical Glossary Decisions

- **Positioning (v2, post-review):** Honest Flutter developer building since 2022, looking for first agency/client work. Lead with reliability, execution, and visible proof (real phone screenshots in the hero, playable demos), not senior/architect framing. Projects are named for what they are: an "Instagram-style social app" built to stress-test video/memory on low-end phones, and a solo bilingual news app — never "production-grade systems".
- **English Tone:** Plain, direct sentences a person would say on a call. No "not X, but Y" contrasts, no forced triads, no staged essay openers. Specifics (device, class, number) over slogans.
- **Arabic Tone:** Conversational-professional Arabic as a MENA developer actually writes to founders and tech leads — written natively, not translated from English. Banned calques: `أنابيب الوسائط`, `ميزانية الذاكرة`, `سلامة الذاكرة`, `هندسة الإطلاق`, `تهيئة دافئة`, `حارس` for a code guard, `بوابة تحقق لطلبات السحب`, `الوكالات البرمجية`, `المهندس المنفرد`, `مهندس Flutter المنفرد`. Preferred natural phrasings: `معالجة الفيديو والصور وضبط استهلاك الذاكرة`, `هيكلة الكود، كفاءة الأداء، وأتمتة النشر`, `شركات البرمجة وفرق العمل`, `طوّرت المشروع بالكامل بنفسي`, `تهيئة مسبقة للمقطع التالي`. Standard developer terms (`Flutter`, `BLoC`, `MediaCodec`, `CI/CD`, `PR`, `API`) stay in English inside smooth Arabic sentences. Inline Latin code tokens in Arabic prose are wrapped in `<bdi dir="ltr">` at render time (`src/utils/rich-text.ts`) so `droppable()`, `[i-1, i, i+1]`, `_debounceRestartable`, and `async*` keep LTR order mid-sentence; standalone symbols also live in isolated `.tech-tag` chips.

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
| Instagram | `docs/videos/home_feed_demo.gif` (transcoded to MP4) | `home-feed-demo` | `video` |
| Instagram | `docs/videos/reels_demo.gif` (transcoded to MP4) | `reels-demo` | `video` |
| Instagram | `docs/videos/stories_demo.gif` (transcoded to MP4) | `stories-demo` | `video` |
| Instagram | `docs/videos/quick_peek_demo.gif` (transcoded to MP4) | `quick-peek-demo` | `video` |
| Instagram | `docs/videos/offline_mode_demo.gif` (transcoded to MP4) | `offline-mode-demo` | `video` |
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
| Nuntium | `docs/media/articles_infinite_scrolling_demo.gif` (transcoded to MP4) | `articles-infinite-scrolling-demo` | `video` |
| Nuntium | `docs/media/bookmark_article_demo.gif` (transcoded to MP4) | `bookmark-article-demo` | `video` |
| Nuntium | `docs/media/change_language_demo.gif` (transcoded to MP4) | `change-language-demo` | `video` |
| Nuntium | `docs/media/google_sign_in_demo.gif` (transcoded to MP4) | `google-sign-in-demo` | `video` |

> **QA Note on Instagram GIFs (Verified):** In `instagram-clone/README.md`, the table headings placed "Offline Mode" above `home_feed_demo.gif` and "Double-Tap to Like" above `offline_mode_demo.gif`. Frame-level verification confirmed `home_feed_demo.gif` (113 frames) shows an offline launch from Android home screen loading and scrolling the Isar-cached feed, while `offline_mode_demo.gif` (30 frames) shows the double-tap-to-like heart animation on a feed post. Both `en.ts` and `ar.ts` captions are aligned with the actual GIF frames while preserving the canonical kebab-case IDs.

---

## 7. Personal Touch & Open Decisions for Saleem

### Bio Tone Options
1. **Option A — Direct Systems Engineer (v1, retired):** Matter-of-fact tone centered on runtime stability, clean module boundaries, memory budgets, and testable delivery. Best fit for agency technical leads and senior hiring managers. Retired in v2: it clashed with the honest ~2-years-post-grad positioning and read as senior cosplay.
2. **Option B — Agency Delivery Partner:** Emphasizes dropping into existing client repositories, resolving technical debt incrementally, and hitting sprint milestones.
3. **Option C — Product-Minded Builder:** Balances mobile UX craft and Arabic/English product polish with architectural rigor for direct MENA founders.
4. **Option D — Honest builder with visible proof (Shipped in v2):** Plain-spoken Flutter developer building since 2022; headline promise is apps that hold up on real phones; three real phone screenshots sit in the hero; claims link to the named repositories.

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
- **Current Status:** No headshot asset is committed. The v3 navbar is a plain text wordmark only (the earlier `"SM"` monogram was removed in the redesign).
- **Recommendation:** Add a crisp, neutral-background portrait photo later if desired for direct MENA client trust; keep it optional so layout balance never depends on an image.

### Open Decisions for Saleem Tracker

| ID | Topic | Default Shipped in v1 | Options for Saleem | Status |
| :--- | :--- | :--- | :--- | :--- |
| `OD-01` | Bio Tone | Option A (Direct Systems Engineer) | Keep A, or shift emphasis toward Option B (Agency Partner) / Option C (Product Builder) | Pending review |
| `OD-02` | Tagline Pair | Candidate 1 | Pick from Candidates 1–4 or supply custom line | Pending review |
| `OD-03` | Availability Label | "Available for new work · Remote" folded into the hero role line | Customize to specific availability window or contract-only / full-time-only | Decided 2026-12-15: keep general label; no price, timezone, start date, or hours published yet (never invent these) |
| `OD-04` | Headshot Photo | Plain text wordmark only (no monogram, no headshot) | Provide high-res portrait (`public/media/avatar.jpg`) or keep wordmark | Pending review |
| `OD-05` | GIF Caption Verification | Frame-verified captions for `home-feed-demo` (offline launch + SWR feed) and `offline-mode-demo` (double-tap to like) | Canonical IDs kept synced with `media-manifest.ts`; optional file rename post-v1 | Verified & aligned |
| `OD-06` | Resume / CV Link | Omitted (not fabricated) | Add `public/resume.pdf` (EN and optional AR) and wire CTA | Decided 2026-12-15: omitted for now; add only when a real file exists |
| `OD-07` | Contact Mechanism | Visible email text + copy-email button + `mailto:` + LinkedIn/GitHub/WhatsApp brand rows | Keep zero-backend static contact with visible address + pre-filled `wa.me` row | Decided 2026-12-16: added WhatsApp (`+972 56 724 4416`) as secondary contact row alongside LinkedIn and GitHub |
| `OD-08` | Custom Domain & Canonical URL | `site: 'https://saleem-mahdi-portfolio.pages.dev'` set in `astro.config.mjs` | Update to custom domain if/when one is connected | Set to Cloudflare Pages origin (2026-12-16) |

---

## 8. Maintenance Rules

1. **Source First:** Update `PORTFOLIO_SOURCE_OF_TRUTH.md` before editing copy in `src/i18n/en.ts` or `src/i18n/ar.ts`.
2. **Type-Checked Parity:** Both `en.ts` and `ar.ts` must implement `PortfolioDictionary` from `src/i18n/types.ts`. Never add keys to one locale without adding the matching key to `types.ts` and the other locale.
3. **Media Sync:** Whenever a media file is added, renamed, or removed in `public/media/`, update `src/data/media-manifest.ts`, the canonical table in Section 6 above, and the corresponding `mediaCaptions` entries in `en.ts` and `ar.ts`.
4. **Fact Audit on Updates:** Any new project metric, test count, or dependency claim must be verified directly against the target repository's `pubspec.yaml`, `lib/`, `test/`, or `.github/workflows/` before publishing.
5. **Bilingual Prose Pass:** Run a humanizer check on both English and Arabic edits so neither language drifts into promotional filler, em-dash clutter, or literal translationese.
