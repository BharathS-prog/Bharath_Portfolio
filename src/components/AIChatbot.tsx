import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { QUICK_PROMPTS, buildFallbackReply } from '../lib/chatFallback';

interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  content: string;
}

const GREETING =
  "Hi, I'm Vyraxon AI. Ask me about Bharath S, Vyraxon's B2B AI services, shipped projects, internships, or AI topics.";

let messageCounter = 0;
const nextId = () => {
  messageCounter += 1;
  return messageCounter;
};

export const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, role: 'assistant', content: GREETING },
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);

  const messagesRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const container = messagesRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, isSending, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    inputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isSending) return;

    const history = messages
      .filter((m) => m.id !== 0)
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, { id: nextId(), role: 'user', content: text }]);
    setInput('');
    setIsSending(true);

    let reply = '';

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history }),
      });

      if (response.ok) {
        const data = (await response.json()) as { reply?: unknown };
        if (typeof data.reply === 'string' && data.reply.trim()) {
          reply = data.reply.trim();
        }
      }
    } catch {
      reply = '';
    }

    if (!reply) {
      reply = buildFallbackReply(text);
    }

    setMessages((prev) => [...prev, { id: nextId(), role: 'assistant', content: reply }]);
    setIsSending(false);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const showQuickPrompts = messages.length <= 1;

  return (
    <div className="ai-chat-root">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            key="vyraxon-ai-panel"
            id="vyraxon-ai-panel"
            role="dialog"
            aria-label="Vyraxon AI chat assistant"
            className="ai-chat-panel"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <header className="ai-chat-header">
              <div className="ai-chat-title-group">
                <span className="ai-chat-avatar">
                  <Bot size={18} />
                </span>
                <div>
                  <div className="ai-chat-title text-heading">Vyraxon AI</div>
                  <div className="ai-chat-subtitle text-body">Portfolio assistant &bull; instant replies</div>
                </div>
              </div>
              <button
                type="button"
                className="ai-chat-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close Vyraxon AI chat"
              >
                <X size={18} />
              </button>
            </header>

            <div className="ai-chat-messages" ref={messagesRef} aria-live="polite">
              {messages.map((message) => (
                <div key={message.id} className={`ai-chat-row ai-chat-row-${message.role}`}>
                  <div className={`ai-chat-bubble ai-chat-bubble-${message.role}`}>{message.content}</div>
                </div>
              ))}
              {isSending && (
                <div className="ai-chat-row ai-chat-row-assistant">
                  <div className="ai-chat-bubble ai-chat-bubble-assistant ai-chat-typing" aria-label="Vyraxon AI is typing">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              )}
            </div>

            {showQuickPrompts && (
              <div className="ai-chat-chips">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    className="ai-chat-chip"
                    onClick={() => void sendMessage(prompt)}
                    disabled={isSending}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <form className="ai-chat-form" onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                type="text"
                className="ai-chat-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about Vyraxon, projects, or AI..."
                aria-label="Message Vyraxon AI"
                autoComplete="off"
              />
              <button
                type="submit"
                className="ai-chat-send"
                disabled={!input.trim() || isSending}
                aria-label="Send message"
              >
                <Send size={17} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="ai-chat-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="vyraxon-ai-panel"
        aria-label={isOpen ? 'Close Vyraxon AI chat' : 'Open Vyraxon AI chat'}
      >
        <span className="ai-chat-toggle-icon">
          {isOpen ? <X size={17} /> : <Sparkles size={17} />}
        </span>
        <span>Vyraxon AI</span>
      </button>
    </div>
  );
};

export default AIChatbot;
