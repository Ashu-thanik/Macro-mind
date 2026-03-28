import React from 'react';
import { Camera, Flashlight, History, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Scan() {
  return (
    <div className="h-screen w-full relative overflow-hidden bg-black">
      {/* Camera Viewport */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/salad/800/1200" 
          alt="Camera View" 
          className="w-full h-full object-cover brightness-75"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </div>

      {/* Scanning Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <div className="relative w-80 h-80 md:w-96 md:h-96">
          {/* Scan Frame Corners */}
          <div className="absolute inset-0 border-2 border-primary/40 rounded-[3rem]" />
          <div className="absolute inset-0 border-primary rounded-[3rem] border-t-4 border-l-4 w-12 h-12" />
          <div className="absolute top-0 right-0 border-primary rounded-[3rem] border-t-4 border-r-4 w-12 h-12" />
          <div className="absolute bottom-0 left-0 border-primary rounded-[3rem] border-b-4 border-l-4 w-12 h-12" />
          <div className="absolute bottom-0 right-0 border-primary rounded-[3rem] border-b-4 border-r-4 w-12 h-12" />
          
          {/* Pulse Ring */}
          <motion.div 
            animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.8, 0.3, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-8 border border-primary/30 rounded-[2.5rem]"
          />

          {/* Analysis Overlay */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 w-64"
          >
            <div className="relative bg-white/40 backdrop-blur-2xl border border-white/30 rounded-[2rem] p-5 shadow-2xl">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="text-primary" size={16} />
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Analysis Complete</span>
              </div>
              <h3 className="text-on-surface font-extrabold text-lg mb-3">Grilled Chicken Salad</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <span className="text-on-surface-variant text-[10px] uppercase font-bold tracking-wider">Calories</span>
                  <span className="text-on-surface text-base font-extrabold">342 <small className="text-[10px] font-medium opacity-70">kcal</small></span>
                </div>
                <div className="flex flex-col">
                  <span className="text-on-surface-variant text-[10px] uppercase font-bold tracking-wider">Protein</span>
                  <span className="text-on-surface text-base font-extrabold">28 <small className="text-[10px] font-medium opacity-70">g</small></span>
                </div>
              </div>
              {/* Tooltip Arrow */}
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white/40 backdrop-blur-2xl rotate-45 border-r border-b border-white/30" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-32 left-0 w-full z-20 flex flex-col items-center gap-8">
        <p className="text-white text-xs font-semibold tracking-wide bg-white/10 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/20">
          Align food within the frame for analysis
        </p>
        <button className="group relative flex items-center gap-4 bg-primary text-white px-10 py-5 rounded-full shadow-xl active:scale-95 transition-all overflow-hidden">
          <Camera size={24} />
          <span className="font-bold text-lg tracking-tight">Capture and Log</span>
        </button>
      </div>

      {/* Side Controls */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-5 z-20">
        <ControlButton icon={<Flashlight size={24} />} />
        <button className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white font-bold text-sm">
          1.0x
        </button>
        <ControlButton icon={<History size={24} />} />
      </div>
    </div>
  );
}

function ControlButton({ icon }: { icon: React.ReactNode }) {
  return (
    <button className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all active:scale-90 shadow-xl">
      {icon}
    </button>
  );
}
