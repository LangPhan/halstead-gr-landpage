import type {
  CmsData,
  CompanyIdentity,
  ContactInquiry,
  Subsidiary,
  SubsidiarySector,
  TimelineMilestone,
} from './cms-types';

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export interface GroupMetrics {
  assetsUnderManagementLabel: string;
  assetsUnderManagementValue: number;
  yearsOperating: number;
  subsidiaryCount: number;
  countriesServed: number;
  totalEmployees: number;
  combinedRevenueMillions: number;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function ensureUniqueSlug(
  rawNameOrSlug: string,
  existingSlugs: string[],
  currentSlug?: string
): string {
  const base = slugify(rawNameOrSlug) || 'subsidiary';
  const taken = new Set(
    existingSlugs
      .map((s) => s.toLowerCase())
      .filter((s) => !currentSlug || s !== currentSlug.toLowerCase())
  );

  if (!taken.has(base)) {
    return base;
  }

  let suffix = 2;
  while (taken.has(`${base}-${suffix}`)) {
    suffix += 1;
  }
  return `${base}-${suffix}`;
}

export function sortTimelineMilestones(
  milestones: TimelineMilestone[],
  order: 'asc' | 'desc' = 'asc'
): TimelineMilestone[] {
  return [...milestones].sort((a, b) => {
    if (a.year !== b.year) {
      return order === 'asc' ? a.year - b.year : b.year - a.year;
    }
    return a.title.localeCompare(b.title);
  });
}

export function filterSubsidiariesBySector(
  subsidiaries: Subsidiary[],
  sector: SubsidiarySector | 'All'
): Subsidiary[] {
  if (sector === 'All') {
    return subsidiaries;
  }
  return subsidiaries.filter((item) => item.sector === sector);
}

export function getAvailableSectors(subsidiaries: Subsidiary[]): Array<SubsidiarySector | 'All'> {
  const unique = Array.from(new Set(subsidiaries.map((s) => s.sector)));
  return ['All', ...unique];
}

export function getAvailableTimelineCategories(milestones: TimelineMilestone[]): string[] {
  const unique = Array.from(
    new Set(milestones.map((m) => m.category.trim()).filter((c) => c.length > 0))
  );
  return ['All Eras', ...unique];
}

export function filterTimelineByCategory(
  milestones: TimelineMilestone[],
  category: string
): TimelineMilestone[] {
  if (!category || category === 'All Eras') {
    return milestones;
  }
  return milestones.filter((item) => item.category === category);
}

export function computeGroupMetrics(data: Pick<CmsData, 'company' | 'subsidiaries'>, currentYear = 2026): GroupMetrics {
  const totalEmployees = data.subsidiaries.reduce((acc, s) => acc + Math.max(0, Number(s.employees) || 0), 0);
  const combinedRevenueMillions = data.subsidiaries.reduce(
    (acc, s) => acc + Math.max(0, Number(s.annualRevenueMillions) || 0),
    0
  );
  const yearsOperating = Math.max(1, currentYear - (Number(data.company.foundedYear) || 1998));
  const aum = Math.max(0, Number(data.company.assetsUnderManagementBillions) || 0);

  return {
    assetsUnderManagementLabel: `$${aum.toFixed(1)}B`,
    assetsUnderManagementValue: aum,
    yearsOperating,
    subsidiaryCount: data.subsidiaries.length,
    countriesServed: Math.max(1, Number(data.company.countriesServed) || 1),
    totalEmployees,
    combinedRevenueMillions,
  };
}

export function validateCompanyIdentity(input: Partial<CompanyIdentity>): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Company name must be at least 2 characters.';
  }
  if (!input.heroHeadline || input.heroHeadline.trim().length < 8) {
    errors.heroHeadline = 'Hero headline must be at least 8 characters.';
  }
  if (!input.heroSubheadline || input.heroSubheadline.trim().length < 16) {
    errors.heroSubheadline = 'Hero subheadline must be at least 16 characters.';
  }
  if (!input.headquarters || input.headquarters.trim().length < 2) {
    errors.headquarters = 'Headquarters location is required.';
  }
  const year = Number(input.foundedYear);
  if (!Number.isInteger(year) || year < 1850 || year > 2035) {
    errors.foundedYear = 'Enter a valid founding year between 1850 and 2035.';
  }
  const aum = Number(input.assetsUnderManagementBillions);
  if (Number.isNaN(aum) || aum <= 0 || aum > 500) {
    errors.assetsUnderManagementBillions = 'Enter a valid AUM figure in billions.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateMilestone(input: Partial<TimelineMilestone>): ValidationResult {
  const errors: Record<string, string> = {};
  const year = Number(input.year);

  if (!Number.isInteger(year) || year < 1900 || year > 2045) {
    errors.year = 'Enter a valid 4-digit year between 1900 and 2045.';
  }
  if (!input.title || input.title.trim().length < 3) {
    errors.title = 'Milestone title must be at least 3 characters.';
  }
  if (!input.metricValue || input.metricValue.trim().length < 1) {
    errors.metricValue = 'Provide a quantified figure or milestone label.';
  }
  if (!input.summary || input.summary.trim().length < 12) {
    errors.summary = 'Milestone summary must be at least 12 characters.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateSubsidiary(input: Partial<Subsidiary>): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Subsidiary name is required.';
  }
  if (!input.tagline || input.tagline.trim().length < 8) {
    errors.tagline = 'Provide a concise tagline (at least 8 characters).';
  }
  if (!input.headquarters || input.headquarters.trim().length < 2) {
    errors.headquarters = 'Headquarters city is required.';
  }
  if (!input.ceoName || input.ceoName.trim().length < 2) {
    errors.ceoName = 'Managing director or CEO name is required.';
  }
  if (!input.summary || input.summary.trim().length < 16) {
    errors.summary = 'Summary must be at least 16 characters.';
  }
  if (!input.headlineMetric || input.headlineMetric.trim().length < 1) {
    errors.headlineMetric = 'Headline metric is required.';
  }
  const employees = Number(input.employees);
  if (!Number.isFinite(employees) || employees < 1) {
    errors.employees = 'Employee count must be at least 1.';
  }
  const revenue = Number(input.annualRevenueMillions);
  if (!Number.isFinite(revenue) || revenue < 0) {
    errors.annualRevenueMillions = 'Annual revenue must be 0 or greater.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateInquiry(
  input: Partial<Pick<ContactInquiry, 'name' | 'email' | 'organization' | 'message'>>
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  const email = (input.email ?? '').trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid work email address.';
  }
  if (!input.organization || input.organization.trim().length < 2) {
    errors.organization = 'Please provide your organization name.';
  }
  if (!input.message || input.message.trim().length < 15) {
    errors.message = 'Please share a brief note (at least 15 characters).';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
