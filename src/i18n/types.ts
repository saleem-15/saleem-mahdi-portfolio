export type Locale = 'en' | 'ar';
export type TextDirection = 'ltr' | 'rtl';

export interface MetaContent {
  lang: Locale;
  dir: TextDirection;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  localeName: string;
  alternateLocaleName: string;
  skipToContent: string;
}

export interface NavLinkItem {
  id: 'capabilities' | 'work' | 'workflow' | 'faq' | 'contact';
  label: string;
  href: string;
}

export interface NavContent {
  brandName: string;
  brandSublabel: string;
  brandMark: string;
  links: NavLinkItem[];
  themeToggle: {
    label: string;
    toLight: string;
    toDark: string;
  };
  langToggle: {
    label: string;
    shortLabel: string;
    ariaLabel: string;
    targetHref: string;
  };
  menuOpenLabel: string;
  menuCloseLabel: string;
  primaryLabel: string;
  mobileLabel: string;
  navigationLabel: string;
  primaryCta: string;
}

export interface CredentialItem {
  label: string;
  value: string;
}

export interface HeroShowcaseItem {
  assetId: string;
  title: string;
  alt: string;
}

export interface HeroProofChip {
  label: string;
  href: string;
}

export interface HeroContent {
  availabilityBadge: string;
  eyebrow: string;
  name: string;
  role: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  credentials: CredentialItem[];
  proofChips: HeroProofChip[];
  focusStackLabel: string;
  focusStackItems: string[];
  showcaseLabel: string;
  showcaseItems: HeroShowcaseItem[];
}

export interface AudienceCard {
  id: 'agencies' | 'mena-clients';
  tag: string;
  title: string;
  summary: string;
  outcomes: string[];
}

export interface PositioningContent {
  sectionEyebrow: string;
  sectionTitle: string;
  sectionIntro: string;
  audiences: AudienceCard[];
}

export interface CapabilityPillar {
  id: string;
  code: string;
  title: string;
  summary: string;
  highlights: string[];
  stackTags: string[];
}

export interface CapabilitiesContent {
  sectionEyebrow: string;
  sectionTitle: string;
  sectionIntro: string;
  stackLabel: string;
  proofLinkLabel: string;
  pillars: CapabilityPillar[];
}

export interface CaseStudyMetric {
  label: string;
  value: string;
  detail: string;
}

export interface CaseStudyArchitectureTab {
  id: string;
  label: string;
  headline: string;
  problem: string;
  mechanism: string;
  outcome: string;
  codeSymbols: string[];
}

export interface CaseStudyMediaCaption {
  id: string;
  kind: 'gif' | 'screenshot';
  title: string;
  caption: string;
  alt: string;
}

export interface CaseStudy {
  id: 'instagram-client' | 'nuntium';
  badge: string;
  title: string;
  subtitle: string;
  role: string;
  scopeNote: string;
  repoUrl: string;
  secondaryRepoUrl?: string;
  secondaryRepoLabel?: string;
  summary: string;
  metrics: CaseStudyMetric[];
  stack: string[];
  architectureTabs: CaseStudyArchitectureTab[];
  engineeringHighlights: string[];
  mediaCaptions: CaseStudyMediaCaption[];
}

export interface CaseStudiesLabels {
  role: string;
  scope: string;
  stack: string;
  viewRepo: string;
  overviewTab: string;
  architectureTab: string;
  mediaTab: string;
  problemLabel: string;
  mechanismLabel: string;
  outcomeLabel: string;
  symbolsLabel: string;
  highlightsHeading: string;
  gifsHeading: string;
  screenshotsHeading: string;
  inspectMedia: string;
  opensNewTab: string;
  closeLightbox: string;
  prevMedia: string;
  nextMedia: string;
}

export interface FlagshipCaseStudiesContent {
  sectionEyebrow: string;
  sectionTitle: string;
  sectionIntro: string;
  labels: CaseStudiesLabels;
  projects: CaseStudy[];
}

export interface WorkflowPrinciple {
  step: string;
  title: string;
  description: string;
}

export interface AiGuardrail {
  title: string;
  detail: string;
}

export interface WorkflowContent {
  sectionEyebrow: string;
  sectionTitle: string;
  sectionIntro: string;
  principles: WorkflowPrinciple[];
  aiDelivery: {
    eyebrow: string;
    title: string;
    summary: string;
    guardrails: AiGuardrail[];
  };
}

export interface EngagementModel {
  id: string;
  title: string;
  fit: string;
  details: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent {
  sectionEyebrow: string;
  sectionTitle: string;
  sectionIntro: string;
  modelsHeading: string;
  engagementModels: EngagementModel[];
  faqHeading: string;
  items: FaqItem[];
}

export interface ContactLink {
  id: 'email' | 'linkedin' | 'github';
  label: string;
  handle: string;
  url: string;
}

export interface ContactContent {
  sectionEyebrow: string;
  sectionTitle: string;
  sectionSubtitle: string;
  email: string;
  copyEmailLabel: string;
  copiedLabel: string;
  copyFailedLabel: string;
  emailActionLabel: string;
  opensNewTab: string;
  links: ContactLink[];
  responseNote: string;
}

export interface FooterContent {
  name: string;
  role: string;
  copyright: string;
  builtWith: string;
  backToTop: string;
  localeNote: string;
}

export interface PortfolioDictionary {
  meta: MetaContent;
  nav: NavContent;
  hero: HeroContent;
  positioning: PositioningContent;
  capabilities: CapabilitiesContent;
  caseStudies: FlagshipCaseStudiesContent;
  workflow: WorkflowContent;
  faq: FaqContent;
  contact: ContactContent;
  footer: FooterContent;
}
