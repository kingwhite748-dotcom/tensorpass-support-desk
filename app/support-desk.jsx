'use client';

import { useState } from 'react';
import { lazy, Suspense } from 'react';
import SupportGuide from './support-guide';
const AiAssistant = lazy(() => import('./ai-assistant'));
const cases = [
  { id: '1042', title: 'Chat panel is missing', category: 'Integration', customer: 'Morgan', report: 'I added the React chat component but nothing appears on my page.', steps: ['Confirm the framework and package version.', 'Check that the component is inside AiConnectProvider.', 'Confirm the package stylesheet is imported.', 'Request a minimal reproduction if the panel still does not appear.'], reply: 'Hi Morgan, thanks for reporting this. Could you share your React and AI Connect versions? Please check that the chat component is inside AiConnectProvider and that the stylesheet is imported. If it still doesn’t appear, a small reproduction would help us investigate.' },
  { id: '1043', title: 'Connection prompt repeats', category: 'Connection', customer: 'Sam', report: 'The chat opens, but I keep seeing the connect prompt.', steps: ['Ask which browser and wallet the visitor uses.', 'Capture the exact message shown in the connect window.', 'Confirm whether the visitor has connected an AI account.', 'Record the steps and escalate if the behavior persists.'], reply: 'Hi Sam, could you share your browser, wallet version and the exact prompt you see? Please also confirm whether an AI account is connected in the wallet. Those details will help narrow down the next step.' },
  { id: '1044', title: 'Choosing a chat layout', category: 'How-to', customer: 'Taylor', report: 'How do I switch from a popup to an inline chat?', steps: ['Confirm the integration framework.', 'Point to the matching chat module in the README.', 'Ask the customer to verify the layout on a narrow screen.'], reply: 'Hi Taylor, if you use the React package, try AiChatInline in place of AiChatPopup within your provider. The README lists the available modules. Let us know which framework you use if you’d like a matching example.' }
];

export default function SupportDesk({ siteKey }) {
  const [selected, select] = useState(cases[0]);
  const [done, setDone] = useState({});
  const [checked, setChecked] = useState({});
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState('case');
  const [connectLive, setConnectLive] = useState(false);
  const currentChecks = checked[selected.id] || [];
  function toggleStep(index) {
    setChecked(previous => {
      const steps = previous[selected.id] || [];
      return { ...previous, [selected.id]: steps.includes(index) ? steps.filter(i => i !== index) : [...steps, index] };
    });
  }
  async function copyReply() {
    try { await navigator.clipboard.writeText(selected.reply); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { setCopied(false); }
  }
  return <main className="shell">
    <header className="top"><div className="brand"><span className="mark" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M10 12.5A4.5 4.5 0 0 1 14.5 8h11A4.5 4.5 0 0 1 30 12.5v9a4.5 4.5 0 0 1-4.5 4.5H20l-6.5 5v-5.5a4.5 4.5 0 0 1-3.5-4.4z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="m15 17 3.3 3.3 6.8-7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg></span><div><strong>Support Desk</strong><small>AI Connect workspace</small></div></div><span className="badge">Portfolio demo</span></header>
    <section className="intro"><p className="eyebrow">SUPPORT OPERATIONS</p><h1>Case workspace</h1><p className="muted">Review example reports, follow a triage checklist and prepare a customer response.</p></section>
    <div className="workspace"><aside className="queue"><h2>Case queue <span>{cases.length}</span></h2>{cases.map(c => <button key={c.id} className={'case-button ' + (selected.id === c.id ? 'active' : '')} onClick={() => { select(c); setCopied(false); setTab('case'); }} aria-pressed={selected.id === c.id}><small>#{c.id} · {done[c.id] ? 'Reviewed' : 'Open'}</small><strong>{c.title}</strong></button>)}</aside>
    <section className="panel"><nav className="tabs" aria-label="Workspace views"><button onClick={() => setTab('case')} aria-pressed={tab === 'case'}>Case details</button><button onClick={() => setTab('ai')} aria-pressed={tab === 'ai'}>AI assistant</button></nav>
      {tab === 'ai' ? <div className="content"><h2>AI assistant</h2><Suspense fallback={<p>Loading AI Connect...</p>}><AiAssistant siteKey={siteKey} /></Suspense><details className="live-option"><summary>Offline support guide</summary><SupportGuide /></details></div> : <div className="content">
        <div className="meta"><span>#{selected.id}</span><span>{selected.category}</span></div><h2>{selected.title}</h2><p className="muted">Reported by {selected.customer} · Illustrative case</p>
        <blockquote>{selected.report}</blockquote><div className="check-heading"><h3>Triage checklist</h3><span aria-live="polite">{currentChecks.length} of {selected.steps.length} complete</span></div><progress className="check-progress" value={currentChecks.length} max={selected.steps.length} aria-label="Triage progress" /><div className="checks" key={selected.id}>{selected.steps.map((s, index) => <label key={s} className={currentChecks.includes(index) ? 'step-done' : ''}><input type="checkbox" checked={currentChecks.includes(index)} onChange={() => toggleStep(index)} /> <span>{s}</span></label>)}</div>
        <h3>Suggested response</h3><p className="reply">{selected.reply}</p><div className="actions"><button className="primary" onClick={copyReply}>{copied ? 'Copied' : 'Copy response'}</button><button className="secondary" onClick={() => setDone(d => ({ ...d, [selected.id]: !d[selected.id] }))}>{done[selected.id] ? 'Mark open' : 'Mark reviewed'}</button></div>
      </div>}
    </section></div><footer><span>© 2026 Support Desk</span><span>Independent portfolio sample · Example cases only</span></footer>
  </main>;
}

