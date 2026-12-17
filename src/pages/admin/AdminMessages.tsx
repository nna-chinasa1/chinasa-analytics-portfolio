import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import { AdminShell } from './AdminShell';
import { MailOpen, Trash2, Loader2 } from 'lucide-react';
import { formatDate } from '@/lib/helpers';
import type { ContactMessage } from '@/lib/types';

export default function AdminMessages() {
  const { isAdmin, loading } = useAuth();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!isAdmin) return;
    setBusy(true);
    supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setMessages((data as ContactMessage[]) ?? []);
        setBusy(false);
        setLoaded(true);
      });
  }, [isAdmin]);

  async function markRead(msg: ContactMessage) {
    await supabase.from('contact_messages').update({ read: !msg.read }).eq('id', msg.id);
    setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, read: !msg.read } : m)));
  }

  async function remove(msg: ContactMessage) {
    if (!window.confirm('Delete this message permanently?')) return;
    await supabase.from('contact_messages').delete().eq('id', msg.id);
    setMessages((prev) => prev.filter((m) => m.id !== msg.id));
  }

  return (
    <AdminShell>
      <h2 className="font-serif text-xl font-bold text-brand-chocolate">Contact Messages</h2>
      <p className="mt-1 text-sm text-brand-rich/80">Messages submitted through the public contact form.</p>

      {busy && !loaded ? (
        <p className="mt-8 flex items-center gap-2 text-brand-rich"><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Loading messages…</p>
      ) : messages.length === 0 ? (
        <div className="card mt-6 p-8 text-center text-sm text-brand-rich/80">
          No messages yet. Form submissions will appear here.
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {messages.map((msg) => (
            <li key={msg.id} className={`card p-5 ${msg.read ? 'opacity-70' : 'border-brand-goldmetal/50'}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium text-brand-chocolate">
                    {msg.subject || '(No subject)'}
                    {!msg.read && <span className="ml-2 rounded-full bg-brand-gold px-2 py-0.5 text-[10px] font-bold uppercase text-brand-chocolate">New</span>}
                  </p>
                  <p className="text-xs text-brand-rich/80">
                    {msg.name} &lt;{msg.email}&gt; — {formatDate(msg.created_at.slice(0, 10))}
                  </p>
                </div>
                <div className="flex gap-1">
                  <a href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || 'Your message')}`} className="rounded-md p-2 text-brand-rich hover:bg-brand-cream" aria-label="Reply by email">
                    <MailOpen className="h-4 w-4" />
                  </a>
                  <button type="button" onClick={() => markRead(msg)} className="rounded-md px-2 py-2 text-xs font-medium text-brand-goldmetal hover:bg-brand-cream">
                    Mark {msg.read ? 'unread' : 'read'}
                  </button>
                  <button type="button" onClick={() => remove(msg)} className="rounded-md p-2 text-red-800 hover:bg-red-50" aria-label="Delete message">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-brand-rich">{msg.message}</p>
            </li>
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
