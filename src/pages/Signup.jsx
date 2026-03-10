import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";
import { Building, Bolt, CheckCircle2, ShieldCheck, Globe2 } from "lucide-react";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters.");
    }
    setIsSubmitting(true);
    try {
      await signup(email, password, name);
      toast.success("Welcome to Buildora!");
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setIsSubmitting(true);
    try {
      await loginWithGoogle();
      toast.success("Signed up with Google");
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col lg:flex-row">
        
        {/* Left Side: Informative Panel */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:w-1/2 bg-primary dark:bg-slate-950 p-10 lg:p-16 text-white flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none"></div>
          
          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-3 mb-12 group w-fit">
              <div className="size-10 bg-accent text-white flex items-center justify-center rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                <Building className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tight">Buildora</span>
            </Link>

            <h2 className="text-4xl lg:text-5xl font-black mb-6 leading-[1.1]">
              The Future of <span className="text-accent text-gradient">Construction</span> is Here.
            </h2>
            <p className="text-slate-400 text-lg mb-10 max-w-md">
              Join thousands of builders using AI to eliminate delays, optimize budgets, and plan with absolute precision.
            </p>

            <div className="space-y-6">
              {[
                { icon: <Bolt className="w-5 h-5" />, title: "AI-Powered Planning", desc: "Generate full project reports in seconds." },
                { icon: <ShieldCheck className="w-5 h-5" />, title: "Risk Mitigation", desc: "Predict material shortages and delays ahead of time." },
                { icon: <Globe2 className="w-5 h-5" />, title: "Global Standards", desc: "Built for residential and commercial excellence." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className="flex items-start gap-4"
                >
                  <div className="size-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0 border border-white/10">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-16 p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="size-8 rounded-full border-2 border-primary bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Join 500+ Professionals</p>
                <div className="flex items-center gap-1 text-accent">
                  {[1, 2, 3, 4, 5].map(s => <span key={s} className="material-symbols-outlined text-xs">star</span>)}
                  <span className="text-xs font-bold text-white ml-1">4.9/5 Rating</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Signup Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center"
        >
          <div className="max-w-md w-full mx-auto">
            <div className="mb-10 lg:hidden text-center">
              <Link to="/" className="inline-flex items-center gap-3 mb-6">
                <div className="size-10 bg-primary text-white flex items-center justify-center rounded-xl">
                  <Building className="w-6 h-6" />
                </div>
                <span className="text-2xl font-black tracking-tight text-primary dark:text-white">Buildora</span>
              </Link>
            </div>
            
            <h1 className="text-3xl font-black text-primary dark:text-white mb-2">Create Account</h1>
            <p className="text-slate-500 dark:text-slate-400 mb-8 font-medium">Get started for free today.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all" 
                  placeholder="Enter your name" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all" 
                  placeholder="name@company.com" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 flex justify-between">
                  Password
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Min 6 chars</span>
                </label>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all" 
                  placeholder="••••••••" 
                />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-primary text-white font-bold py-4 rounded-2xl hover:bg-slate-800 dark:bg-accent dark:hover:bg-orange-600 transition-all shadow-xl shadow-primary/20 dark:shadow-accent/20 flex items-center justify-center gap-2 mt-4"
              >
                {isSubmitting ? (
                  <span className="material-symbols-outlined animate-spin">sync</span>
                ) : (
                  <>Create My Account <Bolt className="w-5 h-5" /></>
                )}
              </button>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-100 dark:border-slate-800" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-3 bg-white dark:bg-slate-900 text-slate-400 font-bold uppercase tracking-widest">or</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGoogle}
                disabled={isSubmitting}
                className="w-full border-2 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-3"
              >
                <img
                  src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                  alt="Google"
                  className="w-5 h-5"
                />
                Continue with Google
              </button>
            </form>

            <p className="mt-10 text-center text-slate-500 dark:text-slate-400 text-sm">
              Already have an account? <Link to="/login" className="text-primary hover:underline font-black dark:text-accent">Sign in here</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;
