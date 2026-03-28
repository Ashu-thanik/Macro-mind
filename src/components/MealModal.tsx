import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Flame, Dumbbell, Wheat, Droplet } from 'lucide-react';
import { Meal } from '../types';

interface MealModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (meal: Meal) => void;
}

export default function MealModal({ isOpen, onClose, onAdd }: MealModalProps) {
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fats, setFats] = useState('');
  const [type, setType] = useState<'Breakfast' | 'Lunch' | 'Dinner' | 'Snack'>('Breakfast');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !calories) return;

    const newMeal: Meal = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      calories: Number(calories),
      protein: Number(protein) || 0,
      carbs: Number(carbs) || 0,
      fats: Number(fats) || 0,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type
    };

    onAdd(newMeal);
    setName('');
    setCalories('');
    setProtein('');
    setCarbs('');
    setFats('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[70] flex items-center justify-center p-6"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-x-6 top-1/2 -translate-y-1/2 bg-white rounded-[32px] shadow-2xl z-[80] overflow-hidden max-w-md mx-auto"
          >
            <div className="p-6 border-b border-surface-container-high flex justify-between items-center">
              <h2 className="text-xl font-bold">Log a Meal</h2>
              <button onClick={onClose} className="p-2 hover:bg-surface-container-high rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Meal Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Grilled Chicken Salad"
                  className="w-full bg-surface-container-low border border-surface-container-high rounded-2xl py-4 px-5 text-sm focus:outline-none focus:border-primary transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Calories (kcal)</label>
                  <div className="relative">
                    <Flame className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={18} />
                    <input
                      type="number"
                      value={calories}
                      onChange={(e) => setCalories(e.target.value)}
                      placeholder="0"
                      className="w-full bg-surface-container-low border border-surface-container-high rounded-2xl py-4 pl-12 pr-5 text-sm focus:outline-none focus:border-primary transition-colors"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Protein (g)</label>
                  <div className="relative">
                    <Dumbbell className="absolute left-4 top-1/2 -translate-y-1/2 text-trust-blue" size={18} />
                    <input
                      type="number"
                      value={protein}
                      onChange={(e) => setProtein(e.target.value)}
                      placeholder="0"
                      className="w-full bg-surface-container-low border border-surface-container-high rounded-2xl py-4 pl-12 pr-5 text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Carbs (g)</label>
                  <div className="relative">
                    <Wheat className="absolute left-4 top-1/2 -translate-y-1/2 text-energy-amber" size={18} />
                    <input
                      type="number"
                      value={carbs}
                      onChange={(e) => setCarbs(e.target.value)}
                      placeholder="0"
                      className="w-full bg-surface-container-low border border-surface-container-high rounded-2xl py-4 pl-12 pr-5 text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Fats (g)</label>
                  <div className="relative">
                    <Droplet className="absolute left-4 top-1/2 -translate-y-1/2 text-error" size={18} />
                    <input
                      type="number"
                      value={fats}
                      onChange={(e) => setFats(e.target.value)}
                      placeholder="0"
                      className="w-full bg-surface-container-low border border-surface-container-high rounded-2xl py-4 pl-12 pr-5 text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Meal Type</label>
                <div className="flex gap-2 flex-wrap">
                  {['Breakfast', 'Lunch', 'Dinner', 'Snack'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t as any)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                        type === t 
                          ? 'bg-primary text-white shadow-md' 
                          : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-primary text-white font-bold rounded-full shadow-xl shadow-primary/20 flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <Plus size={20} />
                Add Meal
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
