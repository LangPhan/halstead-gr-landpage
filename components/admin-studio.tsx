'use client';

import Link from 'next/link';
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Inbox,
  Landmark,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import AvaraButton from '@/components/custom/blocks/Button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/custom/blocks/DialogBlock';
import { InputBlock } from '@/components/custom/blocks/InputBlock';
import { VerticalTabs, type TabItem } from '@/components/custom/blocks/VerticalTabs';
import { SiteHeader } from '@/components/site-header';
import {
  computeGroupMetrics,
  ensureUniqueSlug,
  sortTimelineMilestones,
  validateCompanyIdentity,
  validateMilestone,
  validateSubsidiary,
} from '@/lib/cms-logic';
import type {
  CmsData,
  CompanyIdentity,
  Subsidiary,
  SubsidiarySector,
  TimelineMilestone,
} from '@/lib/cms-types';

interface AdminStudioProps {
  initialData: CmsData;
  initialTab?: string;
}

const IMAGE_PRESETS = [
  { label: 'Zurich Headquarters (Architecture)', value: '/images/hero_halstead_hq.jpg' },
  { label: 'Solis Grid Substation (Energy)', value: '/images/sub_solis_grid.jpg' },
  { label: 'Nordhavn Electric Vessel (Maritime)', value: '/images/sub_nordhavn_marine.jpg' },
  { label: 'Veridian Geopolymer Pavilion (Materials)', value: '/images/sub_veridian_materials.jpg' },
  { label: 'Helio Bioprocessing Lab (Biotech)', value: '/images/sub_helio_biosciences.jpg' },
];

const SECTORS: SubsidiarySector[] = [
  'Energy',
  'Maritime',
  'Materials',
  'Biotech',
  'Infrastructure',
];

const STUDIO_LABEL =
  'block text-[11px] font-medium uppercase tracking-[0.08em] text-[#5C5852]';
const STUDIO_SELECT =
  'flex h-11 w-full appearance-none rounded-[4px] border border-[#D8D1C4] bg-[#FDFCFA] px-4 pr-10 text-sm text-[#161513] shadow-[0_1px_2px_rgba(20,19,17,0.025)] outline-none transition-colors hover:border-[#B5A894] focus:border-[#9A6B3F] focus:ring-2 focus:ring-[#9A6B3F]/20';
const STUDIO_TEXTAREA =
  'w-full rounded-[4px] border bg-[#FDFCFA] px-4 py-3 text-sm leading-relaxed text-[#161513] placeholder:text-[#8E877C] shadow-[0_1px_2px_rgba(20,19,17,0.025)] outline-none transition-colors hover:border-[#B5A894] focus:border-[#9A6B3F] focus:ring-2 focus:ring-[#9A6B3F]/20';

export function AdminStudio({ initialData, initialTab }: AdminStudioProps) {
  const [cms, setCms] = useState<CmsData>(initialData);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  // 1. Company Identity Draft
  const [companyDraft, setCompanyDraft] = useState<CompanyIdentity>(initialData.company);
  const [companyErrors, setCompanyErrors] = useState<Record<string, string>>({});

  // 2. Timeline Draft (Create / Edit)
  const [editingMilestoneId, setEditingMilestoneId] = useState<string | null>(null);
  const [msYear, setMsYear] = useState('');
  const [msTitle, setMsTitle] = useState('');
  const [msMetricValue, setMsMetricValue] = useState('');
  const [msMetricCaption, setMsMetricCaption] = useState('');
  const [msCategory, setMsCategory] = useState('Expansion');
  const [msSummary, setMsSummary] = useState('');
  const [msImage, setMsImage] = useState(IMAGE_PRESETS[0].value);
  const [msErrors, setMsErrors] = useState<Record<string, string>>({});

  // 3. Subsidiary Draft (Create / Edit)
  const [editingSubId, setEditingSubId] = useState<string | null>(null);
  const [subName, setSubName] = useState('');
  const [subSector, setSubSector] = useState<SubsidiarySector>('Infrastructure');
  const [subTagline, setSubTagline] = useState('');
  const [subHq, setSubHq] = useState('');
  const [subCeo, setSubCeo] = useState('');
  const [subEmployees, setSubEmployees] = useState('240');
  const [subRevenue, setSubRevenue] = useState('180');
  const [subHeadlineMetric, setSubHeadlineMetric] = useState('');
  const [subHeadlineLabel, setSubHeadlineLabel] = useState('');
  const [subSummary, setSubSummary] = useState('');
  const [subImage, setSubImage] = useState(IMAGE_PRESETS[1].value);
  const [subErrors, setSubErrors] = useState<Record<string, string>>({});

  const metrics = useMemo(() => computeGroupMetrics(cms), [cms]);
  const sortedMilestones = useMemo(() => sortTimelineMilestones(cms.timeline, 'asc'), [cms.timeline]);

  async function persistPatch(patch: Partial<CmsData>, successNote: string) {
    setSaving(true);
    setStatusMessage(null);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/cms', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMessage(json.error || 'Unable to save CMS updates.');
        return false;
      }
      setCms(json as CmsData);
      setStatusMessage(successNote);
      return true;
    } catch {
      setErrorMessage('Network error while saving changes.');
      return false;
    } finally {
      setSaving(false);
    }
  }

  // --- Company Identity Handlers ---
  async function handleSaveCompany(e: React.FormEvent) {
    e.preventDefault();
    const check = validateCompanyIdentity(companyDraft);
    if (!check.valid) {
      setCompanyErrors(check.errors);
      setErrorMessage('Please correct the highlighted company profile fields.');
      return;
    }
    setCompanyErrors({});
    await persistPatch({ company: companyDraft }, 'Company identity and hero copy published.');
  }

  // --- Timeline Handlers ---
  function resetMilestoneForm() {
    setEditingMilestoneId(null);
    setMsYear('');
    setMsTitle('');
    setMsMetricValue('');
    setMsMetricCaption('');
    setMsCategory('Expansion');
    setMsSummary('');
    setMsImage(IMAGE_PRESETS[0].value);
    setMsErrors({});
  }

  function startEditMilestone(item: TimelineMilestone) {
    setEditingMilestoneId(item.id);
    setMsYear(String(item.year));
    setMsTitle(item.title);
    setMsMetricValue(item.metricValue);
    setMsMetricCaption(item.metricCaption);
    setMsCategory(item.category);
    setMsSummary(item.summary);
    setMsImage(item.image || IMAGE_PRESETS[0].value);
    setMsErrors({});
  }

  async function handleSaveMilestone(e: React.FormEvent) {
    e.preventDefault();
    const candidate: TimelineMilestone = {
      id: editingMilestoneId || `ms-${Date.now()}`,
      year: Number(msYear),
      dateLabel: msYear.trim(),
      title: msTitle.trim(),
      metricValue: msMetricValue.trim(),
      metricCaption: msMetricCaption.trim() || msTitle.trim(),
      category: msCategory.trim() || 'Milestone',
      summary: msSummary.trim(),
      image: msImage,
    };

    const check = validateMilestone(candidate);
    if (!check.valid) {
      setMsErrors(check.errors);
      setErrorMessage('Please fix the milestone form errors before publishing.');
      return;
    }

    setMsErrors({});
    const nextList = editingMilestoneId
      ? cms.timeline.map((m) => (m.id === editingMilestoneId ? candidate : m))
      : [...cms.timeline, candidate];

    const ok = await persistPatch(
      { timeline: nextList },
      editingMilestoneId
        ? `Updated milestone "${candidate.title}".`
        : `Added ${candidate.year} milestone "${candidate.title}" to the live timeline.`
    );
    if (ok) {
      resetMilestoneForm();
    }
  }

  async function handleDeleteMilestone(item: TimelineMilestone) {
    const nextList = cms.timeline.filter((m) => m.id !== item.id);
    await persistPatch({ timeline: nextList }, `Removed milestone "${item.title}".`);
    if (editingMilestoneId === item.id) {
      resetMilestoneForm();
    }
  }

  // --- Subsidiary Handlers ---
  function resetSubForm() {
    setEditingSubId(null);
    setSubName('');
    setSubSector('Infrastructure');
    setSubTagline('');
    setSubHq('');
    setSubCeo('');
    setSubEmployees('240');
    setSubRevenue('180');
    setSubHeadlineMetric('');
    setSubHeadlineLabel('');
    setSubSummary('');
    setSubImage(IMAGE_PRESETS[1].value);
    setSubErrors({});
  }

  function startEditSubsidiary(sub: Subsidiary) {
    setEditingSubId(sub.id);
    setSubName(sub.name);
    setSubSector(sub.sector);
    setSubTagline(sub.tagline);
    setSubHq(sub.headquarters);
    setSubCeo(sub.ceoName);
    setSubEmployees(String(sub.employees));
    setSubRevenue(String(sub.annualRevenueMillions));
    setSubHeadlineMetric(sub.headlineMetric);
    setSubHeadlineLabel(sub.headlineMetricLabel);
    setSubSummary(sub.summary);
    setSubImage(sub.image);
    setSubErrors({});
  }

  async function handleSaveSubsidiary(e: React.FormEvent) {
    e.preventDefault();
    const existing = editingSubId ? cms.subsidiaries.find((s) => s.id === editingSubId) : undefined;
    const slug = ensureUniqueSlug(
      subName,
      cms.subsidiaries.map((s) => s.slug),
      existing?.slug
    );

    const candidate: Subsidiary = {
      id: existing?.id || `sub-${Date.now()}`,
      slug,
      name: subName.trim(),
      sector: subSector,
      tagline: subTagline.trim(),
      headquarters: subHq.trim(),
      foundedYear: existing?.foundedYear || 2021,
      acquiredYear: existing?.acquiredYear || 2026,
      ceoName: subCeo.trim(),
      ceoTitle: existing?.ceoTitle || 'Managing Director',
      employees: Number(subEmployees),
      annualRevenueMillions: Number(subRevenue),
      headlineMetric: subHeadlineMetric.trim(),
      headlineMetricLabel: subHeadlineLabel.trim() || 'Key operating milestone',
      summary: subSummary.trim(),
      editorialOverview:
        existing?.editorialOverview ||
        `${subName.trim()} operates autonomously within ${cms.company.name}, backed by permanent balance-sheet capital to execute multi-year engineering programs.`,
      image: subImage,
      imageCaption: existing?.imageCaption || `${subName.trim()} operations in ${subHq.trim()}.`,
      websiteDomain: existing?.websiteDomain || `${slug}.halsteadgroup.ch`,
      capabilities: existing?.capabilities || [
        {
          title: 'Core Systems Engineering',
          detail: `Dedicated R&D and precision production programs anchored in ${subHq.trim() || 'Europe'}.`,
        },
        {
          title: 'Long-Term Lifecycle Service',
          detail: 'Multi-decade maintenance, telemetry, and spare-parts commitments for institutional clients.',
        },
      ],
      keyMetrics: existing?.keyMetrics || [
        { label: subHeadlineLabel.trim() || 'Primary Metric', value: subHeadlineMetric.trim(), context: 'Verified operating output' },
        { label: 'Annual Revenue', value: `$${Number(subRevenue) || 0}M`, context: 'Audited operating revenue' },
        { label: 'Specialists', value: String(Number(subEmployees) || 0), context: subHq.trim() },
        { label: 'Ownership', value: '100%', context: 'Permanent group subsidiary' },
      ],
      milestones: existing?.milestones || [
        { year: '2026', event: `Published dedicated subsidiary profile within ${cms.company.name}.` },
      ],
    };

    const check = validateSubsidiary(candidate);
    if (!check.valid) {
      setSubErrors(check.errors);
      setErrorMessage('Please complete all required subsidiary fields.');
      return;
    }

    setSubErrors({});
    const nextSubs = editingSubId
      ? cms.subsidiaries.map((s) => (s.id === editingSubId ? candidate : s))
      : [...cms.subsidiaries, candidate];

    const ok = await persistPatch(
      { subsidiaries: nextSubs },
      editingSubId
        ? `Updated subsidiary "${candidate.name}".`
        : `Published "${candidate.name}" — dedicated page live at /subsidiaries/${candidate.slug}.`
    );
    if (ok) {
      resetSubForm();
    }
  }

  async function handleDeleteSubsidiary(sub: Subsidiary) {
    const nextSubs = cms.subsidiaries.filter((s) => s.id !== sub.id);
    await persistPatch({ subsidiaries: nextSubs }, `Removed subsidiary "${sub.name}".`);
    if (editingSubId === sub.id) {
      resetSubForm();
    }
  }

  // --- Inquiry Status Toggle ---
  async function handleToggleInquiryStatus(id: string) {
    const nextInquiries = cms.inquiries.map((inq) =>
      inq.id === id
        ? { ...inq, status: inq.status === 'New' ? ('Reviewed' as const) : ('New' as const) }
        : inq
    );
    await persistPatch({ inquiries: nextInquiries }, 'Updated inquiry review status.');
  }

  async function handleDeleteInquiry(id: string) {
    const nextInquiries = cms.inquiries.filter((inq) => inq.id !== id);
    await persistPatch({ inquiries: nextInquiries }, 'Deleted inquiry record.');
  }

  async function handleResetSeed() {
    setSaving(true);
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      const res = await fetch('/api/cms/reset', { method: 'POST' });
      const data = (await res.json()) as CmsData;
      setCms(data);
      setCompanyDraft(data.company);
      resetMilestoneForm();
      resetSubForm();
      setStatusMessage('Restored default Halstead Group seed content.');
    } catch {
      setErrorMessage('Unable to reset CMS content.');
    } finally {
      setSaving(false);
      setResetDialogOpen(false);
    }
  }

  const tabs: TabItem[] = [
    {
      id: 'identity',
      label: 'Brand & Hero',
      icon: Landmark,
      content: (
        <form onSubmit={handleSaveCompany} noValidate className="space-y-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <InputBlock
              label="Parent Company Name"
              color="zinc"
              value={companyDraft.name}
              onChange={(e) => setCompanyDraft({ ...companyDraft, name: e.target.value })}
              error={companyErrors.name}
              required
            />
            <InputBlock
              label="Location & Classification Line"
              color="zinc"
              value={companyDraft.eyebrow}
              onChange={(e) => setCompanyDraft({ ...companyDraft, eyebrow: e.target.value })}
            />
          </div>

          <InputBlock
            label="Hero Display Headline"
            color="zinc"
            value={companyDraft.heroHeadline}
            onChange={(e) => setCompanyDraft({ ...companyDraft, heroHeadline: e.target.value })}
            error={companyErrors.heroHeadline}
            required
          />

          <div className="space-y-1.5">
            <label htmlFor="hero-subheadline" className={STUDIO_LABEL}>
              Hero Subheadline
            </label>
            <textarea
              id="hero-subheadline"
              rows={3}
              value={companyDraft.heroSubheadline}
              onChange={(e) =>
                setCompanyDraft({ ...companyDraft, heroSubheadline: e.target.value })
              }
              className={`${STUDIO_TEXTAREA} ${
                companyErrors.heroSubheadline ? 'border-red-500' : 'border-[#D8D1C4]'
              }`}
            />
            {companyErrors.heroSubheadline && (
              <p className="text-xs font-medium text-red-600">{companyErrors.heroSubheadline}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <InputBlock
              label="Headquarters"
              color="zinc"
              value={companyDraft.headquarters}
              onChange={(e) => setCompanyDraft({ ...companyDraft, headquarters: e.target.value })}
              error={companyErrors.headquarters}
            />
            <InputBlock
              label="Founded Year"
              type="number"
              color="zinc"
              value={String(companyDraft.foundedYear)}
              onChange={(e) =>
                setCompanyDraft({ ...companyDraft, foundedYear: Number(e.target.value) })
              }
              error={companyErrors.foundedYear}
            />
            <InputBlock
              label="AUM ($ Billions)"
              type="number"
              step="0.1"
              color="zinc"
              value={String(companyDraft.assetsUnderManagementBillions)}
              onChange={(e) =>
                setCompanyDraft({
                  ...companyDraft,
                  assetsUnderManagementBillions: Number(e.target.value),
                })
              }
              error={companyErrors.assetsUnderManagementBillions}
            />
            <InputBlock
              label="Countries Served"
              type="number"
              color="zinc"
              value={String(companyDraft.countriesServed)}
              onChange={(e) =>
                setCompanyDraft({ ...companyDraft, countriesServed: Number(e.target.value) })
              }
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="thesis-quote" className={STUDIO_LABEL}>
              Managing Partner Pull Quote
            </label>
            <textarea
              id="thesis-quote"
              rows={2}
              value={companyDraft.thesisQuote}
              onChange={(e) => setCompanyDraft({ ...companyDraft, thesisQuote: e.target.value })}
              className={`${STUDIO_TEXTAREA} border-[#D8D1C4]`}
            />
          </div>

          <div className="flex justify-end pt-2">
            <AvaraButton
              type="submit"
              variant="default"
              color="#161513"
              loading={saving}
              className="rounded-[4px] px-6 text-sm font-semibold"
            >
              Publish Brand Changes
            </AvaraButton>
          </div>
        </form>
      ),
    },
    {
      id: 'timeline',
      label: `Timeline (${cms.timeline.length})`,
      icon: Clock,
      content: (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Milestone Authoring Form */}
          <form
            onSubmit={handleSaveMilestone}
            noValidate
            className="lg:col-span-5 space-y-4 rounded-xl border border-border bg-background p-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-medium text-foreground">
                {editingMilestoneId ? 'Edit Milestone' : 'Add Timeline Milestone'}
              </h3>
              {editingMilestoneId && (
                <button
                  type="button"
                  onClick={resetMilestoneForm}
                  className="text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <InputBlock
                label="Year"
                type="number"
                color="zinc"
                placeholder="2027"
                value={msYear}
                onChange={(e) => setMsYear(e.target.value)}
                error={msErrors.year}
                required
              />
              <InputBlock
                label="Headline Figure"
                color="zinc"
                placeholder="420 MW"
                value={msMetricValue}
                onChange={(e) => setMsMetricValue(e.target.value)}
                error={msErrors.metricValue}
                required
              />
            </div>

            <InputBlock
              label="Milestone Title"
              color="zinc"
              placeholder="Nordic Hydrogen Corridor"
              value={msTitle}
              onChange={(e) => setMsTitle(e.target.value)}
              error={msErrors.title}
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <InputBlock
                label="Figure Caption"
                color="zinc"
                placeholder="Installed regional capacity"
                value={msMetricCaption}
                onChange={(e) => setMsMetricCaption(e.target.value)}
              />
              <InputBlock
                label="Category"
                color="zinc"
                placeholder="Energy"
                value={msCategory}
                onChange={(e) => setMsCategory(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="ms-summary" className={STUDIO_LABEL}>
                Milestone Summary
              </label>
              <textarea
                id="ms-summary"
                rows={3}
                value={msSummary}
                onChange={(e) => setMsSummary(e.target.value)}
                placeholder="Describe the acquisition, engineering breakthrough, or capital milestone..."
                className={`${STUDIO_TEXTAREA} ${
                  msErrors.summary ? 'border-red-500' : 'border-[#D8D1C4]'
                }`}
              />
              {msErrors.summary && (
                <p className="text-xs font-medium text-red-600">{msErrors.summary}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="ms-image" className={STUDIO_LABEL}>
                Archival Photograph
              </label>
              <div className="relative">
                <select
                  id="ms-image"
                  value={msImage}
                  onChange={(e) => setMsImage(e.target.value)}
                  className={STUDIO_SELECT}
                >
                  {IMAGE_PRESETS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#9A6B3F]"
                />
              </div>
            </div>

            <AvaraButton
              type="submit"
              variant="default"
              color="#161513"
              loading={saving}
              className="w-full rounded-[4px] text-sm font-semibold"
            >
              <span className="inline-flex items-center gap-2">
                <Plus className="size-4" aria-hidden="true" />
                <span>{editingMilestoneId ? 'Save Milestone Update' : 'Add Milestone'}</span>
              </span>
            </AvaraButton>
          </form>

          {/* Existing Milestones List */}
          <div className="lg:col-span-7 space-y-3" data-testid="admin-timeline-list">
            <p className="text-xs text-muted-foreground">
              Sorted chronologically. Changes immediately sync to the Timeline Ruler on the home page.
            </p>
            <div className="divide-y divide-border rounded-xl border border-border bg-card">
              {sortedMilestones.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-mono font-semibold text-primary tabular-nums">
                        {item.year}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-foreground tabular-nums">
                        {item.metricValue}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                    </div>
                    <h4 className="font-medium text-foreground">{item.title}</h4>
                    <p className="line-clamp-2 text-xs text-muted-foreground">{item.summary}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label={`Edit milestone ${item.title}`}
                      onClick={() => startEditMilestone(item)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
                    >
                      <Pencil className="size-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete milestone ${item.title}`}
                      onClick={() => handleDeleteMilestone(item)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'subsidiaries',
      label: `Subsidiaries (${cms.subsidiaries.length})`,
      icon: Building2,
      content: (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Subsidiary Authoring Form */}
          <form
            onSubmit={handleSaveSubsidiary}
            noValidate
            className="lg:col-span-5 space-y-4 rounded-xl border border-border bg-background p-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-medium text-foreground">
                {editingSubId ? 'Edit Subsidiary' : 'Create Operating Subsidiary'}
              </h3>
              {editingSubId && (
                <button
                  type="button"
                  onClick={resetSubForm}
                  className="text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <InputBlock
              label="Subsidiary Name"
              color="zinc"
              placeholder="Aurelia Thermal Systems"
              value={subName}
              onChange={(e) => setSubName(e.target.value)}
              error={subErrors.name}
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="sub-sector" className={STUDIO_LABEL}>
                  Sector
                </label>
                <div className="relative">
                  <select
                    id="sub-sector"
                    value={subSector}
                    onChange={(e) => setSubSector(e.target.value as SubsidiarySector)}
                    className={STUDIO_SELECT}
                  >
                    {SECTORS.map((sec) => (
                      <option key={sec} value={sec}>
                        {sec}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#9A6B3F]"
                  />
                </div>
              </div>

              <InputBlock
                label="Headquarters"
                color="zinc"
                placeholder="Vienna, Austria"
                value={subHq}
                onChange={(e) => setSubHq(e.target.value)}
                error={subErrors.headquarters}
                required
              />
            </div>

            <InputBlock
              label="One-Line Tagline"
              color="zinc"
              placeholder="Industrial heat recovery turbines for district networks."
              value={subTagline}
              onChange={(e) => setSubTagline(e.target.value)}
              error={subErrors.tagline}
              required
            />

            <div className="grid grid-cols-3 gap-3">
              <InputBlock
                label="CEO / MD"
                color="zinc"
                placeholder="Dr. Lukas Bauer"
                value={subCeo}
                onChange={(e) => setSubCeo(e.target.value)}
                error={subErrors.ceoName}
                required
              />
              <InputBlock
                label="Employees"
                type="number"
                color="zinc"
                value={subEmployees}
                onChange={(e) => setSubEmployees(e.target.value)}
                error={subErrors.employees}
              />
              <InputBlock
                label="Revenue ($M)"
                type="number"
                color="zinc"
                value={subRevenue}
                onChange={(e) => setSubRevenue(e.target.value)}
                error={subErrors.annualRevenueMillions}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <InputBlock
                label="Headline Metric"
                color="zinc"
                placeholder="1.1 GW"
                value={subHeadlineMetric}
                onChange={(e) => setSubHeadlineMetric(e.target.value)}
                error={subErrors.headlineMetric}
                required
              />
              <InputBlock
                label="Metric Label"
                color="zinc"
                placeholder="Thermal recovery installed"
                value={subHeadlineLabel}
                onChange={(e) => setSubHeadlineLabel(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sub-summary" className={STUDIO_LABEL}>
                Executive Summary
              </label>
              <textarea
                id="sub-summary"
                rows={3}
                value={subSummary}
                onChange={(e) => setSubSummary(e.target.value)}
                placeholder="Explain the company's engineering niche and institutional customer base..."
                className={`${STUDIO_TEXTAREA} ${
                  subErrors.summary ? 'border-red-500' : 'border-[#D8D1C4]'
                }`}
              />
              {subErrors.summary && (
                <p className="text-xs font-medium text-red-600">{subErrors.summary}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sub-image" className={STUDIO_LABEL}>
                Hero Photography
              </label>
              <div className="relative">
                <select
                  id="sub-image"
                  value={subImage}
                  onChange={(e) => setSubImage(e.target.value)}
                  className={STUDIO_SELECT}
                >
                  {IMAGE_PRESETS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#9A6B3F]"
                />
              </div>
            </div>

            <AvaraButton
              type="submit"
              variant="default"
              color="#161513"
              loading={saving}
              className="w-full rounded-[4px] text-sm font-semibold"
            >
              <span className="inline-flex items-center gap-2">
                <Plus className="size-4" aria-hidden="true" />
                <span>{editingSubId ? 'Save Subsidiary Profile' : 'Publish Subsidiary'}</span>
              </span>
            </AvaraButton>
          </form>

          {/* Existing Subsidiaries List */}
          <div className="lg:col-span-7 space-y-3" data-testid="admin-subsidiaries-list">
            <p className="text-xs text-muted-foreground">
              Every subsidiary automatically generates a dedicated profile page at <code className="font-mono">/subsidiaries/[slug]</code>.
            </p>
            <div className="divide-y divide-border rounded-xl border border-border bg-card">
              {cms.subsidiaries.map((sub) => (
                <div
                  key={sub.id}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-medium text-primary">{sub.sector}</span>
                      <span aria-hidden="true">·</span>
                      <span>{sub.headquarters}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">${sub.annualRevenueMillions}M</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{sub.employees} staff</span>
                    </div>
                    <h4 className="font-serif text-lg font-medium text-foreground">{sub.name}</h4>
                    <p className="line-clamp-2 text-xs text-muted-foreground">{sub.summary}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Link
                      href={`/subsidiaries/${sub.slug}`}
                      aria-label={`Open live page for ${sub.name}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium text-primary transition-colors hover:bg-secondary"
                    >
                      <span>View</span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      aria-label={`Edit subsidiary ${sub.name}`}
                      onClick={() => startEditSubsidiary(sub)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
                    >
                      <Pencil className="size-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete subsidiary ${sub.name}`}
                      onClick={() => handleDeleteSubsidiary(sub)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'inquiries',
      label: `Inquiries (${cms.inquiries.length})`,
      icon: Inbox,
      content: (
        <div className="space-y-4" data-testid="admin-inquiries-list">
          <p className="text-xs text-muted-foreground">
            Partnership inquiries submitted from the public website appear here in real time.
          </p>

          {cms.inquiries.length === 0 ? (
            <div className="rounded-xl border border-border bg-background p-10 text-center text-sm text-muted-foreground">
              No institutional inquiries recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-border rounded-xl border border-border bg-card">
              {cms.inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span
                        className={
                          inq.status === 'New'
                            ? 'font-semibold text-primary'
                            : 'font-medium text-muted-foreground'
                        }
                      >
                        Status: {inq.status}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{inq.topic}</span>
                      <span aria-hidden="true">·</span>
                      <span>{inq.organization}</span>
                    </div>
                    <h4 className="font-medium text-foreground">
                      {inq.name}{' '}
                      <span className="font-normal text-muted-foreground">({inq.email})</span>
                    </h4>
                    <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {inq.message}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleInquiryStatus(inq.id)}
                      className="inline-flex h-9 items-center rounded-md border border-border px-3 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
                    >
                      {inq.status === 'New' ? 'Mark Reviewed' : 'Reopen'}
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete inquiry from ${inq.name}`}
                      onClick={() => handleDeleteInquiry(inq.id)}
                      className="inline-flex h-9 items-center rounded-md border border-border px-3 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ),
    },
  ];

  const resolvedDefaultTab =
    tabs.find((t) => t.id === initialTab)?.id || tabs[0].id;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader brandName={cms.company.name} mode="admin" variant="light" />

      <main className="flex-1">
        <div className="mx-auto max-w-[1320px] px-6 py-12 lg:px-12 lg:py-16">
          {/* Admin Header Bar */}
          <div className="mb-8 flex flex-col gap-6 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.08em] text-[#9A6B3F]">
                Halstead Group · Content Studio CMS
              </p>
              <h1 className="font-serif text-3xl font-normal tracking-tight text-foreground lg:text-4xl">
                Manage Group Narrative & Subsidiaries
              </h1>
              <p className="text-sm text-muted-foreground">
                Edits persist immediately to the live parent site, timeline ruler, and dedicated subsidiary pages.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setResetDialogOpen(true)}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-[4px] border border-border bg-card px-4 text-xs font-medium text-foreground whitespace-nowrap transition-colors hover:bg-secondary"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                <span>Restore Seed Data</span>
              </button>
            </div>
          </div>

          {/* Live CMS Summary Strip */}
          <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-lg border border-border bg-card p-5">
              <p className="text-xs text-muted-foreground">Subsidiaries</p>
              <p className="mt-1 font-mono text-2xl font-normal text-foreground tabular-nums">
                {metrics.subsidiaryCount}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-5">
              <p className="text-xs text-muted-foreground">Timeline Milestones</p>
              <p className="mt-1 font-mono text-2xl font-normal text-foreground tabular-nums">
                {cms.timeline.length}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-5">
              <p className="text-xs text-muted-foreground">Combined Workforce</p>
              <p className="mt-1 font-mono text-2xl font-normal text-foreground tabular-nums">
                {metrics.totalEmployees.toLocaleString()}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-5">
              <p className="text-xs text-muted-foreground">Open Inquiries</p>
              <p className="mt-1 font-mono text-2xl font-normal text-foreground tabular-nums">
                {cms.inquiries.filter((i) => i.status === 'New').length}
              </p>
            </div>
          </div>

          {/* Feedback Banner */}
          {statusMessage && (
            <div
              role="status"
              className="mb-6 flex items-center gap-2.5 rounded-[4px] border border-emerald-800/25 bg-emerald-50 px-4 py-3 text-sm text-emerald-950"
            >
              <CheckCircle2 className="size-4 shrink-0 text-emerald-800" aria-hidden="true" />
              <span>{statusMessage}</span>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="mb-6 rounded-[4px] border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
            >
              {errorMessage}
            </div>
          )}

          {/* Avara UI VerticalTabs (Horizontal Segmented Studio Workspace) */}
          <VerticalTabs
            tabs={tabs}
            orientation="horizontal"
            variant="segmented"
            color="#9A6B3F"
            defaultActiveId={resolvedDefaultTab}
          />
        </div>
      </main>

      {/* Avara UI Dialog for Seed Data Reset Confirmation */}
      <Dialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
        <DialogContent size="sm" className="bg-card text-foreground">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl font-medium">
              Restore default content?
            </DialogTitle>
            <DialogDescription>
              This resets the company profile, timeline milestones, subsidiaries, and inquiries back to the initial Halstead Group dataset.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setResetDialogOpen(false)}
              className="inline-flex h-10 items-center rounded-md border border-border px-4 text-sm font-medium text-foreground hover:bg-secondary"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleResetSeed}
              disabled={saving}
              className="inline-flex h-10 items-center rounded-md bg-destructive px-4 text-sm font-semibold text-white hover:bg-destructive/90"
            >
              {saving ? 'Restoring...' : 'Restore Seed Data'}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
