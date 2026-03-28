import { Utensils, Droplets, Zap, ChevronRight, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Meal } from '../types';

interface HomeProps {
  meals: Meal[];
  onAddMeal: () => void;
}

export default function Home({ meals, onAddMeal }: HomeProps) {
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const calorieGoal = 2400;
  const proteinGoal = 150;

  const calorieProgress = Math.min((totalCalories / calorieGoal) * 100, 100);
  const proteinProgress = Math.min((totalProtein / proteinGoal) * 100, 100);
  const proteinStrokeDashoffset = 565 - (565 * (proteinProgress / 100));

  return (
    <div className="px-6 space-y-8 pb-8">
      {/* Momentum Ring Section */}
      <section className="relative macro-card p-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="flex flex-col items-center justify-center space-y-6">
          {/* Circular Progress */}
          <div className="relative w-56 h-56 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-surface-container-high" cx="112" cy="112" fill="transparent" r="90" stroke="currentColor" strokeWidth="12" />
              {/* Protein Ring */}
              <motion.circle 
                initial={{ strokeDashoffset: 565 }}
                animate={{ strokeDashoffset: proteinStrokeDashoffset }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-primary" cx="112" cy="112" fill="transparent" r="90" stroke="currentColor" strokeWidth="14" 
                strokeDasharray="565.48"
                strokeLinecap="round"
              />
              {/* Water Ring (Static for now) */}
              <motion.circle 
                initial={{ strokeDashoffset: 440 }}
                animate={{ strokeDashoffset: 110 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                className="text-trust-blue opacity-80" cx="112" cy="112" fill="transparent" r="70" stroke="currentColor" strokeDasharray="439.8" strokeLinecap="round" strokeWidth="10" 
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-headline font-bold text-4xl tracking-tighter text-on-surface">
                {totalProtein}<span className="text-lg text-on-surface-variant font-medium">/{proteinGoal}g</span>
              </span>
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest mt-1">Protein Goal</span>
            </div>
          </div>

          {/* Calories Progress */}
          <div className="w-full space-y-2">
            <div className="flex justify-between items-end">
              <span className="font-bold text-on-surface">Daily Calories</span>
              <span className="text-sm font-medium text-on-surface-variant">{totalCalories.toLocaleString()} / {calorieGoal.toLocaleString()} kcal</span>
            </div>
            <div className="h-3 w-full bg-surface-container-high rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${calorieProgress}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="h-full bg-primary rounded-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* AI Meal Suggestion - Core Feature */}
      <section className="bg-primary/10 p-6 rounded-card border border-primary/20">
        <div className="flex items-center gap-2 mb-3">
          <div className="bg-primary p-1.5 rounded-full">
            <Zap size={14} className="text-white" fill="currentColor" />
          </div>
          <h3 className="text-primary font-bold text-sm uppercase tracking-wider">AI Suggestion</h3>
        </div>
        <p className="text-on-surface font-medium mb-4">Based on your activity, we suggest a high-protein snack now.</p>
        <button className="w-full bg-primary text-white py-3 rounded-full font-bold text-sm shadow-md active:scale-95 transition-all">
          View Suggestions
        </button>
      </section>

      {/* Main CTA */}
      <button 
        onClick={onAddMeal}
        className="w-full bg-primary text-white py-5 rounded-full font-bold text-lg shadow-lg shadow-primary/20 hover:scale-[0.98] active:scale-95 transition-all flex items-center justify-center gap-3"
      >
        <Utensils size={22} />
        Log a Meal
      </button>

      {/* Quick Suggestions */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">Quick Suggestions</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 macro-card p-6 flex items-center gap-6 group hover:bg-surface-container-low transition-colors">
            <div className="w-20 h-20 rounded-card overflow-hidden shrink-0">
              <img 
                src="https://picsum.photos/seed/paneer/200/200" 
                alt="Paneer & Roti" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-grow">
              <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">Post-workout Snack</div>
              <h3 className="font-bold text-lg text-on-surface">Paneer & Roti</h3>
              <p className="text-sm text-on-surface-variant">24g Protein • 320 kcal</p>
            </div>
            <ChevronRight className="text-primary" size={24} />
          </div>

          <div className="bg-trust-blue/10 rounded-card p-5 space-y-4 border border-trust-blue/10">
            <div className="w-10 h-10 bg-trust-blue rounded-full flex items-center justify-center">
              <Droplets className="text-white" size={20} />
            </div>
            <div>
              <h3 className="font-bold text-on-surface leading-tight">Hydration</h3>
              <p className="text-[10px] text-on-surface-variant mt-1">Drink 500ml water now.</p>
            </div>
          </div>

          <div className="bg-energy-amber/10 rounded-card p-5 space-y-4 border border-energy-amber/10">
            <div className="w-10 h-10 bg-energy-amber rounded-full flex items-center justify-center">
              <Zap className="text-white" size={20} />
            </div>
            <div>
              <h3 className="font-bold text-on-surface leading-tight">Metabolism</h3>
              <p className="text-[10px] text-on-surface-variant mt-1">Green tea with lemon.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Streak Display */}
      <section className="bg-energy-amber/10 p-6 rounded-card border border-energy-amber/20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-energy-amber p-3 rounded-full">
            <TrendingUp size={24} className="text-white" />
          </div>
          <div>
            <h3 className="text-energy-amber font-bold text-lg">15 Day Streak</h3>
            <p className="text-xs text-on-surface-variant">Consistency is your superpower!</p>
          </div>
        </div>
        <div className="text-energy-amber font-bold text-2xl">🔥</div>
      </section>
    </div>
  );
}
