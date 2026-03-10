import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import sampleProjects from '../data/projects.json';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      // Check if it's a sample project
      const sample = sampleProjects.find(p => p._id === id);
      if (sample) {
        setProject({
          ...sample,
          description: "This is a masterpiece project planned with Buildora AI, focusing on sustainable architecture and modern aesthetics.",
          cost: 1500000,
          timeline: "12 Months"
        });
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/projects/${id}`
        );
        if (!res.ok) {
          throw new Error('Failed to load project');
        }
        const data = await res.json();
        setProject(data);
      } catch (error) {
        console.error(error);
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
        <p className="text-slate-500 dark:text-slate-400">Loading project...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
        <p className="text-slate-500 dark:text-slate-400">Project not found.</p>
      </div>
    );
  }

  return (
    <div className="py-16 bg-background-light dark:bg-background-dark min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-bold text-accent uppercase tracking-widest">Project</p>
          <h1 className="text-3xl md:text-4xl font-black text-primary dark:text-white">
            {project.title}
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            {project.location} • {project.category}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <div className="rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800">
            <img
              src={
                project.images?.[0]?.url ||
                'https://images.pexels.com/photos/534220/pexels-photo-534220.jpeg?auto=compress&cs=tinysrgb&w=1200'
              }
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Estimated Cost</p>
                <p className="text-lg font-bold text-primary dark:text-white">
                  {project.cost ? `$${project.cost.toLocaleString()}` : 'On request'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Timeline</p>
                <p className="text-lg font-bold text-primary dark:text-white">
                  {project.timeline || 'TBD'}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;

