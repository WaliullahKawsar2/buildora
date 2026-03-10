import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/blog`
        );
        if (!res.ok) {
          throw new Error('Failed to load blog posts');
        }
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        console.error(error);
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="py-16 bg-background-light dark:bg-background-dark min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-bold text-accent uppercase tracking-widest">Insights</p>
          <h1 className="text-3xl md:text-4xl font-black text-primary dark:text-white">
            Buildora Blog
          </h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-2xl">
            Construction tips, budgeting advice, and material comparisons from our experts.
          </p>
        </div>

        {loading ? (
          <p className="text-slate-500 dark:text-slate-400">Loading posts...</p>
        ) : posts.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400">No posts published yet.</p>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <Link
                key={post._id}
                to={`/blog/${post._id}`}
                className="block rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 hover:border-accent/60 transition-colors"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                  {new Date(post.createdAt).toLocaleDateString()} • {post.author || 'Buildora Team'}
                </p>
                <h3 className="text-xl font-bold text-primary dark:text-white mb-2">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {post.content.slice(0, 160)}...
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;

