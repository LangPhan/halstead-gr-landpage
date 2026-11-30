import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeGroupMetrics,
  ensureUniqueSlug,
  filterSubsidiariesBySector,
  filterTimelineByCategory,
  getAvailableSectors,
  getAvailableTimelineCategories,
  slugify,
  sortTimelineMilestones,
  validateCompanyIdentity,
  validateInquiry,
  validateMilestone,
  validateSubsidiary,
} from './cms-logic';
import { SEED_CMS_DATA } from './cms-seed';

test('slugify and ensureUniqueSlug normalize names and prevent collisions', () => {
  assert.equal(slugify('Solis Grid Systems!'), 'solis-grid-systems');
  assert.equal(slugify('  Nordhavn & Co.  '), 'nordhavn-co');
  assert.equal(
    ensureUniqueSlug('Solis Grid', ['solis-grid', 'nordhavn-marine']),
    'solis-grid-2'
  );
  assert.equal(
    ensureUniqueSlug('Solis Grid', ['solis-grid', 'solis-grid-2'], 'solis-grid'),
    'solis-grid'
  );
});

test('sortTimelineMilestones orders entries chronologically', () => {
  const unsorted = [
    { ...SEED_CMS_DATA.timeline[4], year: 2020 },
    { ...SEED_CMS_DATA.timeline[0], year: 1998 },
    { ...SEED_CMS_DATA.timeline[6], year: 2026 },
  ];
  const asc = sortTimelineMilestones(unsorted, 'asc');
  assert.deepEqual(
    asc.map((m) => m.year),
    [1998, 2020, 2026]
  );

  const desc = sortTimelineMilestones(unsorted, 'desc');
  assert.deepEqual(
    desc.map((m) => m.year),
    [2026, 2020, 1998]
  );
});

test('getAvailableTimelineCategories and filterTimelineByCategory filter chronicle eras cleanly', () => {
  const categories = getAvailableTimelineCategories(SEED_CMS_DATA.timeline);
  assert.equal(categories[0], 'All Eras');
  assert.ok(categories.includes('Foundation'));
  assert.equal(
    filterTimelineByCategory(SEED_CMS_DATA.timeline, 'All Eras').length,
    SEED_CMS_DATA.timeline.length
  );
  const foundationOnly = filterTimelineByCategory(SEED_CMS_DATA.timeline, 'Foundation');
  assert.ok(foundationOnly.length >= 1);
  assert.ok(foundationOnly.every((m) => m.category === 'Foundation'));
});

test('filterSubsidiariesBySector and getAvailableSectors filter accurately', () => {
  const sectors = getAvailableSectors(SEED_CMS_DATA.subsidiaries);
  assert.equal(sectors[0], 'All');
  assert.ok(sectors.includes('Energy'));
  assert.ok(sectors.includes('Maritime'));

  assert.equal(
    filterSubsidiariesBySector(SEED_CMS_DATA.subsidiaries, 'All').length,
    SEED_CMS_DATA.subsidiaries.length
  );
  const maritime = filterSubsidiariesBySector(SEED_CMS_DATA.subsidiaries, 'Maritime');
  assert.equal(maritime.length, 1);
  assert.equal(maritime[0].slug, 'nordhavn-marine');
});

test('computeGroupMetrics aggregates subsidiary headcount, revenue, and tenure', () => {
  const metrics = computeGroupMetrics(SEED_CMS_DATA, 2026);
  assert.equal(metrics.yearsOperating, 28);
  assert.equal(metrics.subsidiaryCount, 4);
  assert.equal(metrics.totalEmployees, 680 + 540 + 790 + 470);
  assert.equal(metrics.combinedRevenueMillions, 490 + 345 + 520 + 310);
  assert.equal(metrics.assetsUnderManagementLabel, '$4.8B');
});

test('validators reject invalid inputs and accept valid payloads', () => {
  const badCompany = validateCompanyIdentity({ name: 'A', heroHeadline: 'Hi', foundedYear: 1700 });
  assert.equal(badCompany.valid, false);
  assert.ok(badCompany.errors.name);
  assert.ok(badCompany.errors.heroHeadline);
  assert.ok(badCompany.errors.foundedYear);

  const goodCompany = validateCompanyIdentity(SEED_CMS_DATA.company);
  assert.equal(goodCompany.valid, true);

  const badMilestone = validateMilestone({ year: 1800, title: 'No', metricValue: '', summary: 'Short' });
  assert.equal(badMilestone.valid, false);
  assert.equal(Object.keys(badMilestone.errors).length, 4);

  const goodMilestone = validateMilestone({
    year: 2027,
    title: 'Nordic Hydrogen Corridor',
    metricValue: '420 MW',
    summary: 'Commissioned zero-carbon industrial electrolysis facility with regional port partners.',
  });
  assert.equal(goodMilestone.valid, true);

  const badSub = validateSubsidiary({ name: '', employees: 0, annualRevenueMillions: -10 });
  assert.equal(badSub.valid, false);
  assert.ok(badSub.errors.name);
  assert.ok(badSub.errors.employees);
  assert.ok(badSub.errors.annualRevenueMillions);

  const goodSub = validateSubsidiary(SEED_CMS_DATA.subsidiaries[0]);
  assert.equal(goodSub.valid, true);

  const badInquiry = validateInquiry({
    name: 'J',
    email: 'not-an-email',
    organization: '',
    message: 'Too short',
  });
  assert.equal(badInquiry.valid, false);
  assert.equal(Object.keys(badInquiry.errors).length, 4);

  const goodInquiry = validateInquiry({
    name: 'Elena Rostova',
    email: 'elena@nordicgrid.se',
    organization: 'NordicGrid AB',
    message: 'We would like to discuss a multi-year substation storage partnership in Sweden.',
  });
  assert.equal(goodInquiry.valid, true);
});
