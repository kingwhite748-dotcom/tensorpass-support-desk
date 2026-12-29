'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider, AiChatInline } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';

export default function AiAssistant({ siteKey }) {
  const client = useMemo(() => new AiConnect({ ...(siteKey ? { siteKey } : {}), signInCallback: '/callback.html' }), [siteKey]);
  const [expanded, setExpanded] = useState(false);
  const frame = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    toggle.current?.focus();
    function handleKey(event) {
      if (event.key === 'Escape') { event.preventDefault(); setExpanded(false); return; }
      if (event.key !== 'Tab') return;
      const items = [...(frame.current?.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href], [tabindex="0"]') || [])].filter(el => el.getClientRects().length);
      if (!items.length) return;
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items[items.length - 1].focus(); }
      else if (!event.shiftKey && document.activeElement === items[items.length - 1]) { event.preventDefault(); items[0].focus(); }
    }
    document.addEventListener('keydown', handleKey);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', handleKey); toggle.current?.focus(); };
  }, [expanded]);
  return <div ref={frame} className={'desk-chat' + (expanded ? ' desk-chat-expanded' : '')} role={expanded ? 'dialog' : undefined} aria-modal={expanded ? true : undefined} aria-label={expanded ? 'Expanded support chat' : undefined}>
    <div className="desk-chat-surface">
      <div className="desk-chat-toolbar"><span>{expanded ? 'Expanded conversation' : 'Conversation view'}</span><button ref={toggle} type="button" className="secondary" onClick={() => setExpanded(v => !v)} aria-expanded={expanded}>{expanded ? 'Return to compact view' : 'Expand chat'}</button></div>
      <AiConnectProvider client={client} locale="en">
        <AiChatInline title="Support assistant" intro="Ask about AI Connect support cases and troubleshooting." suggestions={['How do I troubleshoot a missing chat panel?', 'What should I ask about a repeated connection prompt?']} system="You are a support assistant for AI Connect. Help users clarify integration questions. Ask for framework, version and reproducible steps. Do not claim you have inspected their setup." />
      </AiConnectProvider>
    </div>
  </div>;
}

