import { buildFallbackReply, buildSystemPrompt } from '../src/lib/chatFallback';

declare const process: { env: Record<string, string | undefined> };

interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatPayload {
  message?: unknown;
  history?: unknown;
}

interface ChatResult {
  status: number;
  body: Record<string, unknown>;
}

const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models';

function sanitizeHistory(value: unknown): ChatTurn[] {
  if (!Array.isArray(value)) return [];
  const turns: ChatTurn[] = [];
  for (const item of value.slice(-8)) {
    if (!item || typeof item !== 'object') continue;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if ((role === 'user' || role === 'assistant') && typeof content === 'string' && content.trim()) {
      turns.push({ role, content: content.trim().slice(0, 1200) });
    }
  }
  return turns;
}

export async function handleChatRequest(payload: ChatPayload | unknown): Promise<ChatResult> {
  const safePayload = (payload && typeof payload === 'object' ? payload : {}) as ChatPayload;
  const message = typeof safePayload.message === 'string' ? safePayload.message.trim().slice(0, 2000) : '';

  if (!message) {
    return { status: 400, body: { error: 'Message is required.' } };
  }

  const fallback = (): ChatResult => ({
    status: 200,
    body: { reply: buildFallbackReply(message), source: 'fallback' },
  });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return fallback();

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const history = sanitizeHistory(safePayload.history);

  try {
    const response = await fetch(`${GEMINI_ENDPOINT}/${model}:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: buildSystemPrompt() }] },
        contents: [
          ...history.map((turn) => ({
            role: turn.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: turn.content }],
          })),
          { role: 'user', parts: [{ text: message }] },
        ],
        generationConfig: { temperature: 0.6, maxOutputTokens: 512 },
      }),
    });

    if (!response.ok) return fallback();

    const data = (await response.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = (data.candidates?.[0]?.content?.parts ?? [])
      .map((part) => part.text ?? '')
      .join('\n')
      .trim();

    if (!text) return fallback();

    return { status: 200, body: { reply: text, source: 'gemini' } };
  } catch {
    return fallback();
  }
}

export default async function handler(req: any, res: any): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  let payload: unknown = req.body;
  if (typeof payload === 'string') {
    try {
      payload = JSON.parse(payload);
    } catch {
      payload = {};
    }
  }

  const result = await handleChatRequest(payload);
  res.status(result.status).json(result.body);
}
