import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center justify-center bg-primary rounded-lg p-1 text-white">
              <span className="material-symbols-outlined">architecture</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-primary dark:text-slate-100">Buildora</span>
          </div>
          <p className="text-slate-500 text-sm mb-6 max-w-xs leading-relaxed">
            The world's leading AI construction management platform for modern developers and architects.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-accent transition-colors">
              <span className="material-symbols-outlined text-lg">public</span>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-accent transition-colors">
              <span className="material-symbols-outlined text-lg">share</span>
            </a>
          </div>
        </div>
        
        <div>
          <h6 className="font-bold text-primary dark:text-white mb-6">Platform</h6>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link to="/planner" className="hover:text-accent">AI Planner</Link></li>
            <li><Link to="/calculator" className="hover:text-accent">Budget Tool</Link></li>
            <li><Link to="/portfolio" className="hover:text-accent">Projects</Link></li>
            <li><Link to="/services" className="hover:text-accent">Services</Link></li>
          </ul>
        </div>
        <div>
          <h6 className="font-bold text-primary dark:text-white mb-6">Company</h6>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link to="/about" className="hover:text-accent">About Us</Link></li>
            <li><Link to="/careers" className="hover:text-accent">Careers</Link></li>
            <li><Link to="/blog" className="hover:text-accent">Blog</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h6 className="font-bold text-primary dark:text-white mb-6">Resources</h6>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link to="/documentation" className="hover:text-accent">Documentation</Link></li>
            <li><Link to="/support" className="hover:text-accent">Support</Link></li>
            <li><Link to="/status" className="hover:text-accent">API Status</Link></li>
            <li><Link to="/privacy" className="hover:text-accent">Privacy</Link></li>
          </ul>
        </div>
        <div>
          <h6 className="font-bold text-primary dark:text-white mb-6">Contact</h6>
          <ul className="space-y-4 text-sm text-slate-500">
            <li>hello@buildora.com</li>
            <li>+1 (555) 000-0000</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-100 dark:border-slate-800 text-center text-sm text-slate-400">
        © 2024 Buildora Technologies Inc. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
