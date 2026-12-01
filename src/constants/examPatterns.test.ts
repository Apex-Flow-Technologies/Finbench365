import { describe, it, expect } from 'vitest';
import { resolveExamSeries, IN_SCOPE_PATTERNS, NISM_EXAM_PATTERNS, SELECTABLE_PATTERNS, findExamPattern, hasOfficialFigures } from './examPatterns';

/**
 * The bug these guard against: the exam runner printed a hardcoded "NISM V-A"
 * on every test, so a Research Analyst paper told the candidate sitting it that
 * it was Mutual Fund Distributors.
 */
describe('resolveExamSeries', () => {
  it("uses the test's own series", () => {
    expect(resolveExamSeries({ nismSeries: 'XV' }, { nismSeries: 'V-A' })).toBe('XV');
  });

  it('falls back to the owning course when the test has none', () => {
    expect(resolveExamSeries({ nismSeries: null }, { nismSeries: 'V-D' })).toBe('V-D');
    expect(resolveExamSeries({}, { nismSeries: 'V-D' })).toBe('V-D');
    expect(resolveExamSeries(undefined, { nismSeries: 'V-D' })).toBe('V-D');
  });

  it('returns null rather than guessing when neither has one', () => {
    expect(resolveExamSeries({ nismSeries: null }, { nismSeries: null })).toBeNull();
    expect(resolveExamSeries(null, null)).toBeNull();
    expect(resolveExamSeries(undefined, undefined)).toBeNull();
  });

  it('never invents V-A — the exact defect reported from production', () => {
    // A non-NISM course ("Financial Markets: Structure & Practice") must show
    // no badge at all, not the old default.
    expect(resolveExamSeries({ nismSeries: '' }, { nismSeries: '' })).not.toBe('V-A');
    expect(resolveExamSeries({ nismSeries: '' }, { nismSeries: '' })).toBeNull();
  });

  it('rejects a stored value that is not a real series', () => {
    expect(resolveExamSeries({ nismSeries: 'NOT-A-SERIES' }, null)).toBeNull();
    // ...but still falls through to a course that does have a valid one.
    expect(resolveExamSeries({ nismSeries: 'garbage' }, { nismSeries: 'XII' })).toBe('XII');
  });

  it('normalises casing and whitespace to the table spelling', () => {
    expect(resolveExamSeries({ nismSeries: ' v-a ' }, null)).toBe('V-A');
    expect(resolveExamSeries({ nismSeries: 'xv' }, null)).toBe('XV');
  });

  it('resolves every in-scope series to itself', () => {
    for (const p of IN_SCOPE_PATTERNS) {
      expect(resolveExamSeries({ nismSeries: p.series }, null)).toBe(p.series);
    }
  });
});

describe('IN_SCOPE_PATTERNS', () => {
  it('includes X-A, which is published and sold but was missing from both editor dropdowns', () => {
    expect(IN_SCOPE_PATTERNS.map((p) => p.series)).toContain('X-A');
  });

  it('still leads with V-A, V-B, V-D — the homepage renders only the first three', () => {
    expect(IN_SCOPE_PATTERNS.slice(0, 3).map((p) => p.series)).toEqual(['V-A', 'V-B', 'V-D']);
  });

  it('every in-scope series is resolvable by findExamPattern', () => {
    for (const p of IN_SCOPE_PATTERNS) {
      expect(findExamPattern(p.series)?.series).toBe(p.series);
    }
  });
});

describe('editor dropdown source', () => {
  it('offers every official series, including X-B and the XIX AIF series', () => {
    const all = NISM_EXAM_PATTERNS.map((p) => p.series);
    for (const s of ['X-B', 'XIX-A', 'XIX-B', 'XIX-C', 'XIX-D', 'XIX-E']) expect(all).toContain(s);
    for (const s of all) expect(resolveExamSeries({ nismSeries: s }, null)).toBe(s);
  });
});

// The 28 series in MyExams365_NISM_Certification_Catalogue.docx (client, Dec 2026).
const CATALOGUE = [
  'I', 'II-A', 'II-B', 'III-A', 'III-C', 'IV', 'V-A', 'V-B', 'V-D', 'VI', 'VII', 'VIII', 'IX',
  'X-A', 'X-B', 'XIII', 'XV', 'XVI', 'XIX-C', 'XIX-D', 'XIX-E', 'XXI-A', 'XXI-B', 'XXIII',
  'XVII', 'XXV-A', 'XXV-B', 'XII',
];

describe('NISM catalogue coverage', () => {
  it('offers every series in the client catalogue', () => {
    const offered = SELECTABLE_PATTERNS.map((p) => p.series);
    for (const s of CATALOGUE) expect(offered).toContain(s);
  });

  it('lists each series once and sorts every one in the dropdown order', () => {
    const all = NISM_EXAM_PATTERNS.map((p) => p.series);
    expect(new Set(all).size).toBe(all.length);
    expect(SELECTABLE_PATTERNS).toHaveLength(all.length);
    expect(SELECTABLE_PATTERNS[0].series).toBe('I');
  });

  it('uses the catalogue figures and never invents negative marking', () => {
    // [series, duration, marks, pass%] straight from MyExams365_NISM_Catalogue_with_Exam_Pattern.docx
    const expected: [string, number, number, number][] = [
      ['II-A', 120, 100, 50], ['II-B', 120, 100, 50], ['III-A', 120, 100, 60], ['III-C', 120, 100, 60],
      ['VI', 120, 100, 60], ['VII', 120, 100, 50], ['IX', 120, 100, 60], ['XVI', 120, 100, 60],
      ['XVII', 120, 100, 60], ['XXI-A', 120, 100, 60], ['XXI-B', 180, 150, 60], ['XXIII', 120, 100, 60],
      ['XXV-A', 60, 50, 50], ['XXV-B', 60, 50, 50],
    ];
    for (const [s, d, m, pc] of expected) {
      const p = findExamPattern(s)!;
      expect(hasOfficialFigures(p)).toBe(true);
      expect([p.durationMinutes, p.maxMarks, p.passPercent]).toEqual([d, m, pc]);
      // The catalogue does not state negative marking, so it must stay "not stated" —
      // null, which is not the same as 0 ("no negative marking").
      expect(p.negativeMarkPercent).toBeNull();
    }
  });

  it('passing score is consistent with total marks for every series', () => {
    for (const p of NISM_EXAM_PATTERNS) {
      if (!hasOfficialFigures(p)) continue;
      // pass mark is a whole number of marks, e.g. 60% of 150 = 90
      expect((p.maxMarks * p.passPercent) / 100 % 1).toBe(0);
    }
  });

  it('keeps full figures on the series we already sell', () => {
    for (const s of ['V-A', 'V-B', 'V-D', 'XV', 'XII', 'X-A', 'X-B']) {
      expect(hasOfficialFigures(findExamPattern(s))).toBe(true);
    }
  });

  it('only features series with figures on the homepage', () => {
    expect(IN_SCOPE_PATTERNS.filter(hasOfficialFigures).slice(0, 3).map((p) => p.series)).toEqual(['V-A', 'V-B', 'V-D']);
  });

  it('every new series resolves as an exam series', () => {
    for (const p of NISM_EXAM_PATTERNS) expect(resolveExamSeries({ nismSeries: p.series }, null)).toBe(p.series);
  });
});
