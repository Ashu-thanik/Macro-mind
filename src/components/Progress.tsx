import { Flame, TrendingDown, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Meal } from '../types';

interface ProgressProps {
  meals: Meal[];
}

export default function Progress({ meals }: ProgressProps) {
  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  
  const proteinGoal = 150;
  const calorieGoal = 2500;
  const stepsGoal = 10000;
  const currentSteps = 7500; // Mocked for now

  const proteinProgress = Math.min((totalProtein / proteinGoal) * 100, 100);
  const calorieProgress = Math.min((totalCalories / calorieGoal) * 100, 100);
  const stepsProgress = Math.min((currentSteps / stepsGoal) * 100, 100);

  const overallProgress = Math.round((proteinProgress + calorieProgress + stepsProgress) / 3);

  const calorieStrokeDashoffset = 502 - (502 * (calorieProgress / 100));
  const proteinStrokeDashoffset = 352 - (352 * (proteinProgress / 100));
  const stepsStrokeDashoffset = 201 - (201 * (stepsProgress / 100));

  return (
    <div className="px-6 space-y-8 pb-8">
      <section>
        <h2 className="text-4xl font-black tracking-tighter text-on-surface">Your Progress</h2>
        <p className="text-on-surface-variant font-semibold mt-2 opacity-80">Consistency is your superpower.</p>
      </section>

      {/* Consistency Bar */}
      <div className="macro-card p-6 border border-outline-variant/10">
        <div className="flex justify-between items-end mb-4">
          <div className="space-y-1">
            <span className="text-primary font-bold text-lg">15-day Streak!</span>
            <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">Keep the momentum going</p>
          </div>
          <Flame className="text-energy-amber" size={32} fill="currentColor" />
        </div>
        <div className="w-full h-3 bg-surface-container rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '75%' }}
            transition={{ duration: 1.5 }}
            className="h-full bg-primary rounded-full shadow-lg"
          />
        </div>
      </div>

      {/* Weight Trends - PDF IA */}
      <section className="bg-surface-container-low p-6 rounded-card space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg">Weight Trends</h3>
          <span className="text-[10px] font-bold bg-white px-3 py-1 rounded-full text-trust-blue shadow-sm">Last 4 Weeks</span>
        </div>
        <div className="relative h-48 w-full flex items-end justify-between px-2">
          <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 400 150">
            <motion.path 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2 }}
              d="M 0 100 Q 100 80 200 110 T 400 60" 
              fill="none" 
              stroke="url(#gradient)" 
              strokeLinecap="round" 
              strokeWidth="4" 
            />
            <defs>
              <linearGradient id="gradient" x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stopColor="#1DB954" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
            </defs>
            <circle cx="0" cy="100" fill="#1DB954" r="4" />
            <circle cx="200" cy="110" fill="#00C896" r="4" />
            <circle cx="400" cy="60" fill="#2563EB" r="6" />
          </svg>
          {['WK 1', 'WK 2', 'WK 3', 'WK 4'].map((wk, i) => (
            <span key={i} className="text-[10px] font-bold text-on-surface-variant translate-y-6">{wk}</span>
          ))}
        </div>
        <div className="pt-6 text-center">
          <p className="text-xs text-on-surface-variant leading-relaxed italic">
            Your weight has decreased by <span className="text-primary font-bold">1.2 kg</span> this month.
          </p>
        </div>
      </section>

      {/* Stats Bento */}
      <div className="grid grid-cols-2 gap-4">
        <div className="macro-card p-5 flex flex-col justify-between h-32 border border-outline-variant/10">
          <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Weight</span>
          <div className="space-y-1">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold">72.4</span>
              <span className="text-xs text-on-surface-variant">kg</span>
            </div>
            <p className="text-[10px] text-trust-blue font-bold">Target: 68.0 kg</p>
          </div>
        </div>
        <div className="macro-card p-5 flex flex-col justify-between h-32 border border-outline-variant/10">
          <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Body Fat %</span>
          <div className="space-y-1">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold">18.5</span>
              <span className="text-xs text-on-surface-variant">%</span>
            </div>
            <div className="flex items-center gap-1 text-primary">
              <TrendingDown size={14} />
              <span className="text-[10px] font-bold">-0.4% this week</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommendation */}
      <section className="relative overflow-hidden bg-energy-amber/10 rounded-card p-6 text-energy-amber border border-energy-amber/20">
        <div className="flex items-start gap-4">
          <div className="bg-energy-amber p-2 rounded-full">
            <Sparkles className="text-white" size={20} fill="currentColor" />
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-sm uppercase tracking-wider">AI Recommendation</h4>
            <p className="text-sm leading-relaxed font-medium text-on-surface">Protein intake is low this week. Try adding sprouts or boiled eggs to breakfast.</p>
          </div>
        </div>
      </section>

      {/* Momentum Rings - PDF IA */}
      <section className="bg-surface-container-high/50 p-8 rounded-card flex flex-col items-center gap-8">
        <div className="relative w-56 h-56 flex items-center justify-center">
          {/* Calories Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle className="text-surface-container-high/40" cx="50%" cy="50%" fill="transparent" r="90" stroke="currentColor" strokeWidth="14" />
            <motion.circle 
              initial={{ strokeDashoffset: 565 }}
              animate={{ strokeDashoffset: 565 - (565 * (calorieProgress / 100)) }}
              transition={{ duration: 1.5 }}
              className="text-primary" cx="50%" cy="50%" fill="transparent" r="90" stroke="currentColor" strokeDasharray="565" strokeLinecap="round" strokeWidth="14" 
            />
          </svg>
          {/* Protein Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 p-10">
            <circle className="text-surface-container-high/40" cx="50%" cy="50%" fill="transparent" r="65" stroke="currentColor" strokeWidth="14" />
            <motion.circle 
              initial={{ strokeDashoffset: 408 }}
              animate={{ strokeDashoffset: 408 - (408 * (proteinProgress / 100)) }}
              transition={{ duration: 1.5, delay: 0.2 }}
              className="text-trust-blue" cx="50%" cy="50%" fill="transparent" r="65" stroke="currentColor" strokeDasharray="408" strokeLinecap="round" strokeWidth="14" 
            />
          </svg>
          {/* Steps Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 p-20">
            <circle className="text-surface-container-high/40" cx="50%" cy="50%" fill="transparent" r="40" stroke="currentColor" strokeWidth="14" />
            <motion.circle 
              initial={{ strokeDashoffset: 251 }}
              animate={{ strokeDashoffset: 251 - (251 * (stepsProgress / 100)) }}
              transition={{ duration: 1.5, delay: 0.4 }}
              className="text-energy-amber" cx="50%" cy="50%" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251" strokeLinecap="round" strokeWidth="14" 
            />
          </svg>
          <div className="text-center z-10">
            <motion.span 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl font-extrabold block text-on-surface"
            >
              {overallProgress}%
            </motion.span>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Overall</span>
          </div>
        </div>
        <div className="grid grid-cols-3 w-full gap-4">
          <LegendItem color="bg-primary" label="CALORIES" percentage={Math.round(calorieProgress)} />
          <LegendItem color="bg-trust-blue" label="PROTEIN" percentage={Math.round(proteinProgress)} />
          <LegendItem color="bg-energy-amber" label="STEPS" percentage={Math.round(stepsProgress)} />
        </div>
      </section>
    </div>
  );
}

function LegendItem({ color, label, percentage }: { color: string, label: string, percentage: number }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center gap-1.5">
        <div className={`w-2 h-2 rounded-full ${color}`} />
        <span className="text-[9px] font-extrabold text-on-surface-variant tracking-wider uppercase">{label}</span>
      </div>
      <span className="text-sm font-bold text-on-surface">{percentage}%</span>
    </div>
  );
}
