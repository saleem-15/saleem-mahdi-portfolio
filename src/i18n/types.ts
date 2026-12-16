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
  links: NavLinkItem[];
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

export interface HeroShowcaseItem {
  assetId: string;
  title: string;
  alt: string;
}

export interface HeroContent {
  role: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  proofLine: string;
  showcaseLabel: string;
  showcaseItems: HeroShowcaseItem[];
}

export interface MetricBandItem {
  value: string;
  label: string;
}

export interface MetricsBandContent {
  ariaLabel: string;
  items: MetricBandItem[];
}

export interface CapabilityPillar {
  id: string;
  code: string;
  title: string;
  summary: string;
  stackTags: string[];
}

export interface CapabilitiesContent {
  sectionEyebrow: string;
  sectionTitle: string;
  sectionIntro: string;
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
  kind: 'video' | 'screenshot';
  title: string;
  caption: string;
  alt: string;
}

export interface RuleOfThreeSlot {
  label: string;
  note: string;
  state: 'paused' | 'active' | 'ready' | 'disposed';
}

export interface RuleOfThreeDiagram {
  title: string;
  slots: RuleOfThreeSlot[];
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
  problem: string;
  whatIDid: string;
  result: string;
  previewScreenIds: string[];
  ruleOfThreeDiagram?: RuleOfThreeDiagram;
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
  problemLabel: string;
  whatIDidLabel: string;
  resultLabel: string;
  screensHeading: string;
  viewAllMediaLabel: string;
  overviewTab: string;
  architectureTab: string;
  mediaTab: string;
  mechanismLabel: string;
  outcomeLabel: string;
  symbolsLabel: string;
  highlightsHeading: string;
  videosHeading: string;
  screenshotsHeading: string;
  inspectMedia: string;
  opensNewTab: string;
  showAllMedia: string;
  showFewerMedia: string;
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

export interface FaqContent {
  sectionEyebrow: string;
  sectionTitle: string;
  sectionIntro: string;
  modelsHeading: string;
  engagementModels: EngagementModel[];
  starterOffer: {
    label: string;
    text: string;
  };
  honestyNote: string;
}

export interface ContactLink {
  id: 'email' | 'linkedin' | 'github' | 'whatsapp';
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
  backToTop: string;
}

export interface PortfolioDictionary {
  meta: MetaContent;
  nav: NavContent;
  hero: HeroContent;
  metricsBand: MetricsBandContent;
  capabilities: CapabilitiesContent;
  caseStudies: FlagshipCaseStudiesContent;
  workflow: WorkflowContent;
  faq: FaqContent;
  contact: ContactContent;
  footer: FooterContent;
}
