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
    if (!user) {
      toast.error('Please log in to generate a full AI report.');
      navigate('/login', { state: { from: location } });
      return;
    }

    try {
      setIsGenerating(true);
      const token = await user.getIdToken();
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/planner/estimate`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            landSize: formData.landSize,
            floors: formData.floors,
            rooms: formData.bedrooms,
            budget: formData.budget,
            materialQuality: formData.materials,
            location: formData.location,
          }),
        }
      );

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Failed to generate AI estimate');
      }

      const data = await res.json();
      setEstimate(data);
      setReportGenerated(true);
      toast.success('AI report generated');
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    } finally {
      setIsGenerating(false);
    }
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
                    className={`p-4 rounded-xl border-2 cursor-pointer text-left transition-all ${
                      active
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

            <label className="block mt-6">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 block">
                Number of Floors: {formData.floors}
              </span>
              <div className="flex items-center gap-4">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() =>
                    setFormData({
                      ...formData,
                      floors: Math.max(1, formData.floors - 1)
                    })
                  }
                  className="size-12 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <span className="material-symbols-outlined">remove</span>
                </motion.button>
                <input
                  className="h-12 w-full text-center font-bold text-lg rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-900 bg-transparent"
                  type="text"
                  value={formData.floors}
                  readOnly
                />
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() =>
                    setFormData({
                      ...formData,
                      floors: formData.floors + 1
                    })
                  }
                  className="size-12 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <span className="material-symbols-outlined">add</span>
                </motion.button>
              </div>
            </label>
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
                    Target Budget Range: ${formData.budget.toLocaleString()}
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
                      <span>$50k</span>
                      <span>$250k</span>
                      <span>$500k</span>
                      <span>$750k</span>
                      <span>$1M+</span>
                    </div>
                  </div>
                </label>
              </div>

              <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-xl border border-slate-100 dark:border-slate-800">
                <h4 className="text-sm font-bold mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-accent">auto_awesome</span>
                  AI Smart Suggestion
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  Based on your {formData.landSize.toLocaleString()} sq ft land area and{' '}
                  {formData.floors}-floor structure, we recommend:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-sm">
                    <span className="material-symbols-outlined text-green-500 text-sm">check</span>
                    {Math.max(1, formData.bedrooms || 1)}–{Math.max(2, (formData.bedrooms || 1) + 1)}{' '}
                    bedrooms for optimal value and flexibility.
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <span className="material-symbols-outlined text-green-500 text-sm">check</span>
                    Open-plan integration between living, dining, and kitchen zones.
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <span className="material-symbols-outlined text-amber-500 text-sm">tips_and_updates</span>
                    Consider dedicating {formData.floors > 1 ? 'top floors' : 'a corner'} to quiet
                    work-from-home space.
                  </li>
                </ul>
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
                      setFormData({...formData, materials: mat.type});
                    }}
                    className={`text-left p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                      active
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
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }}>
            {reportGenerated ? (
              <div className="space-y-8">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 mb-6">
                    <span className="material-symbols-outlined text-4xl">task_alt</span>
                  </div>
                  <h1 className="text-4xl font-black text-primary dark:text-white mb-4">Your AI Blueprint is Ready</h1>
                  <p className="text-lg text-slate-600 dark:text-slate-400">
                    {estimate?.narrative ||
                      "We've completed the analysis based on your inputs."}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center text-center">
                    <div className="size-12 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined">payments</span>
                    </div>
                    <h5 className="font-bold text-primary dark:text-white">Estimated Cost</h5>
                    <p className="text-3xl font-black mt-1 text-accent">
                      ${getEstimatedCost().toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                    <p className="text-xs text-slate-500 mt-1 italic">Based on {formData.materials} materials</p>
                  </div>
                  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center text-center">
                    <div className="size-12 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined">schedule</span>
                    </div>
                    <h5 className="font-bold text-primary dark:text-white">Build Duration</h5>
                    <p className="text-3xl font-black mt-1 text-accent">
                      {getEstimatedTimeline()} Months
                    </p>
                    <p className="text-xs text-slate-500 mt-1 italic">Estimated timeline</p>
                  </div>
                  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center text-center">
                    <div className="size-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined">eco</span>
                    </div>
                    <h5 className="font-bold text-primary dark:text-white">Eco Rating</h5>
                    <p className="text-3xl font-black mt-1 text-accent">{formData.materials === 'Luxury' ? 'A+' : formData.materials === 'Premium' ? 'A' : 'B+'}</p>
                    <p className="text-xs text-slate-500 mt-1 italic">Efficiency score</p>
                  </div>
                </div>

                <div className="flex gap-4 justify-center pt-8">
                  <button onClick={() => {setCurrentStep(1); setReportGenerated(false);}} className="px-8 py-4 rounded-xl border border-slate-300 dark:border-slate-600 font-bold hover:bg-slate-50 dark:hover:bg-slate-800">
                    Start New Plan
                  </button>
                  <button className="px-8 py-4 rounded-xl bg-primary text-white font-bold hover:shadow-lg hover:shadow-primary/20 flex items-center gap-2">
                    <span className="material-symbols-outlined">download</span> Download PDF
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-10">
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="max-w-md">
                    <h3 className="text-3xl font-black mb-4">Ready to see the AI analysis?</h3>
                    <p className="text-slate-400 leading-relaxed">Our neural engine is processing local material prices, zoning requirements for {formData.location || 'your area'}, and labor rates to give you the most accurate construction estimate.</p>
                  </div>
                  <div className="flex flex-col gap-4 w-full md:w-auto">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                      <div className="flex items-center gap-4">
                        <div className="size-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center">
                          <span className="material-symbols-outlined">analytics</span>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Confidence Score</p>
                          <p className="text-lg font-bold">94.2%</p>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={handleGenerateReport} 
                      disabled={isGenerating}
                      className="bg-accent hover:bg-orange-600 disabled:opacity-70 disabled:hover:bg-accent text-white font-bold py-4 px-8 rounded-xl transition-all text-center flex items-center justify-center gap-2"
                    >
                      {isGenerating ? (
                        <><span className="material-symbols-outlined animate-spin">sync</span> Analyzing Data...</>
                      ) : (
                        'Generate Full AI Report'
                      )}
                    </button>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
                  <div className="w-full h-full bg-gradient-to-l from-accent to-transparent"></div>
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

      <div className="relative max-w-[1200px] mx-auto w-full px-6 md:px-20">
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
                      className={`w-full flex items-center gap-3 text-left ${
                        isCompleted || isActive
                          ? 'text-slate-900 dark:text-white cursor-pointer'
                          : 'text-slate-400 opacity-60 cursor-default'
                      }`}
                    >
                      <div
                        className={`size-7 rounded-full flex items-center justify-center text-xs font-bold transition-all
                          ${isCompleted ? 'bg-primary text-white' : ''}
                          ${isActive ? 'bg-accent text-white ring-4 ring-accent/20' : ''}
                          ${
                            !isCompleted && !isActive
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
                    className={`px-3 py-1.5 rounded-full text-[11px] border transition-colors ${
                      selectedPreset === preset.id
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
              className={`relative rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm glass overflow-hidden ${
                currentStep === 5 && !reportGenerated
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
                        className={`h-1 w-6 rounded-full ${
                          i <= currentStep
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
