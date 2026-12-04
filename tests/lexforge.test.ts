import { describe, expect, test } from 'bun:test';
import { analyze, demoReviews, reportText, sources, amendment } from '../src/lib/lexforge';

describe('LexForge trust rules', () => {
 test('all source documents and jurisdictions are fictional', () => {
  for (const s of [...sources, amendment]) { expect(s.document).toContain('(fictional)'); expect(s.section).toStartWith('Demo'); }
 });
 test('every conflict is supported by an exact source', () => {
  const result = analyze(demoReviews[0].feature);
  expect(result.conflicts.length).toBe(2);
  for (const conflict of result.conflicts) for (const id of conflict.sourceIds) expect(result.requirements.some(s => s.id === id)).toBe(true);
 });
 test('no supporting source requires human review instead of guessing', () => {
  const result = analyze(demoReviews[2].feature);
  expect(result.status).toBe('Needs human review'); expect(result.requirements.length).toBe(0); expect(result.conflicts.length).toBe(0);
  expect(result.questions.some(q => q.includes('No supporting source found'))).toBe(true);
 });
 test('mandatory deletion and breach-notification rights survive retention workaround', () => {
  const result = analyze(demoReviews[0].feature);
  expect(result.solution).toContain('Keep applicable user deletion rights and breach-notification protections intact. No retention setting may disable these protections.');
  expect(result.conflicts.find(c => c.id === 'C-2')?.solution).toContain('Delete eligible personal data');
 });
 test('simulation updates applicable deletion deadline from 30 to 14 days and flags conflict', () => {
  const before = analyze(demoReviews[0].feature);
  const after = analyze(demoReviews[0].feature, true);
  expect(before.requirements.some(s => s.id === 'NU-U1')).toBe(false);
  expect(before.specification[1]).toContain('30 days'); expect(after.specification[1]).toContain('14 days');
  expect(after.requirements.some(s => s.id === 'NU-U1')).toBe(true); expect(after.affected.some(s => s.includes('C-2'))).toBe(true);
 });
 test('unrelated simulation does not add unsupported requirements', () => {
  const result = analyze(demoReviews[2].feature, true);
  expect(result.requirements.length).toBe(0); expect(result.status).toBe('Needs human review'); expect(result.affected[0]).toContain('No findings changed');
 });
 test('no conflict found is not a claim of legal compliance', () => {
  const result = analyze(demoReviews[1].feature);
  expect(result.status).toBe('No conflict found'); expect(result.assumptions).toContain('No conflict found means no issue detected by these limited demo checks, not legal compliance.');
 });
 test('report includes exact sources and fictional update for the selected feature', () => {
  const r = { ...demoReviews[0], updated: true }; const report = reportText(r, analyze(r.feature, true));
  expect(report).toContain('not legal advice'); expect(report).toContain('Example Data Protection Amendment (fictional), Demo amendment § U.1'); expect(report).toContain('14 days'); expect(report).toContain('breach-notification rights');
 });
});
