import OpenAI from 'openai';
import { answerFromProfile, profileContext } from '@/data/profile-guide';

type ProfileMessage = { role: 'user' | 'assistant'; content: string };

function isProfileMessage(value: unknown): value is ProfileMessage {
  if (!value || typeof value !== 'object' || !('role' in value) || !('content' in value)) return false;
  return (value.role === 'user' || value.role === 'assistant') &&
    typeof value.content === 'string' && value.content.trim().length > 0 &&
    value.content.length <= (value.role === 'user' ? 1000 : 5000);
}

const instructions = `You are the profile assistant for Heejun Seo. Answer in third person using only the portfolio facts below.
Explain the technical work in plain language. Distinguish general engineering rationale from things Heejun actually did.
If the profile does not document an answer, say so. Do not invent projects, metrics, technical decisions or employment dates.
Redirect unrelated requests to topics covered by the portfolio. Keep replies concise: short paragraphs, with **bold** and simple bullet lists where they help. No headings, tables or code blocks.

Portfolio facts:
${JSON.stringify(profileContext)}`;

const headers = { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' };

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const messages = body && typeof body === 'object' && 'messages' in body ? body.messages : null;

  if (!Array.isArray(messages) || messages.length > 11 || !messages.every(isProfileMessage) || messages.at(-1)?.role !== 'user') {
    return new Response('Send a valid profile question.', { status: 400 });
  }

  const question = messages[messages.length - 1].content;
  const guide = () => new Response(answerFromProfile(question), { headers: { ...headers, 'X-Profile-Mode': 'guide' } });
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return guide();

  try {
    const response = await new OpenAI({ apiKey }).chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'system', content: instructions }, ...messages],
      max_completion_tokens: 450,
      stream: true,
    }, { signal: request.signal, maxRetries: 0, timeout: 15000 });

    const iterator = response[Symbol.asyncIterator]();
    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      async pull(controller) {
        const { done, value } = await iterator.next();
        if (done) controller.close();
        else {
          const text = value.choices[0]?.delta?.content;
          if (text) controller.enqueue(encoder.encode(text));
        }
      },
      async cancel() {
        await iterator.return?.();
      },
    });

    return new Response(stream, { headers: { ...headers, 'X-Profile-Mode': 'ai' } });
  } catch {
    return guide();
  }
}
