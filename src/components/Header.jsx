import { Link } from 'react-router-dom';
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-primary/80 backdrop-blur-md px-6 md:px-20 py-3">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="size-10 bg-primary text-white flex items-center justify-center rounded-lg">
            <span className="material-symbols-outlined">architecture</span>
          </div>
          <div className="hidden sm:block">
            <h2 className="text-primary dark:text-slate-100 text-lg font-bold leading-tight">Buildora</h2>
            <p className="text-[10px] uppercase tracking-widest text-accent font-semibold">Build Smarter</p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          <Link to="/" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-accent transition-colors">Home</Link>
          <Link to="/about" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-accent transition-colors">About</Link>
          <Link to="/services" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-accent transition-colors">Services</Link>
          <Link to="/portfolio" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-accent transition-colors">Portfolio</Link>
          <Link to="/planner" className="flex items-center gap-1 text-sm font-bold text-accent">
            <span className="material-symbols-outlined text-[18px]">bolt</span>
            AI Planner
          </Link>
          <Link to="/contact" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-accent transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden sm:block text-sm font-bold text-slate-700 dark:text-slate-200">
                Hi, {user.displayName || "User"}
              </span>
              <button 
                onClick={handleLogout}
                className="text-xs font-bold text-slate-500 hover:text-red-500 transition-colors uppercase tracking-widest"
              >
                Log Out
              </button>
              <div className="size-9 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-primary dark:text-white font-bold border-2 border-accent/20">
                {user.displayName ? user.displayName.charAt(0).toUpperCase() : <span className="material-symbols-outlined text-sm">person</span>}
              </div>
            </div>
          ) : (
            <>
              <Link to="/login" className="text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">Log in</Link>
              <Link to="/signup" className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-primary/20">
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
