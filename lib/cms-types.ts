export type SubsidiarySector = 'Energy' | 'Maritime' | 'Materials' | 'Biotech' | 'Infrastructure';

export interface CompanyIdentity {
  name: string;
  eyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCtaLabel: string;
  heroImage: string;
  headquarters: string;
  foundedYear: number;
  assetsUnderManagementBillions: number;
  countriesServed: number;
  thesisQuote: string;
  thesisAuthor: string;
  thesisRole: string;
}

export interface StoryChapter {
  id: string;
  chapterNumber: string;
  title: string;
  subtitle: string;
  narrative: string;
  proofMetric: string;
  proofLabel: string;
  image: string;
  caption: string;
}

export interface TimelineMilestone {
  id: string;
  year: number;
  dateLabel: string;
  title: string;
  metricValue: string;
  metricCaption: string;
  summary: string;
  category: string;
  image?: string;
}

export interface SubsidiaryCapability {
  title: string;
  detail: string;
}

export interface SubsidiaryMetric {
  label: string;
  value: string;
  context: string;
}

export interface Subsidiary {
  id: string;
  slug: string;
  name: string;
  sector: SubsidiarySector;
  tagline: string;
  headquarters: string;
  foundedYear: number;
  acquiredYear: number;
  ceoName: string;
  ceoTitle: string;
  employees: number;
  annualRevenueMillions: number;
  headlineMetric: string;
  headlineMetricLabel: string;
  summary: string;
  editorialOverview: string;
  image: string;
  imageCaption: string;
  websiteDomain: string;
  capabilities: SubsidiaryCapability[];
  keyMetrics: SubsidiaryMetric[];
  milestones: Array<{ year: string; event: string }>;
}

export interface VisionPillar {
  id: string;
  index: string;
  title: string;
  horizon: string;
  targetMetric: string;
  description: string;
}

export interface GovernanceItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  organization: string;
  topic: 'Institutional Partnership' | 'Subsidiary Inquiry' | 'Media & Press' | 'Careers & Leadership';
  message: string;
  submittedAt: string;
  status: 'New' | 'Reviewed';
}

export interface CmsData {
  updatedAt: string;
  company: CompanyIdentity;
  storyChapters: StoryChapter[];
  timeline: TimelineMilestone[];
  subsidiaries: Subsidiary[];
  visionPillars: VisionPillar[];
  governanceFaq: GovernanceItem[];
  inquiries: ContactInquiry[];
}
