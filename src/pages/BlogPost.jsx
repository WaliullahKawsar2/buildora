import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const BlogPost = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/blog/${id}`
        );
        if (!res.ok) {
          throw new Error('Failed to load blog post');
        }
        const data = await res.json();
        setPost(data);
      } catch (error) {
        console.error(error);
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
        <p className="text-slate-500 dark:text-slate-400">Loading post...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
        <p className="text-slate-500 dark:text-slate-400">Post not found.</p>
      </div>
    );
  }

  return (
    <div className="py-16 bg-background-light dark:bg-background-dark min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold text-accent uppercase tracking-widest mb-2">
          {new Date(post.createdAt).toLocaleDateString()} • {post.author || 'Buildora Team'}
        </p>
        <h1 className="text-3xl md:text-4xl font-black text-primary dark:text-white mb-4">
          {post.title}
        </h1>
        <div className="prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-200">
          <p style={{ whiteSpace: 'pre-line' }}>{post.content}</p>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;

