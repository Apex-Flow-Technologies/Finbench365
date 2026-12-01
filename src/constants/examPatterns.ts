/**
 * Official NISM exam patterns.
 *
 * Source: the "NISM Exam Patterns" sheet of the MyExams365 Team & Developer
 * Checklist, itself taken from nism.ac.in/certifications.
 *
 * These are REFERENCE DEFAULTS used to seed a new mock test in the editor. They
 * are not what grading reads — the authoritative values live on each
 * `mock_tests` document, so an admin can override them per test without a code
 * change. See `resolveExamPattern()` in lib/exams/scoring.ts.
 */

export interface NismExamPattern {
  /** NISM series code, e.g. 'V-A'. */
  series: string;
  name: string;
  /** Plain-language description of who the exam is for, shown on the storefront. */
  description: string;
  /**
   * Duration, marks and pass mark are null for a series we list but have no
   * verified official pattern for; negativeMarkPercent is null where the source
   * does not state it (the 14 series added from the Dec 2026 catalogue give
   * duration, marks and pass score only). Nothing here is guessed: the
   * storefront prints these to candidates and the test editor copies them onto
   * tests. Use hasOfficialFigures() before reading duration, marks or pass mark,
   * and treat a null negativeMarkPercent as "not stated", never as zero.
   */
  durationMinutes: number | null;
  /** 1 mark per question across every series currently in scope. */
  maxMarks: number | null;
  passPercent: number | null;
  /**
   * Deducted per WRONG answer, as a percentage of that question's mark value.
   * 25 on a 1-mark question means -0.25. Unattempted questions are never
   * penalised. 0 means the series has no negative marking.
   */
  negativeMarkPercent: number | null;
  /** Whether we currently sell preparation for this exam. */
  inScope: boolean;
}

export const NISM_EXAM_PATTERNS: NismExamPattern[] = [
  { series: 'V-A', name: 'Mutual Fund Distributors', description: 'The core certification required to sell and distribute mutual funds in India.',                              durationMinutes: 120, maxMarks: 100, passPercent: 50, negativeMarkPercent: 0,  inScope: true },
  { series: 'V-B', name: 'Mutual Fund Foundation', description: 'A beginner-friendly starting point for anyone new to mutual fund distribution.',                                durationMinutes: 120, maxMarks: 50,  passPercent: 50, negativeMarkPercent: 0,  inScope: true },
  { series: 'V-D', name: 'Mutual Fund — Specialized Investment Fund Distributors', description: 'Required if you want to distribute Specialized Investment Funds (SIFs).', durationMinutes: 180, maxMarks: 150, passPercent: 60, negativeMarkPercent: 10, inScope: true },
  { series: 'XV', name: 'Research Analyst', description: 'Mandatory for anyone wanting to work as a SEBI-registered research analyst.',                                      durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: 25, inScope: true },
  { series: 'XIII', name: 'Common Derivatives (combined exam)', description: 'The combined derivatives exam, covering equity, currency and interest rate products.',                    durationMinutes: 180, maxMarks: 150, passPercent: 60, negativeMarkPercent: 25, inScope: true },
  { series: 'I', name: 'Currency Derivatives', description: 'For those looking to trade or advise on currency derivative products.',                                  durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: 25, inScope: true },
  { series: 'IV', name: 'Interest Rate Derivatives', description: 'For those dealing in interest rate derivative products in the market.',                             durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: 25, inScope: true },
  { series: 'VIII', name: 'Equity Derivatives', description: 'For those looking to trade or advise on equity derivative products.',                                    durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: 25, inScope: true },
  { series: 'XII', name: 'Securities Markets Foundation', description: 'A foundational exam covering how the securities market works overall.',                         durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: 0,  inScope: true },
  { series: 'X-A', name: 'Investment Adviser (Level 1)', description: 'The first step to becoming a SEBI-registered investment adviser.',                          durationMinutes: 180, maxMarks: 150, passPercent: 60, negativeMarkPercent: 25, inScope: true },
  { series: 'X-B', name: 'Investment Adviser (Level 2)', description: 'The advanced level for advisers, covering deeper financial planning skills.',                          durationMinutes: 180, maxMarks: 150, passPercent: 60, negativeMarkPercent: 25, inScope: false },
  { series: 'XIX-A', name: 'AIF (Category I & II) Distributors', description: 'Required to distribute Category I & II Alternative Investment Funds.',                    durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: 10, inScope: false },
  { series: 'XIX-B', name: 'AIF (Category III) Distributors', description: 'Required to distribute Category III Alternative Investment Funds.',                       durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: 10, inScope: false },
  { series: 'XIX-C', name: 'AIF Managers', description: 'For managers of Alternative Investment Funds.',                                          durationMinutes: 180, maxMarks: 150, passPercent: 60, negativeMarkPercent: 25, inScope: false },
  { series: 'XIX-D', name: 'AIF (Category I & II) Managers', description: 'For managers of Category I & II Alternative Investment Funds.',                        durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: 25, inScope: false },
  { series: 'XIX-E', name: 'AIF (Category III) Managers', description: 'For managers of Category III Alternative Investment Funds.',                           durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: 25, inScope: false },
  // ---- Listed in the MyExams365 NISM catalogue (Dec 2026) ----------------------
  // The catalogue gives series and titles only — no durations, marks or pass
  // marks — so those stay null rather than guessed. The catalogue itself says it
  // does not confirm each exam is currently active; verify with NISM
  // (nism.ac.in/certifications) before publishing mocks. Names are as the
  // catalogue writes them.
  { series: 'II-A', name: 'RTA — Corporate', description: 'Mock tests for NISM Series II-A: RTA — Corporate.', durationMinutes: 120, maxMarks: 100, passPercent: 50, negativeMarkPercent: null, inScope: false },
  { series: 'II-B', name: 'RTA — Mutual Fund', description: 'Mock tests for NISM Series II-B: RTA — Mutual Fund.', durationMinutes: 120, maxMarks: 100, passPercent: 50, negativeMarkPercent: null, inScope: false },
  { series: 'III-A', name: 'Securities Intermediaries Compliance (Non-Fund)', description: 'Mock tests for NISM Series III-A: Securities Intermediaries Compliance (Non-Fund).', durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: null, inScope: false },
  { series: 'III-C', name: 'Securities Intermediaries Compliance (Fund)', description: 'Mock tests for NISM Series III-C: Securities Intermediaries Compliance (Fund).', durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: null, inScope: false },
  { series: 'VI', name: 'Depository Operations', description: 'Mock tests for NISM Series VI: Depository Operations.', durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: null, inScope: false },
  { series: 'VII', name: 'Securities Operations and Risk Management', description: 'Mock tests for NISM Series VII: Securities Operations and Risk Management.', durationMinutes: 120, maxMarks: 100, passPercent: 50, negativeMarkPercent: null, inScope: false },
  { series: 'IX', name: 'Merchant Banking', description: 'Mock tests for NISM Series IX: Merchant Banking.', durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: null, inScope: false },
  { series: 'XVI', name: 'Commodity Derivatives', description: 'Mock tests for NISM Series XVI: Commodity Derivatives.', durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: null, inScope: false },
  { series: 'XVII', name: 'Retirement Adviser', description: 'Mock tests for NISM Series XVII: Retirement Adviser.', durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: null, inScope: false },
  { series: 'XXI-A', name: 'PMS Distributors', description: 'Mock tests for NISM Series XXI-A: PMS Distributors.', durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: null, inScope: false },
  { series: 'XXI-B', name: 'Portfolio Managers', description: 'Mock tests for NISM Series XXI-B: Portfolio Managers.', durationMinutes: 180, maxMarks: 150, passPercent: 60, negativeMarkPercent: null, inScope: false },
  { series: 'XXIII', name: 'Social Impact Assessors', description: 'Mock tests for NISM Series XXIII: Social Impact Assessors.', durationMinutes: 120, maxMarks: 100, passPercent: 60, negativeMarkPercent: null, inScope: false },
  { series: 'XXV-A', name: 'Persons Associated with Research Services (Sales and Other Non-Core Services)', description: 'Mock tests for NISM Series XXV-A: Persons Associated with Research Services (Sales and Other Non-Core Services).', durationMinutes: 60, maxMarks: 50, passPercent: 50, negativeMarkPercent: null, inScope: false },
  { series: 'XXV-B', name: 'Persons Associated with Investment Advice (Sales and Other Non-Core Services)', description: 'Mock tests for NISM Series XXV-B: Persons Associated with Investment Advice (Sales and Other Non-Core Services).', durationMinutes: 60, maxMarks: 50, passPercent: 50, negativeMarkPercent: null, inScope: false },
];

export function findExamPattern(series: string | undefined | null): NismExamPattern | null {
  if (!series) return null;
  const key = series.trim().toUpperCase();
  return NISM_EXAM_PATTERNS.find((p) => p.series.toUpperCase() === key) ?? null;
}

/**
 * The NISM series to display for a test, or null when there isn't one.
 *
 * The exam runner used to print a hardcoded "NISM V-A" on every test, so a
 * Research Analyst or Securities Markets paper announced itself as Mutual Fund
 * Distributors to the candidate sitting it. Reported by a client whose students
 * hit it mid-exam.
 *
 * Resolution order is test, then its owning course. A test carries its own
 * series once someone picks a pattern in the test editor; the course-level
 * value covers tests created before that, or where the series was only ever set
 * on the exam. The returned code comes from the pattern table rather than the
 * stored string, so the badge can only ever show a real series.
 *
 * Returns null — meaning show no badge at all — when neither is set or the
 * stored value is unknown. Showing nothing is correct for a non-NISM course,
 * and is always better than naming the wrong exam.
 */
export function resolveExamSeries(
  test?: { nismSeries?: string | null } | null,
  course?: { nismSeries?: string | null } | null,
): string | null {
  const pattern = findExamPattern(test?.nismSeries) ?? findExamPattern(course?.nismSeries);
  return pattern ? pattern.series : null;
}

/**
 * The series featured on the homepage. NOT what the editors offer: both editor
 * dropdowns list every official series (NISM_EXAM_PATTERNS), so the content team
 * can link a new exam such as X-B without a code change. Gating the dropdowns on
 * this flag meant every new series needed a developer first.
 */
export const IN_SCOPE_PATTERNS = NISM_EXAM_PATTERNS.filter((p) => p.inScope);

/**
 * True when this series has a verified duration, total marks and pass mark.
 * negativeMarkPercent is separate and may still be null — check it on its own.
 */
export function hasOfficialFigures(p: NismExamPattern | null | undefined): p is NismExamPattern & {
  durationMinutes: number; maxMarks: number; passPercent: number;
} {
  return !!p && p.durationMinutes !== null && p.maxMarks !== null && p.passPercent !== null;
}

/** Natural order for the editors' dropdowns — I, II-A … XXV-B — rather than table order. */
const SERIES_ORDER = [
  'I', 'II-A', 'II-B', 'III-A', 'III-C', 'IV', 'V-A', 'V-B', 'V-D', 'VI', 'VII', 'VIII', 'IX',
  'X-A', 'X-B', 'XII', 'XIII', 'XV', 'XVI', 'XVII', 'XIX-A', 'XIX-B', 'XIX-C', 'XIX-D', 'XIX-E',
  'XXI-A', 'XXI-B', 'XXIII', 'XXV-A', 'XXV-B',
];
export const SELECTABLE_PATTERNS: NismExamPattern[] = [...NISM_EXAM_PATTERNS].sort((a, b) => {
  const ia = SERIES_ORDER.indexOf(a.series), ib = SERIES_ORDER.indexOf(b.series);
  return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
});
