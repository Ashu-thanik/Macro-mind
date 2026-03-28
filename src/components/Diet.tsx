import { PlusCircle, Flame, Dumbbell, TrendingUp, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { Meal } from '../types';

interface DietProps {
  meals: Meal[];
  onAddMeal: () => void;
}

export default function Diet({ meals, onAddMeal }: DietProps) {
  const days = [
    { name: 'MON', date: '12' },
    { name: 'TUE', date: '13', active: true },
    { name: 'WED', date: '14' },
    { name: 'THU', date: '15' },
    { name: 'FRI', date: '16' },
  ];

  return (
    <div className="px-6 space-y-8 pb-8">
      <section className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Today's Meal Plan</h1>
          <p className="text-on-surface-variant font-medium">Your personalized fuel for high performance.</p>
        </div>
        <button 
          onClick={onAddMeal}
          className="p-3 bg-primary text-white rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-all"
        >
          <PlusCircle size={24} />
        </button>
      </section>

      {/* Date Selector */}
      <section className="overflow-x-auto no-scrollbar -mx-6 px-6">
        <div className="flex gap-4 pb-2">
          {days.map((day, i) => (
            <button 
              key={i}
              className={`flex-shrink-0 w-16 h-20 rounded-card flex flex-col items-center justify-center transition-all ${
                day.active 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              <span className={`text-[10px] font-bold ${day.active ? 'opacity-80' : ''}`}>{day.name}</span>
              <span className="text-xl font-bold">{day.date}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Meal Cards */}
      <div className="space-y-8">
        {meals.length > 0 ? (
          meals.map((meal, i) => (
            <motion.article 
              key={meal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group macro-card overflow-hidden transition-all"
            >
              <div className="h-40 overflow-hidden relative">
                <img 
                  src={`https://picsum.photos/seed/${meal.name}/400/300`} 
                  alt={meal.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold text-primary tracking-wider uppercase">
                  {meal.type}
                </div>
                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white flex items-center gap-1">
                  <Clock size={12} />
                  {meal.time}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-on-surface leading-tight mb-4">{meal.name}</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1 rounded-full">
                    <Flame size={16} className="text-primary" />
                    <span className="text-xs font-semibold text-on-surface-variant">{meal.calories} kcal</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-trust-blue/10 px-3 py-1 rounded-full">
                    <Dumbbell size={16} className="text-trust-blue" />
                    <span className="text-xs font-semibold text-trust-blue">{meal.protein}g Protein</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))
        ) : (
          <div className="text-center py-12 space-y-4">
            <div className="w-20 h-20 bg-surface-container-high rounded-full flex items-center justify-center mx-auto text-on-surface-variant opacity-20">
              <PlusCircle size={40} />
            </div>
            <p className="text-on-surface-variant font-medium">No meals logged for today yet.</p>
            <button 
              onClick={onAddMeal}
              className="text-primary font-bold text-sm"
            >
              Start logging now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
