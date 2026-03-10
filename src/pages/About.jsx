import { Link } from 'react-router-dom';

const About = () => {
  const team = [
    {
      name: "Marcus Sterling",
      role: "CEO & Founder",
      bio: "20 years of experience in commercial real estate development and AI implementation.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXIuA-Y_3m8w-eR34nPBbiStLS4-Efx3m2QZ5HhCfQvA_scXaNduCilBeM_zjnWERU3HBuDl0tLEg5FVGDcgfUJLFb0c8FrI4xnlkGnr65O2MY7PJ9zwBNkouLs05hGHKjCY6awOcujphwMCJ22tPl5DLhmIzcMBDWqUeLEvGFHYO24QM7H4eWqpbGMnhxbufUQsuz0sqBFxLzDfpo8ny7CLqgeXg6UxHm7ZhBOicMHehTAmNxWhedoEyfP4QZsyelcq_lzbyVq-U"
    },
    {
      name: "Dr. Elena Rostova",
      role: "Chief AI Architect",
      bio: "Ph.D. in Computer Science with a focus on predictive modeling and resource optimization.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMLU0D2RbERj2-9dftjWUwcpIVgMQjE7HxA9F6dQ-nM_Q_NwPCYQPW09WHDcwW62Y7DC4xFv0746iQheDbmgKLwQKCilU8C_Xv3jgqVkpRc5cQ9-IoNF1GJgwBeT8vETSXIvmgCvyGpbdZ9uxKuPiT8QXHtq_WWZ5ij0hdN9tW3gQZIfIXwVOztbgYczrThHwyP9FI3G-gKjg-qJ2_TQyIGtf3z7jty7iwZ4mdCrM6uo3oa6soqMY7HSN8CR3qw_j-ZbRHGSHSGNk" // Reusing placeholder
    },
    {
      name: "David Chen",
      role: "Head of Construction",
      bio: "Former lead engineer for top-tier international infrastructure projects.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFZtwo7p--Vmwjmp4eoTCbv4MWoYV_g18L8ausNV-wDfgC8GJDTU-IeEzFIxqvMmStSfUhF56IbV5jf_HhcdSXToFfF5D5YwX5z6xbCvK6L8SEwYDMGiqcWYImaCRj31mCNnGNzXXrK7OKtv7-PHsPWqhxlX6Stswf_DE0nQlnVQqeO66d3XKkDjdUKVTaQHE5sTCkHcjFGhpthlNzNqw7MicVaTr5VhqTIQ3Pqtm0I5y2hFyb7m7a5TfHyXB9BDIKuZby80wVxvE" // Reusing placeholder
    }
  ];

  return (
    <div className="py-24 bg-white dark:bg-background-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Story Section */}
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-black text-primary dark:text-white mb-6">Our Story</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
            Buildora was founded in 2024 with a singular mission: to eliminate the inefficiencies, delays, and budget overruns that have plagued the construction industry for decades.
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            By combining deep construction expertise with cutting-edge artificial intelligence, we built a proactive planning platform. Today, Buildora helps developers and architects build smarter, plan better, and deliver exceptional results.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="bg-background-light dark:bg-slate-800/40 p-10 rounded-3xl border border-slate-200 dark:border-slate-700">
            <div className="w-14 h-14 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-3xl">public</span>
            </div>
            <h3 className="text-2xl font-bold text-primary dark:text-white mb-4">Our Vision</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              To become the global standard operating system for construction, where every project is delivered on time, under budget, and built sustainably with zero waste.
            </p>
          </div>
          
          <div className="bg-background-light dark:bg-slate-800/40 p-10 rounded-3xl border border-slate-200 dark:border-slate-700">
            <div className="w-14 h-14 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-3xl">lightbulb</span>
            </div>
            <h3 className="text-2xl font-bold text-primary dark:text-white mb-4">Our Mission</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              To empower builders with predictive AI tools that simplify complex planning processes, optimize material sourcing, and provide actionable insights in real-time.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-primary dark:text-white mb-4">Meet the Innovators</h2>
          <p className="text-slate-600 dark:text-slate-400">The minds bridging the gap between traditional construction and AI.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm group hover:shadow-xl transition-shadow">
              <div className="h-64 overflow-hidden bg-slate-200 dark:bg-slate-800">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 text-center">
                <h4 className="text-xl font-bold text-primary dark:text-white mb-1">{member.name}</h4>
                <p className="text-accent text-sm font-bold uppercase tracking-widest mb-4">{member.role}</p>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default About;
