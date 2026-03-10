import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/projects`
        );
        if (!res.ok) {
          throw new Error('Failed to load projects');
        }
        const data = await res.json();
        setProjects(data);
      } catch (error) {
        console.error(error);
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filters = ['All', 'Commercial', 'Residential', 'Public', 'Education'];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter(
          (p) => p.category && p.category.toLowerCase() === activeFilter.toLowerCase()
        );

  return (
    <div className="py-24 bg-background-light dark:bg-background-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-black text-primary dark:text-white">Our Masterpieces</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
            Explore our curated selection of AI-planned and meticulously built structures that redefine modern architecture.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeFilter === filter
                  ? 'bg-primary text-white dark:bg-white dark:text-primary'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-accent hover:text-accent'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <p className="text-slate-500 dark:text-slate-400">Loading projects...</p>
        ) : filteredProjects.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400">No projects available yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Link
                key={project._id}
                to={`/portfolio/${project._id}`}
                className="group cursor-pointer block"
              >
              <div className="relative overflow-hidden rounded-2xl mb-4 bg-slate-200 dark:bg-slate-800">
                <img 
                  alt={project.title}
                  className="w-full aspect-[4/3] object-cover group-hover:scale-110 transition-transform duration-500" 
                  src={project.images?.[0]?.url || "https://images.pexels.com/photos/534220/pexels-photo-534220.jpeg?auto=compress&cs=tinysrgb&w=1200"}
                />
                <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur px-3 py-1 text-xs text-white rounded-full font-bold">
                  {project.category}
                </div>
              </div>
              <h5 className="text-xl font-bold text-primary dark:text-white group-hover:text-accent transition-colors">{project.title}</h5>
              <p className="text-slate-500 text-sm">{project.location}</p>
              </Link>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Portfolio;
