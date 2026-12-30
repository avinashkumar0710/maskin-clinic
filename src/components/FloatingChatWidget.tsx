import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { CLINIC_INFO } from '../data/siteData';

export const FloatingChatWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello. Welcome to M A Skin & Hair Superspeciality Clinic, Raipur. How can we assist you today?',
    },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const userMsg = message.trim();
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: userMsg },
      {
        sender: 'bot',
        text: `Thank you for your message. Our clinic desk will respond shortly, or you may call ${CLINIC_INFO.phoneDisplay}.`,
      },
    ]);
    setMessage('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-80 bg-white rounded-xl shadow-xl border border-stone-900/10 overflow-hidden">
          <div className="brand-gradient text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Clinic Concierge</p>
              <p className="text-[11px] text-white/80">M A Skin &amp; Hair, Raipur</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="p-1 hover:bg-white/10 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-3 h-56 overflow-y-auto space-y-2.5 bg-[#faf8f5]">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] rounded-lg px-3 py-2 text-xs leading-relaxed ${
                  m.sender === 'bot'
                    ? 'bg-white text-[#221b24] border border-purple-100 mr-auto'
                    : 'brand-gradient text-white ml-auto'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="p-2 border-t border-stone-900/8 flex items-center gap-2 bg-white">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a message"
              className="flex-1 text-xs px-3 py-2 rounded-lg bg-[#faf8f5] border border-stone-900/8 focus:outline-none focus:border-[#5e2348]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-8 h-8 rounded-lg bg-[#5e2348] text-white flex items-center justify-center hover:bg-[#471936] cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 stroke-[1.5]" />
            </button>
          </form>
        </div>
      )}

      <a
        href={CLINIC_INFO.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-12 h-12 rounded-xl bg-[#25d366] hover:bg-[#1ebe5a] text-white shadow-lg flex items-center justify-center transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375a9.923 9.923 0 0 0 4.75 1.219h.004c5.515 0 9.965-4.454 9.965-9.969C22 6.453 17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.453.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
        </svg>
      </a>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Open clinic chat"
        className="w-12 h-12 rounded-xl brand-gradient brand-gradient-hover text-white shadow-lg flex items-center justify-center transition-all cursor-pointer"
      >
        {open ? <X className="w-5 h-5 stroke-[1.5]" /> : <MessageSquare className="w-5 h-5 stroke-[1.5]" />}
      </button>
    </div>
  );
};
