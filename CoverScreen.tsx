import React from 'react';
import { ScreenId } from '../App';
import { ArrowRight, Download } from 'lucide-react';

interface CoverScreenProps {
  onNavigate: (id: ScreenId) => void;
}

export function CoverScreen({ onNavigate }: CoverScreenProps) {
  return (
    <div className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center overflow-hidden">
      {/* Large Background Image Section */}
      <div className="absolute inset-0 z-10 m-4 lg:m-12 border border-slate-200">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDk6pz8He2g9A_FIrRAZodN0XSwOeTD4fE28AhVJHcj2_y67O6bQb4Bvhdrfbiyv_OaTcOJ3PibLyYRWjp3O94dNxJk-_ssQaLrR-X5rjJkGWzTpA6g_x2bVbAQpJTtAWfEmeMhvDxa1GLAQg0qZH2AIw1ZWFculw1CC9R6y072DBkAquzvIfCeULsuMTWvum5pL2GuyDD2JpxZWNqO6_AucMpTO7XqaeyAj7H8L6Kbmje9TrbEZScwIvJCU3hlR33e6oToXGOsDg" 
          alt="Facade Architecture"
          className="w-full h-full object-cover filter saturate-[0.8] contrast-[1.1]"
        />
        {/* Navy Tint Overlay */}
        <div className="absolute inset-0 bg-primary-container/40 mix-blend-multiply"></div>
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-12 gap-6 items-center">
        {/* Left Side Technical Vertical Text */}
        <div className="hidden lg:block col-span-1 self-end pb-24 h-full">
            <div className="rotate-[-90deg] origin-left whitespace-nowrap">
                <span className="font-label-caps text-[10px] text-white/50 tracking-[0.3em]">VERSION 2024.4.1 // STRUCTURAL UNIT</span>
            </div>
        </div>

        {/* Central Content */}
        <div className="col-span-12 lg:col-span-10 flex flex-col items-center lg:items-start text-center lg:text-left bg-white/10 backdrop-blur-md p-8 lg:p-16 border border-white/20 shadow-2xl">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-px bg-secondary-container"></div>
            <span className="font-label-caps text-secondary-container uppercase tracking-[0.2em] text-[10px]">Division: UHPC Structural Systems</span>
          </div>
          
          <h1 className="font-display-xl text-white mb-2 leading-none uppercase drop-shadow-lg">
            Innovate.<br/>
            Inspire.<br/>
            <span className="text-black bg-[#E5E5E5] px-2 mt-2 inline-block">Elevate.</span>
          </h1>
          
          <p className="font-headline-md text-white/90 mt-8 max-w-xl font-light">
            Advanced Materials. Smarter Futures.
          </p>
          
          <div className="mt-12 flex flex-wrap gap-4 justify-center lg:justify-start">
            <button 
              onClick={() => onNavigate('tech')}
              className="bg-primary-container text-white font-label-caps py-4 px-10 tracking-widest hover:bg-secondary transition-colors crosshair-corner group flex items-center gap-2"
            >
              EXPLORE SOLUTIONS
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              className="border border-white/50 text-white backdrop-blur-sm font-label-caps py-4 px-10 tracking-widest hover:bg-white/10 transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              TECHNICAL SPECS
            </button>
          </div>
        </div>

        {/* Right Corner metadata */}
        <div className="hidden lg:flex col-span-1 flex-col justify-end text-right h-full pb-24 space-y-6">
           <div className="bg-primary-container/80 backdrop-blur-sm border border-white/10 p-4 inline-block">
             <span className="block font-technical-data text-[10px] font-bold text-secondary-container">AZ-781</span>
             <span className="block font-technical-data text-[10px] text-white">OPTIMAL LOAD</span>
           </div>
        </div>
      </div>
      
      {/* Bottom Footer Overlay */}
      <footer className="absolute bottom-4 left-6 right-6 lg:left-12 lg:right-12 z-20 flex justify-between items-center bg-white/80 backdrop-blur-md px-6 py-4 border border-slate-200">
        <span className="font-label-caps text-[10px] text-outline">© 2024 EMAAR FACADE SOLUTIONS</span>
        <div className="hidden md:flex gap-8">
          <span className="font-label-caps text-[10px] text-outline hover:text-primary cursor-pointer transition-colors">Documentation</span>
          <span className="font-label-caps text-[10px] text-outline hover:text-primary cursor-pointer transition-colors">CAD Library</span>
        </div>
      </footer>
    </div>
  );
}
