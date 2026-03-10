import { useState } from 'react';
import { motion } from 'framer-motion';

const Calculator = () => {
  const [area, setArea] = useState(1500);
  const [floors, setFloors] = useState(2);
  const [rate, setRate] = useState(120);

  const baseCost = area * floors * rate;
  const structure = Math.round(baseCost * 0.4);
  const finishes = Math.round(baseCost * 0.25);
  const services = Math.round(baseCost * 0.2);
  const contingency = Math.round(baseCost * 0.15);

  return (
    <div className="py-16 bg-background-light dark:bg-background-dark min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-bold text-accent uppercase tracking-widest">Estimator</p>
          <h1 className="text-3xl md:text-4xl font-black text-primary dark:text-white">
            Quick Cost Calculator
          </h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-2xl">
            Get a fast area-based estimate before running a full AI planning session.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                Built-up Area (sq ft): {area.toLocaleString()}
              </label>
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-accent"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                Floors: {floors}
              </label>
              <input
                type="range"
                min="1"
                max="5"
                value={floors}
                onChange={(e) => setFloors(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-accent"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                Cost per sq ft ($): {rate}
              </label>
              <input
                type="range"
                min="80"
                max="250"
                step="5"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-accent"
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800"
          >
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
              Estimated Total
            </p>
            <p className="text-3xl font-black text-accent mb-4">${baseCost.toLocaleString()}</p>
            <div className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
              <div className="flex justify-between">
                <span>Structure & shell</span>
                <span>${structure.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Finishes & interiors</span>
                <span>${finishes.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>MEP / services</span>
                <span>${services.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Contingency</span>
                <span>${contingency.toLocaleString()}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;

