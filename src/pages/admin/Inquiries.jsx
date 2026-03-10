import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';

const Inquiries = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);

  const loadMessages = async () => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/contact`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!res.ok) throw new Error('Failed to load messages');
      const data = await res.json();
      setMessages(data);
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    loadMessages();
  }, [user]);

  return (
    <div className="py-10 bg-background-light dark:bg-background-dark min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-black text-primary dark:text-white mb-6">Client Inquiries</h1>
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
          {messages.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No messages yet.</p>
          ) : (
            <ul className="divide-y divide-slate-200 dark:divide-slate-800 text-sm text-slate-700 dark:text-slate-200">
              {messages.map((m) => (
                <li key={m._id} className="py-3">
                  <p className="font-semibold">
                    {m.name} • {m.email}
                  </p>
                  <p className="text-xs text-slate-500">
                    {new Date(m.createdAt).toLocaleString()} • {m.status}
                  </p>
                  <p className="mt-1 whitespace-pre-line text-sm">{m.message}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Inquiries;

