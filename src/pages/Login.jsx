import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await login(email, password);
      toast.success("Welcome back!");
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
      toast.success("Logged in with Google");
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white px-4">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Secure Client Portal
          </div>
          <h1 className="text-4xl md:text-5xl font-black leading-tight">
            Log in to{" "}
            <span className="bg-gradient-to-r from-accent to-amber-400 bg-clip-text text-transparent">
              Buildora
            </span>
          </h1>
          <p className="text-slate-300 max-w-xl">
            Access AI-powered construction planning, download detailed PDF reports, and manage your
            project inquiries in one secure dashboard.
          </p>
          <div className="grid grid-cols-2 gap-4 max-w-md">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-xs uppercase tracking-wide text-slate-400 mb-1">Access</p>
              <p className="text-sm font-semibold">Project PDFs & Cost Reports</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-xs uppercase tracking-wide text-slate-400 mb-1">Security</p>
              <p className="text-sm font-semibold">Firebase Auth with protected APIs</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="relative"
        >
          <div className="absolute -inset-0.5 bg-gradient-to-br from-accent/60 via-primary/40 to-sky-400/40 rounded-3xl blur-3xl opacity-40" />
          <div className="relative w-full max-w-md mx-auto p-8 rounded-3xl bg-slate-900/80 border border-white/10 shadow-2xl shadow-black/50 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-1">
                  Welcome back
                </p>
                <h2 className="text-2xl font-bold">Sign in to your account</h2>
              </div>
              <div className="size-11 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/40">
                <span className="material-symbols-outlined text-white">architecture</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-accent/70 focus:border-accent"
                  placeholder="you@company.com"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wide">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      toast.error("Password reset coming soon. Contact support for manual reset.")
                    }
                    className="text-xs text-accent hover:underline font-semibold"
                  >
                    Forgot password?
                  </button>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-accent/70 focus:border-accent"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-primary to-accent text-white font-semibold py-3.5 rounded-xl hover:from-slate-800 hover:to-accent transition-colors shadow-lg shadow-primary/40 flex items-center justify-center gap-2 text-sm disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-base">sync</span>
                    Signing you in...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-base">login</span>
                    Continue to dashboard
                  </>
                )}
              </button>
              <div className="relative py-3">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-3 bg-slate-900/80 text-slate-400">
                    or continue with
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleGoogle}
                disabled={isSubmitting}
                className="w-full border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <img
                  src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                  alt="Google"
                  className="w-4 h-4"
                />
                Continue with Google
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-white/5 text-center">
              <p className="text-xs text-slate-400">
                Don&apos;t have an account?{" "}
                <Link
                  to="/signup"
                  className="text-accent hover:underline font-semibold"
                >
                  Create a free account
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
