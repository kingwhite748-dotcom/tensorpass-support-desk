import { useState } from 'react';

const topics = [
  { match: /missing|appear|render|panel|blank|component/i, answer: 'For a missing chat panel, confirm the React and AI Connect versions, check that the component sits inside AiConnectProvider, and import the package stylesheet. If it is still missing, ask for a minimal reproduction.' },
  { match: /connect|wallet|prompt|account|sign.?in/i, answer: 'For a repeated connection prompt, ask for the browser and wallet version, the exact message, and whether an AI account is connected. Record the steps before escalating.' },
  { match: /inline|popup|layout|position/i, answer: 'For React, use AiChatInline in place of AiChatPopup inside AiConnectProvider. Check the layout at desktop and mobile widths.' },
  { match: /reply|response|customer|draft/i, answer: 'A useful reply acknowledges the report, asks for the missing details, gives one or two relevant checks and explains what to share if the problem continues.' }
];

export default function SupportGuide() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  function ask(value) {
    const text = value.trim();
    if (!text) return;
    const topic = topics.find(t => t.match.test(text));
    setMessages(previous => [...previous, { question: text, answer: topic?.answer || 'I can help with the example topics below. Try asking about a missing panel, a connection prompt, chat layout or a customer reply.' }]);
    setQuestion('');
  }
  return <section className="guide" aria-label="Offline support guide">
    <h3>Offline support guide</h3>
    <p className="muted">Free, local, rule-based answers for the example cases. No account or AI model is used.</p>
    <div className="guide-suggestions">{['Chat panel is missing', 'Connection prompt repeats', 'How do I change the layout?'].map(s => <button key={s} className="secondary" onClick={() => ask(s)}>{s}</button>)}</div>
    <div className="guide-messages" aria-live="polite">{messages.map((m, i) => <div key={i} className="guide-message"><strong>You</strong><p>{m.question}</p><strong>Support guide</strong><p>{m.answer}</p></div>)}</div>
    <form className="guide-form" onSubmit={e => { e.preventDefault(); ask(question); }}><label htmlFor="guide-question">Ask about a support case</label><div><input id="guide-question" value={question} onChange={e => setQuestion(e.target.value)} placeholder="Type your question" required /><button className="primary" type="submit">Ask</button></div></form>
  </section>;
}
