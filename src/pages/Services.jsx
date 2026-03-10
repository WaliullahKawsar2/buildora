import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <div className="py-24 bg-background-light dark:bg-background-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-black text-primary dark:text-white mb-6">Our Services</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            From smart homes to cutting-edge commercial spaces, our AI-optimized construction solutions ensure unparallelled precision and quality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group p-8 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-accent transition-all hover:shadow-xl">
            <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
              <span className="material-symbols-outlined">home</span>
            </div>
            <h4 className="text-xl font-bold mb-3 text-primary dark:text-white">Residential Construction</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
              Custom smart homes designed with AI precision for maximum energy efficiency, functionality, and living comfort.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center text-sm text-slate-500"><span className="material-symbols-outlined text-green-500 text-sm mr-2">check</span> Smart integration</li>
              <li className="flex items-center text-sm text-slate-500"><span className="material-symbols-outlined text-green-500 text-sm mr-2">check</span> Eco-friendly builds</li>
              <li className="flex items-center text-sm text-slate-500"><span className="material-symbols-outlined text-green-500 text-sm mr-2">check</span> Turnkey solutions</li>
            </ul>
            <Link to="/contact" className="text-accent font-bold hover:underline text-sm flex items-center gap-1">
              Discuss Project <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="group p-8 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-accent transition-all hover:shadow-xl">
            <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
              <span className="material-symbols-outlined">business</span>
            </div>
            <h4 className="text-xl font-bold mb-3 text-primary dark:text-white">Commercial Spaces</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
              Scalable office spaces and retail hubs optimized for modern business performance and employee well-being.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center text-sm text-slate-500"><span className="material-symbols-outlined text-green-500 text-sm mr-2">check</span> High-rises & complexes</li>
              <li className="flex items-center text-sm text-slate-500"><span className="material-symbols-outlined text-green-500 text-sm mr-2">check</span> Space optimization</li>
              <li className="flex items-center text-sm text-slate-500"><span className="material-symbols-outlined text-green-500 text-sm mr-2">check</span> Rapid deployment</li>
            </ul>
            <Link to="/contact" className="text-accent font-bold hover:underline text-sm flex items-center gap-1">
              Discuss Project <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="group p-8 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-accent transition-all hover:shadow-xl">
            <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
              <span className="material-symbols-outlined">construction</span>
            </div>
            <h4 className="text-xl font-bold mb-3 text-primary dark:text-white">Renovation & Remodel</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
              Transforming existing structures with high-tech materials and modern aesthetics while preserving structural integrity.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center text-sm text-slate-500"><span className="material-symbols-outlined text-green-500 text-sm mr-2">check</span> Complete overhauls</li>
              <li className="flex items-center text-sm text-slate-500"><span className="material-symbols-outlined text-green-500 text-sm mr-2">check</span> Modernization</li>
              <li className="flex items-center text-sm text-slate-500"><span className="material-symbols-outlined text-green-500 text-sm mr-2">check</span> Structural upgrades</li>
            </ul>
            <Link to="/contact" className="text-accent font-bold hover:underline text-sm flex items-center gap-1">
              Discuss Project <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="group p-8 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-accent transition-all hover:shadow-xl">
            <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
              <span className="material-symbols-outlined">draw</span>
            </div>
            <h4 className="text-xl font-bold mb-3 text-primary dark:text-white">Architecture & Design</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
              AI-generated schematic designs that push the boundaries of modern architecture, validated by expert engineers.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center text-sm text-slate-500"><span className="material-symbols-outlined text-green-500 text-sm mr-2">check</span> 3D Modeling</li>
              <li className="flex items-center text-sm text-slate-500"><span className="material-symbols-outlined text-green-500 text-sm mr-2">check</span> AI Blueprints</li>
              <li className="flex items-center text-sm text-slate-500"><span className="material-symbols-outlined text-green-500 text-sm mr-2">check</span> Permit drawings</li>
            </ul>
            <Link to="/contact" className="text-accent font-bold hover:underline text-sm flex items-center gap-1">
              Discuss Project <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Services;
