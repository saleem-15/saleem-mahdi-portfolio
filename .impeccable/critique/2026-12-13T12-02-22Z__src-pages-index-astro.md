---
target: src/pages/index.astro
total_score: 18
max_score: 32
na_heuristics: 7,10
p0_count: 1
p1_count: 3
timestamp: 2026-12-13T12-02-22Z
slug: src-pages-index-astro
---
Method: dual-agent (A: f0543b41-d255-4fd1-a973-a2756fbfc4d1 · B: 27abc120-a21e-4980-b11e-90f4364ed63a)

### Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Good copy live-region, active tabs, and Play/Stop demo states; no loading indicator during 4.6 MB GIF download and no scroll-fade cue on clipped mobile tablists |
| 2 | Match System / Real World | 1 | "Senior architect" jargon (`popScope`, `MediaCodec`, `envied XOR`), euphemistic clone framing, literal Arabic calques (`أنابيب الوسائط`, `تهيئة دافئة`, `حارس _pendingPause`), and unisolated inline LTR code inverting Arabic punctuation |
| 3 | User Control and Freedom | 3 | Native `<dialog>` lightbox and drawer support Escape/backdrop dismiss; 15 Flagship-01 screens lack curation |
| 4 | Consistency and Standards | 2 | 4 metrics in 3-col `.metrics-strip` leave an orphan row; Flagship 02 GIFs lack poster frames; Capabilities `[01]`/`[02]` dividers misalign; RTL lightbox `<`/`>` arrows are reversed |
| 5 | Error Prevention | 3 | Explicit GIF MB sizes prevent mobile data surprises; `mailto:` paired with `Copy email` |
| 6 | Recognition Rather Than Recall | 2 | All mobile app visuals are hidden inside Tab 3 of Section 4; readers parse class names before seeing UI |
| 7 | Flexibility and Efficiency | n/a | Persuade/Experience portfolio surface (roving keyboard tabs and `hidden="until-found"` are strong touches) |
| 8 | Aesthetic and Minimalist Design | 2 | Cliché dark-slate + `#2dd4bf` + `Space Grotesk` palette/type, repetitive `1px` bordered card grids, teal accent overuse, omitted `sectionEyebrow`, and dense text walls |
| 9 | Error Recovery | 2 | Silent no-op in `Contact.astro:87` when `navigator.clipboard` is missing; dark frame flash on lazy thumbnails |
| 10 | Help and Documentation | n/a | Persuade/Experience surface; technical FAQ exists, but client logistics (CV, live demo/APK, cadence) are missing |
| **Total** | | **18/32** | **Acceptable (56%) — strong engineering core, weak product positioning & generic visual/copy execution** |

### Design Specificity Verdict

**LLM assessment:** The portfolio looks like an "AI-generated developer landing page, improved a little" because its visual grammar, layout rhythm, and copy structure come straight from the default 2024–2026 tech-SaaS playbook: obsidian dark mode (`#090c10`), mint-teal accents (`#2dd4bf`), `Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono`, pulsing availability pill, 2-column `1px`-bordered card grids in every section, `[01]`–`[04]` mono indices, and an `"SM"` box monogram instead of a real developer identity. Even worse for a **mobile Flutter engineer**, the first three viewports contain **zero app screens or visual product craft**—all 19 screenshots and GIFs are buried inside Tab 3 (`Demos & Screenshots`) of Section 4 (`CaseStudies`).

**Deterministic scan (`detect.mjs --json src`):** Exited with code `2` and flagged `2` issues:
- `overused-font` (`src/layouts/BaseLayout.astro:54`) — flagged `Plus Jakarta Sans` (and `Space Grotesk` on the same Google Fonts stylesheet is also in Impeccable's overused font list; `IBM Plex Sans Arabic` and `JetBrains Mono` are not).
- `broken-image` (`src/components/CaseStudies.astro:455`) — flagged `<img id="lightbox-img" alt="" hidden />`. **False positive**: it is intentionally hidden inside `<dialog id="media-lightbox">` until populated dynamically when a user opens a media preview.
- URL-level `detect.mjs` and browser `detect.js` overlay injection could not run (no `puppeteer` installed, and the built-in webview browser worker blocks arbitrary page-context JS evaluation), so live verification used read-only DOM/network/screenshot inspection across desktop (`1440×900`) and mobile (`390×844`) on `/` and `/ar/` in Dark and Light themes.

### Overall Impression

Beneath the surface, the actual engineering work (memory-safe `VideoService`, `Isar` SWR, scoped `GetIt`, `bloc_test`, 3-workflow CI/CD, zero console/network errors, zero mobile horizontal overflow) is genuinely solid for someone with ~2 years post-grad experience. The problem is the **wrapper**: the visuals look like an interchangeable dark-tech template, the English copy cosplays as a Principal Architect manifesto, and the Arabic copy reads like stiff AI translation. Repositioning this around honest, mid-level shipping proof—putting real app screens up front and rewriting both languages in a natural human voice—will immediately make it more trustworthy to clients.

### What's Working

1. **Verifiable, Honest Engineering Facts:** Every symbol name, package version, test count (`11` suites / `21` files in `test/`), and collaborator credit (`Mohammed Al-Ajil` for the Laravel backend) is grounded in real repository work rather than fabricated metrics.
2. **Performance & Accessibility Craft:** On-demand GIF playback with file-size warnings (`3.1 MB`, `4.6 MB`), `hidden="until-found"` tab panels, zero-flash theme initialization (`BaseLayout.astro:23-33`), native `<dialog>` lightbox/drawer, and `0` horizontal overflow on `390px` mobile.
3. **Structural RTL Discipline:** Full CSS logical properties (`margin-inline`, `padding-inline`, `border-block-end`) give `/ar/` clean structural mirroring without layout breakage.

### Priority Issues

- **[P0] Seniority & Positioning Contradiction + Buried Visual Proof**
  - **Why it matters:** `PORTFOLIO_SOURCE_OF_TRUTH.md:71` targets a *"Pragmatic senior Flutter engineer"* voice and the copy claims *"production-grade systems"*, right next to `~2 yrs post-grad` and a repo literally named `instagram-clone` (`Social Media Architecture (Instagram UI Client)`). Agencies and clients spot that gap immediately and distrust the overstatement—while busy founders never scroll deep enough to Tab 3 to see the real working app GIFs.
  - **Fix:** Drop the senior/principal framing. Lead with honest, high-trust mid-level proof ("2 years building and stabilizing Flutter apps—here is what I built, what broke on a 3 GB Samsung A12, and how I fixed it"). Surface 2–3 real app screens/GIFs in or right below the Hero, and add practical client proof (short video walkthrough, APK/web preview if available, CV PDF, and clear collaboration/timezone details).
  - **Suggested command:** `/impeccable clarify` and `/impeccable shape`

- **[P1] Unnatural Arabic Copy & Broken Inline BiDi Punctuation**
  - **Why it matters:** `src/i18n/ar.ts` reads like AI-translated English, hurting your biggest differentiator for Gulf/MENA clients. Literal calques like `أنابيب الوسائط وضبط ميزانية الذاكرة` (`ar.ts:124`), `هندسة الإطلاق` (`ar.ts:104`), `تهيئة دافئة` (`ar.ts:220`), `حارس _pendingPause` (`ar.ts:129`), `بوابة تحقق لطلبات السحب` (`ar.ts:155`), `الوكالات البرمجية` (`ar.ts:72`), and the grammar error `نظامين متكاملين ... موثقين` (`ar.ts:164`) signal machine translation. On top of that, `:lang(ar) .mono` (`global.css:271-274`) only isolates `.mono` elements, so inline code in Arabic paragraphs visibly breaks on `/ar/`: `droppable()` becomes `()droppable`, `[i-1, i, i+1]` flips to `[i+1, i, i-1]`, and `_debounceRestartable` / `async*` invert their symbols.
  - **Fix:** Rewrite `ar.ts` natively in natural MENA technical Arabic (keep `MediaCodec`, `CI/CD`, `PR`, `VideoService` naturally without inventing metaphors like `أنابيب` or `حارس`), fix `نظامان متكاملان ... موثقان`, and wrap inline Latin code/arrays in `<bdi dir="ltr">`.
  - **Suggested command:** `/impeccable clarify` and `/impeccable harden`

- **[P1] Cliché Visual Identity: Colors, Fonts & Repetitive Box Grids**
  - **Why it matters:** `#090c10` + `#2dd4bf` + `Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono` (`global.css:72-132`, `BaseLayout.astro:54`) is the most overused AI-portfolio starter kit on the web. In dark mode, `--accent` (`#2dd4bf`) is sprayed across pills, CTAs, `[01]` markers, `/` bullets, checkmarks, metric values, tab underlines, and contact arrows—flattening hierarchy. Meanwhile, `sectionEyebrow` is defined for every section in `en.ts`/`ar.ts` and `.section-tag` exists in `global.css:361-378`, yet zero sections render it, and every section repeats the same 2-column bordered-box grid. In light mode, `.media-frame` and `.lightbox-stage` force harsh `#07090c` black boxes inside warm `#f6f4ef` stone surfaces.
  - **Fix:** Pick an intentional visual direction tailored to mobile product craft (e.g., warmer/editorial light-first or refined charcoal without neon-teal everywhere), swap out `Space Grotesk` + `Plus Jakarta Sans` (and tone down `IBM Plex Sans Arabic` 700 display blocks), restrict the accent color strictly to primary actions/active states, and vary section layouts instead of repeating identical bordered boxes.
  - **Suggested command:** `/impeccable typeset`, `/impeccable colorize`, and `/impeccable layout`

- **[P1] English AI Prose Tells ("Humanizer" Failures)**
  - **Why it matters:** `src/i18n/en.ts` still exhibits textbook LLM writing patterns: "not X but Y" / "X over Y" contrasts (`"predictable engineering habits matter more than flashy UI"`, `"Incremental Refactoring Over Risky Rewrites"`, `"accelerated by AI without sacrificing architecture"`), forced triads (`"real device limits, offline networks, and clean handover"`, `"Architecture, memory safety, and release engineering"`), and defensive meta-narration (`"Each breakdown below reflects verified code in the repository"`).
  - **Fix:** Rewrite English headlines and summaries around concrete client outcomes and specific stories in plain, human prose—cut the corporate manifesto tone in `Positioning` and `Workflow`.
  - **Suggested command:** `/impeccable clarify`

- **[P2] Grid Symmetry, Missing GIF Posters, Tap Targets & RTL Icon Mirroring**
  - **Why it matters:** Visual polish slips erode the "attention to detail" claim: (1) 4 metrics in a 3-col `.metrics-strip` (`global.css:1152`) leave a lonely orphan card; (2) Flagship 02 (`Nuntium`) renders 4 dark blank boxes for its GIFs because `POSTER_BY_GIF_ID` (`CaseStudies.astro:24-30`) only maps Flagship 01; (3) Flagship 01 dumps 15 screens uncurated; (4) Capabilities `[01]`/`[02]` footer dividers don't align horizontally; (5) Lightbox `<` / `>` icons (`CaseStudies.astro:467,476`) point backwards in RTL; (6) Mobile header `.icon-btn` (`40px`) and `.media-action-btn` (`34.4px`) sit under the `44×44px` ergonomic touch target.
  - **Fix:** Use a 2×2 or 4-col `.metrics-strip`, add poster thumbnails for Nuntium's 4 GIFs, curate Flagship 01 to 5–6 highlight screens (with expand toggle), align `.matrix-cell` footers with `grid-template-rows: 1fr auto`, mirror directional icons in `[dir="rtl"]`, and bump mobile touch targets to ≥ `44px`.
  - **Suggested command:** `/impeccable polish` and `/impeccable adapt`

### Persona Red Flags

- **Jordan (Agency PM / Non-Technical MENA Founder):** Opens the page on desktop/phone, sees zero app screenshots in the first 3 viewports, hits dense `MediaCodec` / `popScope` jargon and an `"Instagram UI Client"` titled `"Social Media Architecture"`, and leaves without knowing what Saleem's apps actually look like or how to hire him for a normal milestone.
- **Riley (Senior Engineer Reviewing Candidates):** Notices `~2 yrs post-grad` paired with *"production-grade systems"* and a 3-pillar *"AI-Accelerated Delivery"* lecture; inspects `Demos & Screenshots` and immediately catches Nuntium's blank GIF cards, the orphan 4th metric card, unused `sectionEyebrow` fields, and misaligned Capabilities footers.
- **Casey (Mobile Visitor on `390×844` EN & AR):** Scrolls through walls of text before reaching any visual demo, hits clipped horizontal tabs (`Demos & Screenshots (15)`) with no scroll-fade indicator, sees inverted BiDi code (`()droppable`, `[i+1, i, i-1]`), and taps `34.4px`-tall `Play demo` buttons and `40px` header controls.

### Minor Observations

- `Contact.astro:22-25, 52-64` presents Email three times (`Send email`, `Copy email`, and an `Email` row in `contact-links`).
- On `/ar/` mobile (`390px`), `linkedin.com/in/saleem-mahdi` wraps mid-handle onto the RTL right margin.
- Lazy-loaded thumbnails in Tab 3 briefly flash dark card backgrounds while decoding.

### Questions to Consider

- If a prospective client gives your portfolio 20 seconds on their phone, why are your best proof points (the real app flows and screens) hidden inside Tab 3 of Section 4?
- How would you explain these two projects out loud to a founder or team lead in plain Arabic—without calling a personal portfolio app a "production-grade system"?
- Are you primarily trying to win **agency contract/junior-mid team roles** or **direct freelance app builds**? Right now the page tries to satisfy a senior systems audit and a freelance pitch at once.
- Which visual tone actually represents how you work: a warm, crisp studio/editorial feel, a calmer dark craft without neon teal, or a screen-first mobile showcase?
