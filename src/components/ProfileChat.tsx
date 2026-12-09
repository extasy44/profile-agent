'use client';

import { useEffect, useRef, useState } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { starterQuestions } from '@/data/profile-guide';

// Answers are rendered as limited Markdown (no raw HTML).
const markdown: Components = {
  a: ({ href, children }) => {
    const external = href?.startsWith('http');
    return <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>;
  },
};

function Answer({ text }: { text: string }) {
  return (
    <div className='pf-answer'>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdown} allowedElements={['p', 'strong', 'em', 'ul', 'ol', 'li', 'a', 'code', 'br']} unwrapDisallowed>
        {text}
      </ReactMarkdown>
    </div>
  );
}

type Message = { role: 'user' | 'assistant'; content: string; mode?: 'ai' | 'guide' };

export default function ProfileChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const transcript = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);

  useEffect(() => () => request.current?.abort(), []);

  // Questions handed over from the home page arrive as ?q=…
  useEffect(() => {
    const question = new URLSearchParams(window.location.search).get('q');
    if (!question) return;
    const timer = window.setTimeout(() => {
      window.history.replaceState(null, '', window.location.pathname);
      void send(question);
    });
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (transcript.current) transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [messages, draft, pending]);

  async function send(question: string) {
    const text = question.trim();
    if (!text || request.current) return;

    const abort = new AbortController();
    request.current = abort;
    const conversation: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(conversation);
    setInput('');
    setError('');
    setPending(true);

    try {
      const response = await fetch('/api/profile-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversation.slice(-11).map(({ role, content }) => ({ role, content })) }),
        signal: abort.signal,
      });
      if (!response.ok || !response.body) throw new Error('Profile response unavailable');

      const mode = response.headers.get('X-Profile-Mode') === 'ai' ? 'ai' : 'guide';
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let answer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        if (mode === 'ai') setDraft(answer);
      }

      answer += decoder.decode();
      if (!answer.trim()) throw new Error('Empty profile response');
      setMessages([...conversation, { role: 'assistant', content: answer, mode }]);
    } catch {
      if (!abort.signal.aborted) {
        setMessages(messages);
        setInput((current) => current || text);
        setError('The answer didn’t load. You can try again.');
      }
    } finally {
      if (request.current === abort) {
        request.current = null;
        setDraft('');
        setPending(false);
      }
    }
  }

  return (
    <section className='pf-chat' aria-label='Profile conversation'>
      <header className='pf-chat-header'>
        <p>Profile agent</p>
        {messages.length > 0 && (
          <button type='button' disabled={pending} onClick={() => { setMessages([]); setInput(''); setError(''); }}>New chat</button>
        )}
      </header>

      <div className='pf-transcript' ref={transcript}>
        {messages.length === 0 ? (
          <div className='pf-starters'>
            <p>Start with a question</p>
            {starterQuestions.map((question) => (
              <button type='button' key={question} onClick={() => void send(question)}>{question}<span aria-hidden='true'>→</span></button>
            ))}
          </div>
        ) : (
          <div role='log' aria-label='Messages'>
            {messages.map(({ role, content, mode }, index) => (
              <div className={`pf-message pf-message-${role}`} key={index}>
                <span>{role === 'user' ? 'You' : mode === 'guide' ? 'Profile guide' : 'Profile agent · AI'}</span>
                {role === 'user' ? <p>{content}</p> : <Answer text={content} />}
              </div>
            ))}
          </div>
        )}
        {draft && (
          <div className='pf-message pf-message-assistant' aria-hidden='true'>
            <span>Profile agent · AI</span>
            <Answer text={draft} />
          </div>
        )}
        <p role='status' className='pf-chat-status'>{pending ? (draft ? 'Writing answer…' : 'Loading answer…') : ''}</p>
      </div>

      <form className='pf-composer' onSubmit={(event) => { event.preventDefault(); void send(input); }}>
        <label htmlFor='profile-question' className='sr-only'>Your question</label>
        <input id='profile-question' value={input} maxLength={1000} onChange={(event) => setInput(event.target.value)} placeholder='Ask about my work or experience' required />
        <button className='pf-button pf-button-solid' type='submit' disabled={pending || !input.trim()}>Send <span aria-hidden='true'>↑</span></button>
        {error && <p role='alert'>{error}</p>}
      </form>
      <p className='pf-chat-note'>Answers draw on the portfolio. Replies are labelled as AI or built-in guide.</p>
    </section>
  );
}
