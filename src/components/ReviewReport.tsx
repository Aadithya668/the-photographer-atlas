import { Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import type { Analysis, Review } from '@/lib/lexforge';

export function ReviewReport({ review, result }: { review: Review; result: Analysis }) {
  return <article className="report-view">
    <div className="section-heading report-controls"><h2 className="font-bold text-lg">Review report</h2><Button variant="outline" onClick={() => window.print()}><Printer size={16}/>Print / Save as PDF</Button></div>
    <h2 className="text-xl font-bold">LexForge — {review.feature.name}</h2>
    <p className="my-3 text-sm">Prototype for compliance-engineering drafts only. Not legal advice. Demo rules are fictional.</p>
    <section className="result-section"><h2>{result.status}</h2><p>{result.summary}</p><p>{review.feature.description}</p><p>{review.feature.area} · {review.feature.jurisdictions.join(', ')} (fictional)</p></section>
    <section className="result-section"><h2>Sourced demo requirements</h2>{result.requirements.length ? result.requirements.map(s => <div key={s.id} className="report-source"><h3 className="font-semibold">{s.title} — <Link className="text-primary underline" to={`/sources#${s.id}`}>{s.id} (fictional)</Link></h3><p>{s.jurisdiction} — {s.document}, {s.section}</p><p>{s.text}</p></div>) : <p>No supporting source found — Needs human review.</p>}</section>
    <section className="result-section"><h2>Potential conflicts</h2>{result.conflicts.length ? result.conflicts.map(c => <div key={c.id} className="report-source"><h3 className="font-semibold">{c.title}</h3><p>Fictional sources: {c.sourceIds.map((id, i) => <span key={id}>{i > 0 && ', '}<Link className="text-primary underline" to={`/sources#${id}`}>{id}</Link></span>)}</p><p>{c.why}</p><p>Suggested design (not a legal conclusion): {c.solution}</p></div>) : <p>{result.requirements.length ? 'No conflict found in demo data. Human validation is still required.' : 'No supporting source found. Conflicts cannot be assessed.'}</p>}</section>
    {[{ title: 'Suggested technical design', items: result.solution }, { title: 'Draft product / policy specification', items: result.specification }, { title: 'Assumptions, not facts', items: result.assumptions }, { title: 'Questions for a human reviewer', items: result.questions }, ...(result.updated ? [{ title: 'Fictional simulated update — review again', items: [result.requirements.some(s => s.id === 'NU-U1') ? 'NU-U1 — Example Data Protection Amendment (fictional), Demo amendment § U.1: eligible deletion changes from 30 to 14 days, including eligible backups.' : 'No applicable fictional rule change.', ...result.affected] }] : [])].map(group => <section className="result-section" key={group.title}><h2>{group.title}</h2><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></section>)}
    <p className="text-xs">Preserve applicable deletion and breach-notification rights. Human legal review is required before release. No live laws are accessed or monitored.</p>
  </article>;
}