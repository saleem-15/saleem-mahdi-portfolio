---
target: portfolio homepage
total_score: 18
max_score: 32
na_heuristics: 7,10
p0_count: 2
p1_count: 2
timestamp: 2026-12-13T11-36-41Z
slug: src-pages-index-astro
---
#### Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Good live-region copy & tab state; missing loading indicator when fetching 3–4.7 MB GIFs |
| 2 | Match System / Real World | 1 | "Senior" cosplay & internal Dart symbol jargon (`_enforceRuleOfThree`), plus literal Arabic calques (`أنابيب`, `مفككات`, `عميل Flutter`) |
| 3 | User Control and Freedom | 3 | Native `<dialog>` lightbox & mobile drawer close cleanly; tab state does not persist in URL hash |
| 4 | Consistency and Standards | 2 | 4 metrics in 3-col `.metrics-strip`, unused `sectionEyebrow`, un-mirrored RTL chevrons, invalid `<div>` in `<button>`, invalid `flex-wrap: balance` |
| 5 | Error Prevention | 3 | On-demand GIF loading prevents ~15 MB surprise download; clipboard fallback silently no-ops when unavailable |
| 6 | Recognition Rather Than Recall | 2 | Visual app proof hidden inside Tab 3 (`Demos & Screenshots`); Capabilities and Case Studies repeat dense jargon |
| 7 | Flexibility and Efficiency | n/a | Persuade + Experience static portfolio surface (keyboard arrows & tablists already work) |
| 8 | Aesthetic and Minimalist Design | 2 | AI dark-slate/teal starter palette, overused fonts (`Space Grotesk` + `Plus Jakarta Sans`), 14+ `12px` labels, repetitive `1px` boxes |
| 9 | Error Recovery | 2 | Silent failures if `navigator.clipboard` is blocked or a large GIF fails to load |
| 10 | Help and Documentation | n/a | Self-explanatory portfolio with inline pre-hire FAQ (`EngagementFaq.astro`) |
| **Total** | | **18/32** | **Acceptable (56%) — solid code craft, weak client conversion & character** |

#### Design Specificity Verdict

**LLM assessment**: The engineering underneath is tidy, which is why it feels "AI-generated, improved a little" rather than broken. Visually and structurally, however, it is category-interchangeable 2025–2026 LLM "Editorial Technical Portfolio" output: sticky header with monogram + dark obsidian `#090c10` canvas + Tailwind `teal-400` (`#2dd4bf`) accents + `Space Grotesk` / `Plus Jakarta Sans` / `JetBrains Mono` + identical `1px`-bordered card grids down the page. Nothing visually says "mobile app craft"—all app screenshots are hidden inside Tab 3 of the case studies.

**Deterministic scan**: `detect.mjs --json src/components src/layouts src/pages` exited with code `2` and returned **2 findings**:
- `overused-font` (`src/layouts/BaseLayout.astro:54`): Confirmed true positive (`Plus Jakarta Sans`, plus `Space Grotesk` on the same Google Fonts request and in `src/styles/global.css:129-130`).
- `broken-image` (`src/components/CaseStudies.astro:455`, `<img id="lightbox-img" alt="" hidden />`): False positive—the `hidden` image is populated right before `dialog.showModal()` and hidden again on close.
- **Additional mechanical catches**: Invalid `<div>` inside `<button>` at `CaseStudies.astro:314,397`; invalid `flex-wrap: balance;` at `global.css:864`; `npm run check` (`astro check`) passed cleanly (0 errors, 0 warnings, 19 files).

**Visual overlays**: Browser visualization could not be run in this session (`webview_browser` failed with `no active webview browser windows connected to Language Server`, and lacks arbitrary script injection), so no live overlay or computed-style screenshot was captured. Findings are grounded in full static source, CSS, asset, and copy inspection.

#### Overall Impression
You built a clean, accessible Astro codebase, then wrapped it in an AI-generated "Principal Systems Architect" costume—cold dark-teal SaaS colors, overused developer fonts, internal private Dart method names, and stiff AI-translated Arabic. Dropping the senior cosplay and letting real app visuals, honest ~2-year execution stories, and natural human language lead will immediately make clients trust you more.

#### What's Working
- **Honest, verifiable engineering ground truth**: Exact test-suite breakdown (`11` test suites / `21` files), honest backend attribution (`Mohammed Al-Ajil`), and frame-verified GIF captions (`PORTFOLIO_SOURCE_OF_TRUTH.md`).
- **Smart media bandwidth restraint**: Deferring multi-megabyte GIFs behind explicit `Play demo (4.5 MB)` triggers keeps initial page load fast.
- **Accessible interaction foundations**: Native `<dialog>` lightbox with `closedby="any"`, `aria-live` copy status, logical CSS properties, and `prefers-reduced-motion` support.

#### Priority Issues

- **[P0] Drop "Senior Cosplay" & Reframe Product Positioning for Real Clients**
  - **Why it matters**: `PORTFOLIO_SOURCE_OF_TRUTH.md:71` literally instructs a "senior Flutter engineer" voice. That causes two failures: non-technical clients bounce off `_enforceRuleOfThree` / `scheduleMicrotask` jargon, while agency leads see a mismatch between "Instagram UI Client" + ~2 years post-grad experience and inflated architectural rhetoric. Meanwhile, `Flutter (Mobile & Web)` is claimed with zero live web demos, and no human portrait, CV, or quick contact path (WhatsApp / short inquiry) exists.
  - **Fix**: Lead with honest mid-level execution: *"I build reliable Flutter apps, clean up crash-prone codebases, and ship native Arabic/English releases."* Reframe Project 01 around the engineering outcome (*"High-Media Social Feed & Reels Performance Refactor"*), surface 2–3 mobile screenshots right on the default card, and drop `(Mobile & Web)` unless a real Flutter Web demo is linked.
  - **Suggested command**: `/impeccable clarify` and `/impeccable shape`

- **[P0] Rewrite Arabic Copy (`src/i18n/ar.ts`) Natively — Eliminate Translationese & Grammar Bugs**
  - **Why it matters**: `ar.ts` reads like a literal machine translation of `en.ts`, including credibility-damaging mistranslations (`أمن بيانات العميل` for client-side security, `عميل Flutter` meaning "Flutter customer", `أنابيب الوسائط` for media pipelines, `مفككات الفيديو` for decoders, `تهيئة دافئة` for warm init, `popScope ذري` for atomic popScope, `إصدار معتّم` for obfuscation, `مهندس Flutter المنفرد`) plus a grammar error (`نظامين متكاملين ... موثقين` instead of nominative `نظامان متكاملان ... موثقان` at `ar.ts:164`).
  - **Fix**: Rewrite `ar.ts` independently in natural MENA tech-business Arabic, keep standard terms (`Flutter`, `BLoC`, `OOM`, `Cache`, `MediaCodec`, `Obfuscation`) in English, and wrap inline LTR expressions in `<bdi>` / `dir="ltr"`.
  - **Suggested command**: `/impeccable clarify`

- **[P1] Replace the AI Dark-Teal Palette, Font Starter Pack & Repetitive Wireframe Boxes**
  - **Why it matters**: `#090c10` + `#2dd4bf` + `Space Grotesk` / `Plus Jakarta Sans` / `JetBrains Mono` + `1px` `#1e2733` card grids is the most recognizable AI portfolio template on the web. In Arabic, `IBM Plex Sans Arabic` serves both display and body with zero contrast, while 14+ UI labels share `12px` (`--text-xs`).
  - **Fix**: Choose a warmer, human visual world (either a warm off-white/stone light default with rich ink and one distinctive accent, or a warmer charcoal dark theme without neon teal), replace `Space Grotesk` + `Plus Jakarta Sans` with a distinctive pairing (plus a distinct Arabic display face like `Readex Pro` or `Cairo` over `IBM Plex Sans Arabic` body), remove half the `1px` card borders, and put real phone UI frames above the fold or directly beside case study summaries.
  - **Suggested command**: `/impeccable colorize` and `/impeccable typeset`

- **[P1] Fix `.metrics-strip` 4-Item Grid Breakage & Surface Hidden App Proof**
  - **Why it matters**: `.metrics-strip` (`global.css:1152`) sets `repeat(3, minmax(0, 1fr))` on desktop, but both case studies render 4 metrics—leaving an awkward orphan 4th cell on row 2 with missing horizontal borders. Worse, hiding all 19 screenshots/GIFs inside Tab 3 means a 20-second client scan sees zero product UI.
  - **Fix**: Match the grid to `repeat(4, minmax(0, 1fr))` (or `2x2`, or trim to 3 metrics), merge repetitive Capabilities vs. Case Studies copy, and show a 2–3 screen visual strip right in the default Overview view.
  - **Suggested command**: `/impeccable layout`

- **[P2] Fix RTL Icon Mirroring, Light-Mode Media Frames, Screenshot Cropping & Invalid HTML**
  - **Why it matters**: `#lightbox-prev`/`#lightbox-next` chevrons (`CaseStudies.astro:467,476`) and `ArrowUpRight` don't mirror in `/ar/`; `.media-frame` (`global.css:1458-1468`) crops `9:20` screenshots to `9:15` from the top (cutting off bottom nav bars) and hard-codes `#07090c` even in light mode; GIF toggles lack loading feedback; `<div>` sits inside `<button>` at `CaseStudies.astro:314,397`.
  - **Fix**: Mirror directional icons under `:lang(ar)`, use `<span>` inside `<button>`, adapt `.media-frame` / `.lightbox-stage` tokens to light mode and `9:20` phone proportions, and add a loading state while GIFs fetch.
  - **Suggested command**: `/impeccable harden` and `/impeccable polish`

#### Persona Red Flags

- **Jordan (Non-Technical Gulf Client on `/ar/`)**: Sees `تطوير عميل Flutter متكامل` and `أنابيب الوسائط`, no portrait, no live demo link, and zero screenshots on initial scroll; clicks Tab 3 and finds an `Instagram` logo next to an Arabic phone clock (`٨:١٦`). Walks away assuming it is an AI-translated student demo.
- **Riley (Agency Technical Lead)**: Spots `4` metrics inside a `3`-column grid, `Flutter (Mobile & Web)` with `0` web demos, and private symbol name-dropping (`_enforceRuleOfThree`, `_inFlightToggles`) paired with ~2 years post-grad experience—raising skepticism about real-world production polish vs. over-documented practice repos.
- **Casey (Mobile Visitor at 390px)**: Scrolls through 14+ Hero elements (5-line H1 + 4-row dossier + 7 tags) before seeing Section 2, then 4 stacked metric rows + 11 tags before reaching Case Study tabs.

#### Minor Observations
- `sectionEyebrow` is authored in `en.ts`/`ar.ts` and `.section-tag` is styled in `global.css:361`, yet neither is rendered in any section template.
- `src/styles/global.css:864` has invalid CSS `flex-wrap: balance;`.
- `Contact.astro` presents `saleemmahdi10@gmail.com` three times in one panel (`Send email`, `Copy email`, and the first `.contact-link-row`).
- `en.ts` carries lingering AI prose patterns (`humanizer` §1 contrasts like *"matter more than flashy UI"* / *"without requiring a full rewrite"*, and forced 3-item parallel lists throughout).

#### Questions to Consider
- If a client only gives your portfolio 20 seconds, what single screenshot or 30-second video should prove you can build their app—without them ever clicking Tab 3?
- If you strip away the "senior architect" vocabulary, what are the 3 practical things a team actually gets when they hire you with ~2 years of Flutter experience?
- Should `(Mobile & Web)` be removed to match your real mobile evidence, or backed by one live hosted Flutter Web demo?
- Would MENA/freelance clients convert faster via a direct WhatsApp / Calendly link and 3 plain human paragraphs than a `mailto:` button?
