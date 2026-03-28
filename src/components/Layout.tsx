import React, { useState, useEffect } from 'react';
import { 
  Home, 
  UtensilsCrossed, 
  ScanBarcode, 
  TrendingUp, 
  Settings,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: Screen;
  setScreen: (screen: Screen) => void;
  showNav?: boolean;
}

const NAV_ITEMS = [
  { id: 'home', icon: <Home size={22} />, label: 'Home' },
  { id: 'diet', icon: <UtensilsCrossed size={22} />, label: 'Diet' },
  { id: 'chat', icon: <Sparkles size={22} />, label: 'AI Chat' },
  { id: 'scan', icon: <ScanBarcode size={22} />, label: 'Scan' },
  { id: 'progress', icon: <TrendingUp size={22} />, label: 'Progress' },
];

export default function Layout({ children, currentScreen, setScreen, showNav = true }: LayoutProps) {
  const activeIndex = NAV_ITEMS.findIndex(item => item.id === currentScreen);

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-white relative overflow-x-hidden">
      {/* Top Bar */}
      {showNav && (
        <header className="fixed top-0 w-full max-w-md z-50 bg-nav-bg h-16 flex justify-between items-center px-6 shadow-sm border-b border-primary/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
              <img 
                src="https://picsum.photos/seed/user/100/100" 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-on-surface-variant tracking-wider uppercase">Good Morning</span>
              <span className="font-headline font-bold text-lg tracking-tight text-primary">Macro Mind</span>
            </div>
          </div>
          <button className="p-2 text-on-surface-variant hover:bg-primary/10 rounded-full transition-colors">
            <Settings size={20} />
          </button>
        </header>
      )}

      <main className={`flex-grow ${showNav ? 'pt-20 pb-28' : ''}`}>
        {children}
      </main>

      {/* Bottom Nav */}
      {showNav && (
        <div className="fixed bottom-0 w-full max-w-md z-50 px-4 pb-6">
          <nav className="relative h-16 bg-nav-bg rounded-[32px] flex justify-around items-center shadow-lg border border-primary/10">
            {/* Animated Indicator Circle */}
            <motion.div 
              className="absolute -top-6 w-14 h-14 bg-primary rounded-full border-[6px] border-white shadow-lg flex items-center justify-center z-10"
              initial={false}
              animate={{
                x: `${(activeIndex - 2) * 68}px`, // Adjust based on 5 items
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="text-white">
                {NAV_ITEMS[activeIndex]?.icon}
              </div>
            </motion.div>

            {/* Nav Items */}
            {NAV_ITEMS.map((item, index) => (
              <button 
                key={item.id}
                onClick={() => setScreen(item.id as Screen)}
                className="relative flex flex-col items-center justify-center w-14 h-full z-20"
              >
                <div className={`transition-all duration-300 ${
                  currentScreen === item.id 
                    ? 'opacity-0 -translate-y-4' 
                    : 'text-on-surface-variant/40 hover:text-on-surface-variant/70'
                }`}>
                  {item.icon}
                </div>
                {currentScreen !== item.id && (
                  <span className="text-[7px] font-bold uppercase tracking-widest text-on-surface-variant/40 mt-1">
                    {item.label}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
