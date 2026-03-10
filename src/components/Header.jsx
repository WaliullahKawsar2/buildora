import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'AI Planner', path: '/planner', icon: 'bolt', special: true },
    { name: 'Contact', path: '/contact' },
  ];

  const activeStyles = ({ isActive }) => 
    `text-sm font-bold transition-all flex items-center gap-1 ${
      isActive 
      ? 'text-accent border-b-2 border-accent pb-1' 
      : 'text-slate-600 dark:text-slate-400 hover:text-accent'
    }`;

  const mobileActiveStyles = ({ isActive }) => 
    `text-lg font-black transition-all flex items-center gap-3 w-full p-4 rounded-2xl ${
      isActive 
      ? 'bg-accent text-white shadow-lg shadow-accent/20' 
      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-primary/95 backdrop-blur-md px-4 sm:px-6 lg:px-20 py-4">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="size-10 bg-primary text-white flex items-center justify-center rounded-lg shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined">architecture</span>
          </div>
          <div className="hidden sm:block">
            <h2 className="text-primary dark:text-slate-100 text-lg font-black leading-tight">Buildora</h2>
            <p className="text-[10px] uppercase tracking-widest text-accent font-black">Build Smarter</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={activeStyles}>
              {link.icon && <span className="material-symbols-outlined text-[18px]">{link.icon}</span>}
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">Project Owner</span>
                <span className="text-sm font-black text-slate-700 dark:text-slate-200">
                  {user.displayName || "User"}
                </span>
              </div>
              <button 
                onClick={handleLogout}
                className="hidden sm:block size-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-red-500 hover:bg-red-50 transition-all border border-slate-200 dark:border-slate-700"
                title="Log Out"
              >
                <span className="material-symbols-outlined text-lg">logout</span>
              </button>
              <div className="size-10 rounded-xl bg-primary dark:bg-slate-800 flex items-center justify-center text-white font-black border-2 border-accent/20 overflow-hidden shadow-inner">
                 {user.photoURL ? <img src={user.photoURL} alt="Avatar" className="size-full object-cover" /> : user.displayName?.charAt(0).toUpperCase() || <span className="material-symbols-outlined">person</span>}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link 
                to="/login" 
                state={{ from: location }}
                className="hidden sm:block text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-primary transition-colors"
              >
                Log in
              </Link>
              <Link to="/signup" className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-xl shadow-primary/20">
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden size-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-primary dark:text-white border border-slate-200 dark:border-slate-700"
          >
            <span className="material-symbols-outlined">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-4 overflow-hidden"
          >
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
              {navLinks.map((link) => (
                <NavLink 
                  key={link.path} 
                  to={link.path} 
                  onClick={() => setIsMenuOpen(false)}
                  className={mobileActiveStyles}
                >
                  <span className="material-symbols-outlined">{link.icon || 'arrow_forward_ios'}</span>
                  {link.name}
                </NavLink>
              ))}
              {user && (
                 <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full p-4 rounded-2xl text-red-500 font-bold hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  <span className="material-symbols-outlined">logout</span>
                  Sign Out
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
