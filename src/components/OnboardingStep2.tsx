import React from 'react';
import { ArrowRight, Leaf, Egg, Utensils, Info } from 'lucide-react';
import { DietPreference } from '../types';
import { motion } from 'motion/react';

interface Props {
  diet: DietPreference;
  setDiet: (d: DietPreference) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function OnboardingStep2({ diet, setDiet, onNext, onBack }: Props) {
  return (
    <div className="px-6 pt-8 pb-24">
      <header className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <span className="text-primary font-headline font-extrabold tracking-tighter text-2xl">Macro Mind</span>
          <div className="text-on-surface-variant font-bold text-xs tracking-widest uppercase">Step 2 of 4</div>
        </div>
        <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
          <div className="h-full bg-primary w-1/2 rounded-full transition-all duration-700"></div>
        </div>
      </header>

      <section className="mt-6 mb-12">
        <h1 className="text-4xl font-black tracking-tight leading-[1.1] text-on-surface">What do you like to eat?</h1>
        <p className="mt-5 text-on-surface-variant text-lg leading-relaxed font-medium">
          Your choice helps us curate a personalized nutrition plan that matches your lifestyle and ethics.
        </p>
      </section>

      <section className="space-y-6 mb-12">
        <DietCard 
          active={diet === 'vegetarian'} 
          onClick={() => setDiet('vegetarian')}
          icon={<Leaf className="text-primary" />}
          title="Vegetarian"
          description="Plant-based meals including dairy. No meat or eggs."
        />
        <DietCard 
          active={diet === 'eggetarian'} 
          onClick={() => setDiet('eggetarian')}
          icon={<Egg className="text-primary" />}
          title="Eggetarian"
          description="Vegetarian diet supplemented with eggs. No meat."
        />
        <DietCard 
          active={diet === 'non-vegetarian'} 
          onClick={() => setDiet('non-vegetarian')}
          icon={<Utensils className="text-trust-blue" />}
          title="Non-Vegetarian"
          description="Includes all protein sources like chicken, fish, and meat."
        />
      </section>

      <section className="mb-12 p-6 bg-surface-container-low rounded-2xl flex items-start gap-4">
        <Info className="text-trust-blue shrink-0 mt-1" size={20} />
        <p className="text-sm text-on-surface-variant leading-snug">
          This preference will filter your <strong>Weekly Discovery</strong> feed and ensure all AI-generated recipes strictly follow your dietary boundaries.
        </p>
      </section>

      <footer className="fixed bottom-0 left-0 w-full max-w-md glass-card p-6 flex items-center gap-4 z-50 border-t border-outline-variant/10">
        <button 
          onClick={onBack}
          className="flex-1 h-16 flex items-center justify-center font-bold text-on-surface-variant hover:bg-surface-container-high rounded-full transition-all"
        >
          Back
        </button>
        <button 
          onClick={onNext}
          className="flex-[2] h-16 bg-primary text-white font-bold text-lg rounded-full shadow-lg shadow-primary/20 hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          Continue
          <ArrowRight size={20} />
        </button>
      </footer>
    </div>
  );
}

function DietCard({ active, onClick, icon, title, description }: { active: boolean, onClick: () => void, icon: React.ReactNode, title: string, description: string }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center p-6 rounded-2xl border-2 transition-all text-left gap-6 ${
        active ? 'border-primary bg-white shadow-md ring-4 ring-primary/5' : 'border-transparent bg-surface-container-lowest hover:border-primary/20'
      }`}
    >
      <div className={`w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${active ? 'bg-primary text-white' : 'bg-primary/10'}`}>
        <div className={active ? 'text-white' : ''}>
          {icon}
        </div>
      </div>
      <div className="flex-grow">
        <h3 className="font-bold text-xl text-on-surface">{title}</h3>
        <p className="text-on-surface-variant text-sm mt-1">{description}</p>
      </div>
      <div className={`ml-auto h-6 w-6 rounded-full border-2 flex items-center justify-center transition-colors ${active ? 'border-primary bg-primary' : 'border-outline-variant'}`}>
        {active && <div className="h-3 w-3 rounded-full bg-white" />}
      </div>
    </button>
  );
}
