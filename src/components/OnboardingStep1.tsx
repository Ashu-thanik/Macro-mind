import React from 'react';
import { ArrowRight, Dumbbell, Droplets, Scale } from 'lucide-react';
import { Goal } from '../types';
import { motion } from 'motion/react';

interface Props {
  height: string;
  setHeight: (v: string) => void;
  weight: string;
  setWeight: (v: string) => void;
  goal: Goal;
  setGoal: (g: Goal) => void;
  onNext: () => void;
}

export default function OnboardingStep1({ height, setHeight, weight, setWeight, goal, setGoal, onNext }: Props) {
  return (
    <div className="px-6 pt-8 pb-24">
      <header className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold tracking-widest text-primary uppercase">Step 1 of 4</span>
          <span className="text-xs font-semibold text-on-surface-variant">25% Complete</span>
        </div>
        <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden mb-8">
          <div className="h-full bg-primary rounded-full w-1/4 transition-all duration-700"></div>
        </div>
        <h1 className="text-4xl font-black tracking-tight mb-3 leading-[1.1] text-on-surface">Let's personalize your plan</h1>
        <p className="text-on-surface-variant text-lg font-medium opacity-80">Tell us a bit about yourself to get started.</p>
      </header>

      <section className="space-y-8">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2.5">
            <label className="text-xs font-black text-on-surface-variant px-1 uppercase tracking-widest">Height</label>
            <div className="relative">
              <input 
                type="number" 
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="175"
                className="w-full bg-surface-container-high border-none rounded-2xl p-5 text-xl font-black focus:ring-2 focus:ring-primary/30 focus:bg-white transition-all outline-none"
              />
              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-on-surface-variant font-black text-sm">cm</span>
            </div>
          </div>
          <div className="space-y-2.5">
            <label className="text-xs font-black text-on-surface-variant px-1 uppercase tracking-widest">Weight</label>
            <div className="relative">
              <input 
                type="number" 
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="70"
                className="w-full bg-surface-container-high border-none rounded-2xl p-5 text-xl font-black focus:ring-2 focus:ring-primary/30 focus:bg-white transition-all outline-none"
              />
              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-on-surface-variant font-black text-sm">kg</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-bold text-on-surface-variant px-1">Primary Health Goal</label>
          <div className="space-y-4">
            <GoalCard 
              active={goal === 'muscle-gain'} 
              onClick={() => setGoal('muscle-gain')}
              icon={<Dumbbell className="text-primary" />}
              title="Muscle Gain"
              description="Focus on strength and hypertrophy"
            />
            <GoalCard 
              active={goal === 'fat-loss'} 
              onClick={() => setGoal('fat-loss')}
              icon={<Droplets className="text-primary" />}
              title="Fat Loss"
              description="Sustainable weight reduction strategy"
              recommended
            />
            <GoalCard 
              active={goal === 'maintenance'} 
              onClick={() => setGoal('maintenance')}
              icon={<Scale className="text-trust-blue" />}
              title="Maintenance"
              description="Optimizing current health and energy"
            />
          </div>
        </div>
      </section>

      <footer className="fixed bottom-0 left-0 w-full max-w-md glass-card p-6 flex items-center justify-between z-50 border-t border-outline-variant/10">
        <div className="hidden sm:block">
          <p className="text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">Privacy First</p>
          <p className="text-[8px] text-on-surface-variant/60">Your data is encrypted and local.</p>
        </div>
        <button 
          onClick={onNext}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-primary text-white px-10 py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all"
        >
          <span>Next</span>
          <ArrowRight size={20} />
        </button>
      </footer>
    </div>
  );
}

function GoalCard({ active, onClick, icon, title, description, recommended }: { active: boolean, onClick: () => void, icon: React.ReactNode, title: string, description: string, recommended?: boolean }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center p-6 rounded-2xl border-2 transition-all relative overflow-hidden text-left ${
        active ? 'border-primary bg-white shadow-md' : 'border-transparent bg-surface-container-lowest hover:border-primary/20'
      }`}
    >
      {recommended && (
        <div className="absolute top-0 right-0 bg-primary px-3 py-1 rounded-bl-xl text-[10px] text-white font-bold uppercase tracking-widest">
          Recommended
        </div>
      )}
      <div className={`h-14 w-14 rounded-full flex items-center justify-center mr-5 shrink-0 ${active ? 'bg-primary/10' : 'bg-surface-container-high'}`}>
        {icon}
      </div>
      <div className="flex-grow">
        <h3 className="font-bold text-on-surface">{title}</h3>
        <p className="text-sm text-on-surface-variant">{description}</p>
      </div>
      <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-colors ${active ? 'border-primary' : 'border-outline-variant'}`}>
        {active && <div className="h-3 w-3 rounded-full bg-primary" />}
      </div>
    </button>
  );
}
