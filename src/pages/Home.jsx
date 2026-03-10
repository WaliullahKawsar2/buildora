import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Bolt, Building, Construction, LayoutPanelTop, FileCheck2, ArrowUpRight } from 'lucide-react';

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_45%_at_50%_50%,rgba(249,115,22,0.05)_0%,rgba(255,255,255,0)_100%)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 text-center lg:text-left"
            >
              <span className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-sm font-semibold leading-6 text-accent ring-1 ring-inset ring-accent/20 mb-6">
                Next-Gen AI Technology
              </span>
              <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-primary dark:text-white leading-[1.1]">
                Build Smarter with <span className="text-accent">AI Planning</span>
              </h1>
              <p className="mt-6 text-lg lg:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0">
                Revolutionize your construction workflow with precision AI tools that optimize timelines, budgets, and resource allocation in real-time.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/planner" className="bg-primary text-white px-8 py-4 rounded-xl text-lg font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
                  Try AI Planner
                  <Bolt className="w-5 h-5" />
                </Link>
                <Link to="/portfolio" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-xl text-lg font-bold hover:bg-slate-50 transition-colors shadow-sm text-center">
                  View Projects
                </Link>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-16 lg:mt-0 lg:col-span-6 relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50 dark:border-slate-800/50 backdrop-blur-sm">
                <img alt="Construction Visualization" className="w-full h-auto object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLftBQmfPgxsRRVEXY9KLS2MH8GKD1z6gdscPIfRAaTzVhZmI1r-DehUZbMXqf7SKEK6uPfqSkVMpkRYOMBQ_NEh_vSf0ntpxrFgWTFo3eCYJQDCQUdhFZrOkGrh30PRXjGSLJViusVsGSZk2FLpY3V0aE980kcVq9pdkVI2hpis_rPkLpOImOFcd3wPy9Iu1IVWxsVk-eZUtVv2s2CC7tx6-dIVXWAYwmrXZ6U6RHvPF2c0_8LU7pvvBBvcD5DC0romsfzJt5Ev0" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-4 rounded-xl border border-white/20 flex items-center gap-4">
                  <div className="bg-accent p-2 rounded-lg text-white">
                    <span className="material-symbols-outlined">analytics</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-accent uppercase">Efficiency Boost</div>
                    <div className="text-sm font-semibold text-primary dark:text-white">Project timeline reduced by 34%</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-white mb-1">500+</div>
              <div className="text-slate-400 text-sm font-medium uppercase tracking-widest">Projects Managed</div>
            </div>
            <div>
              <div className="text-4xl font-black text-accent mb-1">$2.4B</div>
              <div className="text-slate-400 text-sm font-medium uppercase tracking-widest">Budget Optimized</div>
            </div>
            <div>
              <div className="text-4xl font-black text-white mb-1">98%</div>
              <div className="text-slate-400 text-sm font-medium uppercase tracking-widest">On-Time Completion</div>
            </div>
            <div>
              <div className="text-4xl font-black text-white mb-1">24/7</div>
              <div className="text-slate-400 text-sm font-medium uppercase tracking-widest">AI Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">What we offer</h2>
          <h3 className="text-4xl font-black text-primary dark:text-white">Comprehensive Building Solutions</h3>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group p-8 rounded-2xl bg-background-light dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-accent transition-all hover:shadow-xl">
            <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
              <span className="material-symbols-outlined">home</span>
            </div>
            <h4 className="text-xl font-bold mb-3 text-primary dark:text-white">Residential</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              Custom smart homes designed with AI precision for maximum energy efficiency and comfort.
            </p>
          </div>
          <div className="group p-8 rounded-2xl bg-background-light dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-accent transition-all hover:shadow-xl">
            <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
              <span className="material-symbols-outlined">business</span>
            </div>
            <h4 className="text-xl font-bold mb-3 text-primary dark:text-white">Commercial</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              Scalable office spaces and retail hubs optimized for modern business performance.
            </p>
          </div>
          <div className="group p-8 rounded-2xl bg-background-light dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-accent transition-all hover:shadow-xl">
            <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
              <span className="material-symbols-outlined">construction</span>
            </div>
            <h4 className="text-xl font-bold mb-3 text-primary dark:text-white">Renovation</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              Transforming existing structures with high-tech materials and modern aesthetics.
            </p>
          </div>
          <div className="group p-8 rounded-2xl bg-background-light dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-accent transition-all hover:shadow-xl">
            <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
              <span className="material-symbols-outlined">draw</span>
            </div>
            <h4 className="text-xl font-bold mb-3 text-primary dark:text-white">Architecture</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              AI-generated schematic designs that push the boundaries of modern architecture.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-background-light dark:bg-background-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h3 className="text-4xl font-black text-primary dark:text-white">Featured Projects</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">Selected work powered by our AI planning engine.</p>
            </div>
            <Link to="/portfolio" className="text-accent font-bold flex items-center gap-1 hover:underline">
              Explore all <span className="material-symbols-outlined">trending_flat</span>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-4">
                <img alt="Urban Office Tower" className="w-full aspect-[4/3] object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMLU0D2RbERj2-9dftjWUwcpIVgMQjE7HxA9F6dQ-nM_Q_NwPCYQPW09WHDcwW62Y7DC4xFv0746iQheDbmgKLwQKCilU8C_Xv3jgqVkpRc5cQ9-IoNF1GJgwBeT8vETSXIvmgCvyGpbdZ9uxKuPiT8QXHtq_WWZ5ij0hdN9tW3gQZIfIXwVOztbgYczrThHwyP9FI3G-gKjg-qJ2_TQyIGtf3z7jty7iwZ4mdCrM6uo3oa6soqMY7HSN8CR3qw_j-ZbRHGSHSGNk" />
                <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur px-3 py-1 text-xs text-white rounded-full font-bold">Commercial</div>
              </div>
              <h5 className="text-xl font-bold text-primary dark:text-white group-hover:text-accent transition-colors">Skyline Hub</h5>
              <p className="text-slate-500 text-sm">Downtown Metropolis, NY</p>
            </div>
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-4">
                <img alt="Modern Villa" className="w-full aspect-[4/3] object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFZtwo7p--Vmwjmp4eoTCbv4MWoYV_g18L8ausNV-wDfgC8GJDTU-IeEzFIxqvMmStSfUhF56IbV5jf_HhcdSXToFfF5D5YwX5z6xbCvK6L8SEwYDMGiqcWYImaCRj31mCNnGNzXXrK7OKtv7-PHsPWqhxlX6Stswf_DE0nQlnVQqeO66d3XKkDjdUKVTaQHE5sTCkHcjFGhpthlNzNqw7MicVaTr5VhqTIQ3Pqtm0I5y2hFyb7m7a5TfHyXB9BDIKuZby80wVxvE" />
                <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur px-3 py-1 text-xs text-white rounded-full font-bold">Residential</div>
              </div>
              <h5 className="text-xl font-bold text-primary dark:text-white group-hover:text-accent transition-colors">The Cliffside Villa</h5>
              <p className="text-slate-500 text-sm">Malibu Coast, CA</p>
            </div>
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-4">
                <img alt="Public Space" className="w-full aspect-[4/3] object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-11QJkz2X8_5hZlHXYVU2Wv5p7WzZ64v9dg03wqD8jalq-aKAY5UY8UZaw1z_Y6qwObCEbjM1MQAh_PiKRkdHAiOGzkcOpIuAo10cC_Ex9JHUXCkjvPps6Fk9jvIAg0y7nsil0Pd_nc91g6faZsGleKhxut_2YQsSE7lR9y2hBmkXz_cD7B22UFm1uHVjN7xwonbZiZF9VCT71EmeOQcpBWHtil0ftBt3fe6qZCZw4NCV9NbAT1UE5VJb1yjc45GANBgv4IQogb4" />
                <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur px-3 py-1 text-xs text-white rounded-full font-bold">Public</div>
              </div>
              <h5 className="text-xl font-bold text-primary dark:text-white group-hover:text-accent transition-colors">Eco-Cultural Pavilion</h5>
              <p className="text-slate-500 text-sm">Austin, TX</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white dark:bg-background-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:gap-16">
            <div className="lg:w-1/3 mb-12 lg:mb-0">
              <h3 className="text-4xl font-black text-primary dark:text-white mb-6 leading-tight">Trusted by Industry Leaders</h3>
              <p className="text-slate-600 dark:text-slate-400">See how Buildora is changing the game for developers across the globe.</p>
              <div className="mt-8 flex gap-2">
                <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
            <div className="lg:w-2/3">
              <div className="bg-background-light dark:bg-slate-800/40 p-10 rounded-3xl border border-slate-200 dark:border-slate-700 relative">
                <span className="material-symbols-outlined text-accent text-6xl absolute -top-4 left-6 opacity-20">format_quote</span>
                <p className="text-xl italic text-slate-700 dark:text-slate-300 leading-relaxed relative z-10">
                  "Buildora's AI Planner allowed us to identify material shortages three months before they occurred, saving us nearly $500k in potential delays. It's not just a tool; it's a strategic partner."
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-300">
                    <img alt="CEO Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXIuA-Y_3m8w-eR34nPBbiStLS4-Efx3m2QZ5HhCfQvA_scXaNduCilBeM_zjnWERU3HBuDl0tLEg5FVGDcgfUJLFb0c8FrI4xnlkGnr65O2MY7PJ9zwBNkouLs05hGHKjCY6awOcujphwMCJ22tPl5DLhmIzcMBDWqUeLEvGFHYO24QM7H4eWqpbGMnhxbufUQsuz0sqBFxLzDfpo8ny7CLqgeXg6UxHm7ZhBOicMHehTAmNxWhedoEyfP4QZsyelcq_lzbyVq-U" />
                  </div>
                  <div>
                    <div className="font-bold text-primary dark:text-white text-lg">Marcus Sterling</div>
                    <div className="text-sm text-slate-500 uppercase tracking-wide">CEO, Sterling Heights Dev</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-primary rounded-3xl overflow-hidden px-8 py-16 lg:px-16 lg:py-24 text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full"></div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h3 className="text-4xl lg:text-5xl font-black text-white mb-6">Ready to Build Your Future?</h3>
              <p className="text-slate-400 text-lg mb-10">Join 1,000+ contractors and developers who have optimized their operations with Buildora.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/planner" className="bg-accent text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-accent/90 transition-all shadow-xl shadow-accent/20">
                  Start Planning Now
                </Link>
                <Link to="/contact" className="bg-white/10 text-white backdrop-blur-md px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/20 transition-all border border-white/20">
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
