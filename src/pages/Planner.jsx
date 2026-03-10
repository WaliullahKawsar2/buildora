import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Planner = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    landSize: 2500,
    location: '',
    structureType: 'Residential',
    floors: 2,
    bedrooms: 4,
    budget: 250000,
    materials: 'Premium'
  });
  const [selectedPreset, setSelectedPreset] = useState('custom');
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);
  const [estimate, setEstimate] = useState(null);

  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const steps = [
    { id: 1, name: 'Land Details' },
    { id: 2, name: 'Structure' },
    { id: 3, name: 'Configuration' },
    { id: 4, name: 'Materials' },
    { id: 5, name: 'AI Insights' }
  ];

  const presets = [
    {
      id: 'standard-home',
      label: 'Smart Family Home',
      description: '3–4 bedrooms, mid-range budget, suburban lot.',
      data: {
        landSize: 2200,
        structureType: 'Residential',
        floors: 2,
        bedrooms: 4,
        budget: 280000,
        materials: 'Premium'
      }
    },
    {
      id: 'compact-office',
      label: 'Compact Office',
      description: 'Open-plan office with flexible meeting zones.',
      data: {
        landSize: 1800,
        structureType: 'Commercial',
        floors: 3,
        bedrooms: 0,
        budget: 450000,
        materials: 'Standard'
      }
    },
    {
      id: 'luxury-villa',
      label: 'Luxury Villa',
      description: 'High-end finishes, large footprint, resort style.',
      data: {
        landSize: 3800,
        structureType: 'Residential',
        floors: 3,
        bedrooms: 6,
        budget: 950000,
        materials: 'Luxury'
      }
    }
  ];

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    
    // Simulate a complex "AI Processing" duration
    await new Promise(resolve => setTimeout(resolve, 3500));

    const totalArea = formData.landSize * 0.65; // Estimated built area
    const baseRate = formData.materials === 'Luxury' ? 2500 : formData.materials === 'Premium' ? 1800 : 1200;
    const estimatedTotal = totalArea * formData.floors * baseRate;

    const mockReport = {
      narrative: `Strategic analysis for your ${formData.landSize} sq ft property in ${formData.location || 'Alhera Nagar'}. We have optimized a ${formData.floors}-floor ${formData.structureType} structure using ${formData.materials} grade specifications. This plan balances structural integrity with aggressive cost-efficiency, specifically tailored for the local climate and soil density.`,
      estimatedCost: estimatedTotal,
      estimatedMonths: formData.floors * 4 + (formData.materials === 'Luxury' ? 3 : 1),
      efficiencyScore: 94,
      breakdown: [
        { label: 'Foundation & Structural', value: 35, icon: 'foundation' },
        { label: 'Exterior & Roofing', value: 20, icon: 'roofing' },
        { label: 'Mechanical & Electrical', value: 15, icon: 'bolt' },
        { label: 'Interior Finishes', value: 20, icon: 'format_paint' },
        { label: 'Landscape & Smart Tech', value: 10, icon: 'smart_toy' }
      ],
      recommendations: [
        "Optimize natural light by increasing window-to-wall ratio on the North facade.",
        "Implement thermal mass cooling techniques to reduce air conditioning costs by 30%.",
        "Consider high-tensile steel reinforcements for the multi-floor transition zones.",
        "Integrate IoT-based energy monitoring systems for long-term operational savings."
      ]
    };

    setEstimate(mockReport);
    setReportGenerated(true);
    setIsGenerating(false);
    toast.success('Project analysis complete!', {
      icon: '🚀',
      style: {
        borderRadius: '12px',
        background: '#1e293b',
        color: '#fff',
      },
    });
  };

  const getEstimatedCost = () => {
    if (estimate?.estimatedCost) return estimate.estimatedCost;
    const multiplier =
      formData.materials === 'Luxury'
        ? 1.4
        : formData.materials === 'Premium'
          ? 1.1
          : 0.9;
    return formData.budget * multiplier;
  };

  const getEstimatedTimeline = () => {
    if (estimate?.estimatedMonths) return estimate.estimatedMonths;
    return formData.floors * 3 + (formData.materials === 'Luxury' ? 2 : 0);
  };

  const calculateEfficiency = () => {
    // Dummy logic to calculate fake efficiency
    let score = 70;
    if (formData.budget > 500000) score += 10;
    if (formData.materials === 'Premium') score += 5;
    if (formData.materials === 'Luxury') score -= 5;
    if (formData.floors > 3) score += 8;
    return Math.min(score, 98);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black text-primary dark:text-white tracking-tight">
                  Land Details
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Tell us about where you&apos;re building. We’ll adapt estimates to your plot.
                </p>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="px-4 py-2 rounded-2xl bg-accent/10 text-accent text-xs font-semibold inline-flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">terrain</span>
                Auto-adjusting density and zoning hints
              </motion.div>
            </div>

            <div className="space-y-6">
              <label className="block">
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 block">
                  Land Size (sq ft) - {formData.landSize.toLocaleString()} sq ft
                </span>
                <motion.input
                  type="range"
                  min="500"
                  max="10000"
                  step="100"
                  value={formData.landSize}
                  onChange={(e) =>
                    setFormData({ ...formData, landSize: Number(e.target.value) })
                  }
                  whileTap={{ scale: 1.01 }}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-accent"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-2">
                  <span>Compact</span>
                  <span>Urban</span>
                  <span>Suburban</span>
                  <span>Estate</span>
                </div>
              </label>

              <label className="block">
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 block">
                  General Location / Zip Code
                </span>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
                  placeholder="e.g. 90210 or Austin, TX"
                />
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  We only use this to tune costs and climate assumptions — no exact address needed.
                </p>
              </label>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black text-primary dark:text-white tracking-tight">
                  Structure Rules
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  What kind of building is this? We&apos;ll tune load, access, and zoning assumptions.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px] text-slate-500 dark:text-slate-300">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800">
                  <span className="material-symbols-outlined text-xs">bolt</span>
                  Structural hints auto-updated
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Residential', 'Commercial', 'Public', 'Industrial'].map((type) => {
                const active = formData.structureType === type;
                return (
                  <motion.button
                    key={type}
                    type="button"
                    onClick={() => {
                      setSelectedPreset('custom');
                      setFormData({ ...formData, structureType: type });
                    }}
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`p-4 rounded-xl border-2 cursor-pointer text-left transition-all ${active
                        ? 'border-accent bg-accent/10 text-accent font-bold shadow-sm shadow-accent/20'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-accent/40'
                      }`}
                  >
                    <span className="block text-xs uppercase tracking-wide opacity-70 mb-1">
                      Type
                    </span>
                    <span>{type}</span>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-12">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-6 block">
                Vertical Elevation (Floors)
              </span>
              <div className="flex flex-wrap gap-4">
                {[1, 2, 3, 4, 5, 6].map((num) => {
                  const active = formData.floors === num;
                  return (
                    <motion.button
                      key={num}
                      type="button"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setFormData({ ...formData, floors: num })}
                      className={`relative size-16 md:size-20 rounded-2xl flex flex-col items-center justify-center transition-all border-2 ${
                        active 
                        ? 'border-accent bg-accent text-white shadow-lg shadow-accent/30' 
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-400 hover:border-slate-300'
                      }`}
                    >
                      <span className="text-lg md:text-xl font-black">{num}</span>
                      <span className="text-[10px] uppercase font-bold tracking-tight opacity-70">Floor{num > 1 ? 's' : ''}</span>
                      {active && (
                        <motion.div 
                          layoutId="floor-glow"
                          className="absolute -inset-1 bg-accent/20 blur-md rounded-2xl -z-10"
                        />
                      )}
                    </motion.button>
                  );
                })}
                <div className="flex items-center gap-3 px-6 h-16 md:h-20 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 text-slate-400">
                  <span className="text-xs font-bold uppercase tracking-widest whitespace-nowrap">High Rise?</span>
                  <input 
                    type="number" 
                    min="7"
                    placeholder="7+"
                    onChange={(e) => setFormData({ ...formData, floors: Number(e.target.value) })}
                    className="w-12 bg-transparent focus:outline-none font-bold text-primary dark:text-white"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <h1 className="text-3xl font-black text-primary dark:text-white tracking-tight">
                  Rooms & Budget
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Configure your living spaces and financial boundaries.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <label className="block">
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 block">
                    Planned Bedrooms / Zones
                  </span>
                  <div className="flex items-center gap-4">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        setFormData((f) => ({
                          ...f,
                          bedrooms: Math.max(0, f.bedrooms - 1)
                        }))
                      }
                      className="size-12 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <span className="material-symbols-outlined">remove</span>
                    </motion.button>
                    <input
                      className="h-12 w-full text-center font-bold text-lg rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-900 bg-transparent"
                      type="text"
                      value={formData.bedrooms}
                      readOnly
                    />
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        setFormData((f) => ({
                          ...f,
                          bedrooms: f.bedrooms + 1
                        }))
                      }
                      className="size-12 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <span className="material-symbols-outlined">add</span>
                    </motion.button>
                  </div>
                </label>

                <label className="block">
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 block">
                    Target Budget Range: BDT {formData.budget.toLocaleString()}
                  </span>
                  <div className="relative pt-6">
                    <motion.input
                      className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-accent"
                      max="1000000"
                      min="50000"
                      step="10000"
                      type="range"
                      value={formData.budget}
                      onChange={(e) =>
                        setFormData({ ...formData, budget: Number(e.target.value) })
                      }
                      whileTap={{ scale: 1.01 }}
                    />
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-4 uppercase tracking-tighter">
                      <span>50k</span>
                      <span>250k</span>
                      <span>500k</span>
                      <span>750k</span>
                      <span>1M+</span>
                    </div>
                  </div>
                </label>
              </div>

              <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-[50px] rounded-full group-hover:bg-accent/10 transition-colors"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="size-10 bg-accent/10 text-accent rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined font-black">bolt</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-primary dark:text-white leading-none">AI Insight Engine</h4>
                      <p className="text-[10px] text-accent font-black uppercase tracking-[0.2em] mt-1">Real-time Optimization</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Context Analysis</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                        Based on your <span className="text-primary dark:text-white font-bold">{formData.landSize.toLocaleString()} sq ft</span> footprint and 
                        <span className="text-primary dark:text-white font-bold"> {formData.floors} floors</span>, our models suggest:
                      </p>
                    </div>

                    <div className="grid gap-3">
                      {[
                        { icon: 'bed', text: `${Math.max(1, formData.bedrooms || 1)}–${Math.max(2, (formData.bedrooms || 1) + 1)} bedrooms for peak market value.` },
                        { icon: 'open_in_full', text: "Open-plan flow between social and service zones." },
                        { icon: 'laptop_mac', text: `Optimize ${formData.floors > 1 ? 'upper floor' : 'quiet zone'} for remote work.` }
                      ].map((item, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                        >
                          <span className="material-symbols-outlined text-accent text-xl">{item.icon}</span>
                          <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">{item.text}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black text-primary dark:text-white tracking-tight">
                  Material Quality
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Select the grade of materials for your build.
                </p>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-300">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800">
                  <span className="material-symbols-outlined text-xs">eco</span>
                  Eco rating updates in real-time
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { type: 'Standard', desc: 'Cost-effective, durable, industry standard.', icon: 'inventory_2' },
                { type: 'Premium', desc: 'High quality, better aesthetics, longer lifespan.', icon: 'workspace_premium' },
                { type: 'Luxury', desc: 'Top tier imported materials, bespoke finishes.', icon: 'diamond' }
              ].map(mat => {
                const active = formData.materials === mat.type;
                return (
                  <motion.button
                    key={mat.type}
                    type="button"
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedPreset('custom');
                      setFormData({ ...formData, materials: mat.type });
                    }}
                    className={`text-left p-6 rounded-2xl border-2 cursor-pointer transition-all ${active
                        ? 'border-accent bg-accent/5 text-primary dark:text-white shadow-md shadow-accent/20'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                      }`}
                  >
                    <span className={`material-symbols-outlined mb-4 text-3xl ${active ? 'text-accent' : ''}`}>{mat.icon}</span>
                    <h4 className="font-bold text-lg mb-2">{mat.type}</h4>
                    <p className="text-sm opacity-80">{mat.desc}</p>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        );
      case 5:
        return (
          <motion.div 
            initial={{ opacity: 0, y: 24 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -24 }}
          >
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="relative mb-10">
                  <div className="size-32 rounded-full border-4 border-slate-200 dark:border-slate-800 animate-pulse"></div>
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-4 border-t-accent border-r-transparent border-b-transparent border-l-transparent rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-4xl text-accent animate-bounce">auto_awesome</span>
                  </div>
                </div>
                <h3 className="text-2xl font-black text-primary dark:text-white mb-2">Buildora AI is working...</h3>
                <div className="flex flex-col gap-2">
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-slate-500 animate-pulse"
                  >
                    Processing topographical data...
                  </motion.p>
                  <div className="w-64 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full mx-auto overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 3.5 }}
                      className="h-full bg-accent"
                    />
                  </div>
                </div>
              </div>
            ) : reportGenerated ? (
              <div className="space-y-8 pb-12">
                <div className="text-center mb-12">
                   <motion.div 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }} 
                    className="size-20 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-500/20"
                  >
                    <span className="material-symbols-outlined text-4xl">check_circle</span>
                  </motion.div>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-primary dark:text-white mb-4 leading-tight">Construction Blueprint Ready</h1>
                  <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto px-4">
                    {estimate?.narrative}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: 'Total Budget', val: `BDT ${estimate?.estimatedCost.toLocaleString()}`, icon: 'payments', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                    { label: 'Project Timeline', val: `${estimate?.estimatedMonths} Months`, icon: 'calendar_today', color: 'text-blue-500', bg: 'bg-blue-500/10' },
                    { label: 'Efficiency Score', val: `${estimate?.efficiencyScore}%`, icon: 'bolt', color: 'text-amber-500', bg: 'bg-amber-500/10' },
                    { label: 'Sustainability', val: 'A+', icon: 'eco', color: 'text-green-500', bg: 'bg-green-500/10' },
                  ].map((stat, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm"
                    >
                      <div className={`size-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                        <span className="material-symbols-outlined">{stat.icon}</span>
                      </div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                      <p className="text-2xl font-black text-primary dark:text-white">{stat.val}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="grid lg:grid-cols-12 gap-8 mt-12">
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 p-8"
                  >
                    <h3 className="text-xl font-black text-primary dark:text-white mb-6 flex items-center gap-2">
                       <span className="material-symbols-outlined text-accent text-2xl">monitoring</span>
                       Cost Distribution Breakdown
                    </h3>
                    <div className="space-y-6">
                      {estimate?.breakdown?.map((item, i) => (
                        <div key={i} className="space-y-2">
                          <div className="flex justify-between items-end">
                            <span className="text-sm font-bold text-slate-600 dark:text-slate-300 flex items-center gap-2">
                              <span className="material-symbols-outlined text-lg opacity-50">{item.icon}</span>
                              {item.label}
                            </span>
                            <span className="text-xs font-black text-accent">{item.value}%</span>
                          </div>
                          <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${item.value}%` }}
                              transition={{ duration: 1, delay: i * 0.1 }}
                              className="h-full bg-primary dark:bg-accent rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-5 space-y-6"
                  >
                    <div className="bg-primary text-white rounded-[2rem] p-8 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 blur-[60px] rounded-full"></div>
                      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <span className="material-symbols-outlined text-accent">tips_and_updates</span>
                        Smart Recommendations
                      </h3>
                      <ul className="space-y-4">
                        {estimate?.recommendations?.map((rec, i) => (
                          <motion.li 
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 + (i * 0.1) }}
                            className="flex items-start gap-3 bg-white/5 p-4 rounded-2xl border border-white/5"
                          >
                            <span className="material-symbols-outlined text-accent text-xl mt-0.5">star</span>
                            <p className="text-sm text-slate-300 leading-relaxed font-medium">{rec}</p>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-10">
                  <button 
                    onClick={() => { setCurrentStep(1); setReportGenerated(false); }} 
                    className="px-10 py-5 rounded-2xl border border-slate-200 dark:border-slate-700 font-black hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-primary dark:text-white"
                  >
                    Discard & Start New Plan
                  </button>
                   <button 
                    disabled
                    className="px-10 py-5 rounded-2xl bg-primary text-white font-black hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 opacity-60 cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined">download</span> Download PDF Report (Coming Soon)
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-slate-900 border border-white/10 text-white p-6 sm:p-10 lg:p-20 group">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.15),transparent_70%)] opacity-50"></div>
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                  <div className="max-w-xl text-center lg:text-left">
                    <motion.span 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-white text-[10px] font-black uppercase tracking-[0.2em] mb-6"
                    >
                      Real-time Neural Analysis
                    </motion.span>
                    <h3 className="text-3xl sm:text-4xl lg:text-6xl font-black mb-6 leading-[1.1] tracking-tighter">
                      Unlock Your <span className="text-accent underline decoration-slate-800 underline-offset-8">Neural</span> Blueprint
                    </h3>
                    <p className="text-slate-400 text-base sm:text-lg lg:text-xl leading-relaxed max-w-lg mx-auto lg:mx-0">
                      Our AI engine is ready to simulate local material costs, specialized transit routes, and carbon efficiency for <span className="text-white font-bold">{formData.location || 'your property'}</span>. 
                    </p>
                  </div>
                  
                  <div className="flex flex-col gap-6 w-full max-w-sm">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-5 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Stability</p>
                        <p className="text-2xl font-black">98.2%</p>
                      </div>
                      <div className="p-5 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Confidence</p>
                        <p className="text-2xl font-black">94%</p>
                      </div>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleGenerateReport}
                      disabled={isGenerating}
                      className="relative w-full overflow-hidden bg-accent group px-8 py-5 rounded-[2rem] shadow-2xl shadow-accent/20 transition-all active:scale-95"
                    >
                      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                      <span className="relative z-10 flex items-center justify-center gap-3 text-white font-black text-lg">
                        {isGenerating ? (
                          <><span className="material-symbols-outlined animate-spin">sync</span> Running Logic...</>
                        ) : (
                          <>Generate Full AI Report <span className="material-symbols-outlined">auto_awesome</span></>
                        )}
                      </span>
                    </motion.button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        );
      default:
        return null;
    }
  };

  const applyPreset = (preset) => {
    setSelectedPreset(preset.id);
    setFormData({
      ...formData,
      ...preset.data
    });
  };

  return (
    <div className="relative py-12 bg-background-light dark:bg-background-dark min-h-screen overflow-hidden">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="absolute -right-48 -top-32 w-96 h-96 bg-gradient-to-br from-accent/20 via-primary/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute -left-48 bottom-0 w-96 h-96 bg-gradient-to-tr from-sky-400/10 via-primary/10 to-transparent rounded-full blur-3xl" />
      </motion.div>

      <div className="relative max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between gap-3 mb-8"
        >
          <div className="flex items-center gap-3">
            <div className="size-10 bg-primary text-white flex items-center justify-center rounded-lg shadow-lg shadow-primary/30">
              <span className="material-symbols-outlined">architecture</span>
            </div>
            <div>
              <h2 className="text-primary dark:text-slate-100 text-lg font-bold leading-tight">
                Buildora AI
              </h2>
              <p className="text-[10px] uppercase tracking-widest text-accent font-semibold">
                Pro Planner
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3 text-xs text-slate-500 dark:text-slate-300">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/70 dark:bg-slate-800/80 backdrop-blur">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Live AI preview
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/70 dark:bg-slate-800/80 backdrop-blur">
              <span className="material-symbols-outlined text-xs">shield</span>
              Planning-only — no commitments
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                Planning Progress
              </h3>
              <div className="space-y-4">
                {steps.map((step) => {
                  const isCompleted = step.id < currentStep;
                  const isActive = step.id === currentStep;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => {
                        if (isCompleted || isActive) setCurrentStep(step.id);
                      }}
                      className={`w-full flex items-center gap-3 text-left ${isCompleted || isActive
                          ? 'text-slate-900 dark:text-white cursor-pointer'
                          : 'text-slate-400 opacity-60 cursor-default'
                        }`}
                    >
                      <div
                        className={`size-7 rounded-full flex items-center justify-center text-xs font-bold transition-all
                          ${isCompleted ? 'bg-primary text-white' : ''}
                          ${isActive ? 'bg-accent text-white ring-4 ring-accent/20' : ''}
                          ${!isCompleted && !isActive
                            ? 'bg-slate-200 dark:bg-slate-800'
                            : ''
                          }
                        `}
                      >
                        {step.id}
                      </div>
                      <span className={`text-sm ${isActive ? 'font-bold' : 'font-medium'}`}>
                        {step.name}
                      </span>
                      {isCompleted && (
                        <span className="material-symbols-outlined text-green-500 text-sm ml-auto">
                          check_circle
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-5 rounded-xl bg-primary text-white shadow-md shadow-primary/30">
              <p className="text-xs text-slate-300 mb-1">Estimated Efficiency</p>
              <h4 className="text-2xl font-bold mb-3">{calculateEfficiency()}%</h4>
              <div className="w-full bg-white/10 rounded-full h-1.5 mb-4 overflow-hidden">
                <motion.div
                  className="bg-accent h-1.5 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${calculateEfficiency()}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <p className="text-[11px] leading-relaxed text-slate-200">
                Your current selections are being continuously optimized for cost, comfort, and
                buildability.
              </p>
            </div>

            <div className="rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 p-4 backdrop-blur space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-widest">
                  Quick presets
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedPreset('custom')}
                  className="text-[11px] text-accent hover:underline"
                >
                  Reset to custom
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {presets.map((preset) => (
                  <motion.button
                    key={preset.id}
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => applyPreset(preset)}
                    className={`px-3 py-1.5 rounded-full text-[11px] border transition-colors ${selectedPreset === preset.id
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-accent/40'
                      }`}
                  >
                    {preset.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="hidden xl:block rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 p-4 backdrop-blur space-y-3">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-widest">
                Live summary
              </p>
              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                <p>
                  <span className="font-semibold">Type:</span> {formData.structureType}
                </p>
                <p>
                  <span className="font-semibold">Land:</span>{' '}
                  {formData.landSize.toLocaleString()} sq ft
                </p>
                <p>
                  <span className="font-semibold">Floors:</span> {formData.floors}
                </p>
                <p>
                  <span className="font-semibold">Budget:</span> $
                  {formData.budget.toLocaleString()}
                </p>
                <p>
                  <span className="font-semibold">Materials:</span> {formData.materials}
                </p>
              </div>
            </div>
          </aside>

          <section className="lg:col-span-9">
            <div
              className={`relative rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm glass overflow-hidden ${currentStep === 5 && !reportGenerated
                  ? 'border-transparent bg-transparent !shadow-none glass-none'
                  : 'bg-white dark:bg-primary/40 p-8'
                }`}
            >
              {currentStep !== 5 && (
                <div className="flex items-center justify-between mb-4 gap-4">
                  <div className="text-xs text-slate-500 dark:text-slate-300">
                    <span className="font-semibold text-accent">Step {currentStep} of 5</span>
                    <span className="mx-2">•</span>
                    <span>{steps[currentStep - 1].name}</span>
                  </div>
                  <div className="flex gap-1 justify-end">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={`h-1 w-6 rounded-full ${i <= currentStep
                            ? 'bg-accent'
                            : 'bg-slate-200 dark:bg-slate-700'
                          }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              <AnimatePresence mode="wait">{renderStepContent()}</AnimatePresence>

              {currentStep < 5 && (
                <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                  <motion.button
                    type="button"
                    onClick={handlePrev}
                    disabled={currentStep === 1}
                    whileTap={{ scale: 0.97 }}
                    className="px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center gap-2 disabled:opacity-50"
                  >
                    <span className="material-symbols-outlined">arrow_back</span>
                    Previous Step
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={handleNext}
                    className="px-8 py-3 rounded-xl bg-primary text-white font-bold hover:shadow-lg hover:shadow-primary/20 transition-all flex items-center gap-2"
                  >
                    Next: {steps[currentStep].name}
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </motion.button>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Planner;
