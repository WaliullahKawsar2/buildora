import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    projects: 0,
    blogPosts: 0,
    plannerRequests: 0,
    contactMessages: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;
      try {
        const token = await user.getIdToken();
        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [projectsRes, blogRes, plannerRes, contactRes] = await Promise.all([
          fetch(
            `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/projects`,
            { headers }
          ),
          fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/blog`, {
            headers,
          }),
          fetch(
            `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/planner/requests`,
            { headers }
          ),
          fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/contact`, {
            headers,
          }),
        ]);

        if (!projectsRes.ok || !blogRes.ok || !plannerRes.ok || !contactRes.ok) {
          throw new Error('Failed to load admin stats');
        }

        const [projects, blogPosts, plannerRequests, contactMessages] = await Promise.all([
          projectsRes.json(),
          blogRes.json(),
          plannerRes.json(),
          contactRes.json(),
        ]);

        setStats({
          projects: projects.length,
          blogPosts: blogPosts.length,
          plannerRequests: plannerRequests.length,
          contactMessages: contactMessages.length,
        });
      } catch (error) {
        console.error(error);
        toast.error(error.message);
      }
    };

    fetchStats();
  }, [user]);

  return (
    <div className="py-10 bg-background-light dark:bg-background-dark min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold text-accent uppercase tracking-widest">Admin</p>
          <h1 className="text-3xl md:text-4xl font-black text-primary dark:text-white">
            Buildora Control Panel
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            High-level overview of projects, content, and incoming inquiries.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-10">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wide">
              Projects
            </p>
            <p className="text-2xl font-black text-primary dark:text-white">{stats.projects}</p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wide">
              Blog posts
            </p>
            <p className="text-2xl font-black text-primary dark:text-white">{stats.blogPosts}</p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wide">
              Planner requests
            </p>
            <p className="text-2xl font-black text-primary dark:text-white">
              {stats.plannerRequests}
            </p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wide">
              Contact messages
            </p>
            <p className="text-2xl font-black text-primary dark:text-white">
              {stats.contactMessages}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

