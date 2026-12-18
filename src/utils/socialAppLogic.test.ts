import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createSeedIdeas, createSeedPosts } from '../data/socialAppData.ts';
import {
  buildMonthGrid,
  buildPostShareSummary,
  buildWhatsAppShareUrl,
  computeHomeSummary,
  convertIdeaToPost,
  countChecklistDone,
  filterPostsByBrand,
  searchAndFilterPosts,
  toIsoDate,
} from './socialAppLogic.ts';

describe('socialAppLogic', () => {
  const baseDate = new Date(2026, 11, 18); // 2026-12-18
  const todayIso = toIsoDate(baseDate);

  it('builds a full 7-column calendar grid for December 2026', () => {
    const grid = buildMonthGrid(2026, 11);
    assert.equal(grid.length % 7, 0);
    const decDays = grid.filter((c) => c.inCurrentMonth);
    assert.equal(decDays.length, 31);
    assert.equal(decDays[0].iso, '2026-12-01');
    assert.equal(decDays[30].iso, '2026-12-31');
  });

  it('computes dynamic Home KPI counts accurately', () => {
    const posts = createSeedPosts(baseDate);
    const summary = computeHomeSummary(posts, todayIso);
    assert.equal(summary.todayCount, 2);
    assert.ok(summary.pendingApprovalCount >= 2);
    assert.ok(summary.inProductionCount >= 2);
    assert.ok(summary.upcomingPosts.every((p) => p.status !== 'publicado' && p.date >= todayIso));
  });

  it('filters posts by brand properly', () => {
    const posts = createSeedPosts(baseDate);
    assert.equal(filterPostsByBrand(posts, 'all').length, posts.length);
    const cestasPosts = filterPostsByBrand(posts, 'cestas');
    assert.ok(cestasPosts.length > 0);
    assert.ok(cestasPosts.every((p) => p.brandId === 'cestas'));
  });

  it('searches and filters posts by keyword and status', () => {
    const posts = createSeedPosts(baseDate);
    const result = searchAndFilterPosts(posts, 'chocolate', 'producao');
    assert.equal(result.length, 1);
    assert.equal(result[0].brandId, 'cestas');

    const byStatus = searchAndFilterPosts(posts, '', 'publicado');
    assert.ok(byStatus.length >= 3);
    assert.ok(byStatus.every((p) => p.status === 'publicado'));
  });

  it('counts checklist progress cleanly', () => {
    assert.deepEqual(
      countChecklistDone({
        artApproved: true,
        captionReviewed: true,
        bioLinkOk: false,
        timeChecked: true,
      }),
      { done: 3, total: 4 }
    );
  });

  it('converts an idea into a draft post keeping brand, hook and target date', () => {
    const ideas = createSeedIdeas(baseDate);
    const draft = convertIdeaToPost(ideas[0], '2026-12-22');
    assert.equal(draft.brandId, ideas[0].brandId);
    assert.equal(draft.title, ideas[0].title);
    assert.equal(draft.date, '2026-12-22');
    assert.equal(draft.status, 'ideia');
    assert.ok(draft.caption.includes(ideas[0].hook));
    assert.equal(draft.imageUrl.length > 0, true);
  });

  it('formats share summary and safe WhatsApp share URL', () => {
    const posts = createSeedPosts(baseDate);
    const summary = buildPostShareSummary(posts[0]);
    assert.ok(summary.includes(posts[0].title));
    assert.ok(summary.includes('Legenda:'));
    assert.ok(summary.includes('Checklist:'));
    const waUrl = buildWhatsAppShareUrl(summary);
    assert.ok(waUrl.startsWith('https://wa.me/?text='));
  });
});
