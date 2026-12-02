import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const CHATBOT_EMBED_URL =
  'https://doc-ai-shiv.vercel.app/embed/63e4b36c-848f-4cc3-92ce-cd6aecc7bc87';

/** Floating bottom-right toggle button and iframe container for the DocAI chatbot. */
export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) setHasOpened(true);
      return next;
    });
  };

  return (
    <div className="chatbot-widget-root">
      {hasOpened && (
        <div
          className={`chatbot-frame-wrap ${isOpen ? 'is-open' : 'is-closed'}`}
          aria-hidden={!isOpen}
        >
          <iframe
            src={CHATBOT_EMBED_URL}
            width="380"
            height="540"
            style={{ border: '1px solid #e7e5e4', borderRadius: '12px' }}
            className="chatbot-iframe"
            title="chatbot"
          />
        </div>
      )}

      <button
        type="button"
        onClick={handleToggle}
        aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
        aria-expanded={isOpen}
        className="chatbot-toggle-btn"
      >
        {isOpen ? (
          <X size={24} aria-hidden="true" />
        ) : (
          <MessageCircle size={24} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
