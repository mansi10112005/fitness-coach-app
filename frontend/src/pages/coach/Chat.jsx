import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { coachNavItems } from '../../config/coachNav';
import { getConversationsList, getConversation, sendMessage } from '../../services/messageService';
import { useAuth } from '../../context/AuthContext';

function Chat() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [activeClient, setActiveClient] = useState(null);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const scrollRef = useRef(null);

  // Load conversation list once, then poll every 5s for updates
  useEffect(() => {
    loadConversations();
    const interval = setInterval(loadConversations, 5000);
    return () => clearInterval(interval);
  }, []);

  // Load + poll the active conversation every 3s while it's open
  useEffect(() => {
    if (!activeClient) return;
    loadMessages(activeClient.client_id);
    const interval = setInterval(() => loadMessages(activeClient.client_id), 3000);
    return () => clearInterval(interval);
  }, [activeClient]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  function loadConversations() {
    getConversationsList().then((res) => setConversations(res.data)).catch(() => {});
  }

  function loadMessages(clientId) {
    getConversation(clientId).then((res) => setMessages(res.data)).catch(() => {});
  }

  async function handleSend(e) {
    e.preventDefault();
    if (!draft.trim() || !activeClient) return;
    const text = draft;
    setDraft('');
    try {
      await sendMessage(activeClient.client_id, text);
      loadMessages(activeClient.client_id);
    } catch {
      setDraft(text);
    }
  }

  return (
    <DashboardLayout navItems={coachNavItems}>
      <h1 className="text-3xl font-bold text-white mb-8">Messages</h1>

      <div className="grid md:grid-cols-3 gap-6 h-[600px]">
        <div className="bg-surface/60 border border-white/10 rounded-2xl overflow-y-auto">
          {conversations.map((c) => (
            <button
              key={c.client_id}
              onClick={() => setActiveClient(c)}
              className={`w-full text-left p-4 border-b border-white/5 transition-colors ${
                activeClient?.client_id === c.client_id ? 'bg-white/10' : 'hover:bg-white/5'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-white text-sm font-medium">{c.client_name}</span>
                {c.unread_count > 0 && (
                  <span className="bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {c.unread_count}
                  </span>
                )}
              </div>
              <p className="text-text-muted text-xs truncate">{c.last_message || 'No messages yet'}</p>
            </button>
          ))}
          {conversations.length === 0 && (
            <p className="text-text-muted text-sm text-center p-6">No clients assigned yet.</p>
          )}
        </div>

        <div className="md:col-span-2 bg-surface/60 border border-white/10 rounded-2xl flex flex-col">
          {!activeClient ? (
            <div className="flex-1 flex items-center justify-center text-text-muted text-sm">
              Select a client to start chatting
            </div>
          ) : (
            <>
              <div className="p-4 border-b border-white/10 text-white font-medium text-sm">
                {activeClient.client_name}
              </div>

              <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((m) => {
                  const isMe = m.sender_id === user.id;
                  return (
                    <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                          isMe
                            ? 'bg-gradient-to-r from-primary to-secondary text-white'
                            : 'bg-white/10 text-white'
                        }`}
                      >
                        {m.message_text}
                      </div>
                    </div>
                  );
                })}
                {messages.length === 0 && (
                  <p className="text-text-muted text-sm text-center">No messages yet. Say hello!</p>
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
      </div>
    </DashboardLayout>
  );
}

export default Chat;