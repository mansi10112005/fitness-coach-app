import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { clientNavItems } from '../../config/clientNav';
import { getMyConversationAsClient, sendMessageToCoach } from '../../services/clientService';
import { useAuth } from '../../context/AuthContext';

function ChatWithCoach() {
  const { user } = useAuth();
  const [coachName, setCoachName] = useState('');
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    loadConversation();
    const interval = setInterval(loadConversation, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  function loadConversation() {
    getMyConversationAsClient()
      .then((res) => {
        setCoachName(res.data.coachName);
        setMessages(res.data.messages);
      })
      .catch(() => setError('Failed to load conversation'));
  }

  async function handleSend(e) {
    e.preventDefault();
    if (!draft.trim()) return;
    const text = draft;
    setDraft('');
    try {
      await sendMessageToCoach(text);
      loadConversation();
    } catch {
      setDraft(text);
      setError('Failed to send message');
    }
  }

  return (
    <DashboardLayout navItems={clientNavItems}>
      <h1 className="text-3xl font-bold text-white mb-8">Messages</h1>

      {error && <p className="text-primary mb-4">{error}</p>}

      <div className="bg-surface/60 border border-white/10 rounded-2xl flex flex-col h-[600px]">
        {!coachName ? (
          <div className="flex-1 flex items-center justify-center text-text-muted text-sm">
            You don't have an assigned coach yet.
          </div>
        ) : (
          <>
            <div className="p-4 border-b border-white/10 text-white font-medium text-sm">
              Chat with {coachName}
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m) => {
                const isMe = m.sender_id === user.id;
                return (
                  <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                        isMe ? 'bg-gradient-to-r from-primary to-secondary text-white' : 'bg-white/10 text-white'
                      }`}
                    >
                      {m.message_text}
                    </div>
                  </div>
                );
              })}
              {messages.length === 0 && (
                <p className="text-text-muted text-sm text-center">No messages yet. Say hello to your coach!</p>
              )}
            </div>

            <form onSubmit={handleSend} className="p-4 border-t border-white/10 flex gap-2">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 p-3 rounded-lg bg-black/30 text-white border border-white/10 text-sm"
              />
              <button type="submit" className="px-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-white">
                <Send size={16} />
              </button>
            </form>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}

export default ChatWithCoach;