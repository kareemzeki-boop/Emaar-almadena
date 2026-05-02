import React from 'react';
import { Download, FileBox } from 'lucide-react';

export function TechnologyScreen() {
  return (
    <div className="px-6 lg:px-16 py-12 max-w-7xl mx-auto">
      <section className="grid grid-cols-12 gap-8 py-12 border-b border-slate-200">
        <div className="col-span-12 lg:col-span-7">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-px w-12 bg-secondary-container"></span>
            <span className="font-label-caps text-secondary-container">SYSTEM ANALYSIS v2.4</span>
          </div>
          
          <h1 className="font-display-xl text-primary mb-8 uppercase leading-none">
            UHPC <br/> TECHNOLOGY
          </h1>
          
          <p className="font-body-lg text-on-surface-variant max-w-2xl mb-12">
            Ultra-High Performance Concrete represents the pinnacle of structural facade engineering. Designed for high-scale developments, our proprietary UHPC matrix delivers unparalleled tensile strength, extreme durability, and the freedom to create complex geometric forms with minimal structural weight.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary-container text-white font-label-caps px-8 py-4 flex items-center gap-3 hover:bg-primary transition-all crosshair-corner">
              DOWNLOAD DATA SHEET
              <Download className="w-4 h-4 text-secondary-container" />
            </button>
            <button className="border border-slate-300 bg-white text-primary-container font-label-caps px-8 py-4 hover:border-primary transition-all flex items-center gap-3 crosshair-corner">
              <FileBox className="w-4 h-4" />
              CAD LIBRARY
            </button>
          </div>
        </div>
        
        <div className="col-span-12 lg:col-span-5 relative mt-12 lg:mt-0">
          <div className="aspect-square border border-slate-300 bg-white p-4 relative group crosshair-corner">
            <div className="absolute top-6 right-6 z-10 bg-white/90 backdrop-blur-sm px-2 py-1 border border-slate-200 text-[10px] font-technical-data text-outline">REF: 099-DETAIL-ISO</div>
            <img 
               src="https://lh3.googleusercontent.com/aida-public/AB6AXuC39Nb_1driD0dIWzgTHpyFBBH4QPTixuapqh62IRc0GkUSE9UgPH6hDsypxUn1jVmPjHIEN9Q71ig2ntbS7eMkQnAYUMPUhZB_6F8LcvielkBtLUMJSboobjaSpDWS8eNM0vbirk-_2HZ3AP6eHvCBC0tm7-zS6NzCIcJGevg9Ecie1cwRcQQUanjIN6j-S212rd7VOUL9YaMQjE0ZGJqTGI8HXV71uoCCF6Tgb2mOFibKnekvpBSQG99LQC22rJva4th5wckAtg" 
               alt="Technical UHPC Joint"
               className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
            />
            
            {/* Tech Annotations */}
            <div className="absolute top-1/4 -left-6 hidden lg:flex items-center">
              <div className="text-right mr-4 bg-white/90 p-2 border border-slate-200 backdrop-blur-sm">
                <span className="font-label-caps text-[10px] text-secondary block">JOINT ASSEMBLY</span>
                <span className="font-technical-data text-xs text-primary">Titanium Bolt-Fix</span>
              </div>
              <div className="w-12 h-px bg-secondary-container relative">
                <div className="absolute right-0 -top-1 w-2 h-2 rounded-full bg-secondary-container border border-white"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Row */}
      <section className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <MetricCard 
            id="01" 
            title="Structural Integrity" 
            desc="Compressive strength exceeding 150MPa, allowing for ultra-thin sections and reduced dead-load on primary structures."
            val="150" 
            unit="MPa" 
          />
          <MetricCard 
            id="02" 
            title="Ductility Index" 
            desc="Fiber-reinforced matrix provides pseudo-ductile behavior, eliminating brittle failure modes common in standard concrete."
            val="0.95" 
            unit="PSI+" 
          />
          <MetricCard 
            id="03" 
            title="Life Cycle" 
            desc="Extreme density prevents carbonation and chloride ingress, extending the functional life of the facade to 100+ years."
            val="100+" 
            unit="YEARS" 
          />
        </div>
      </section>

      {/* Hero Banner Section */}
      <section className="mt-8 border border-slate-200 bg-primary-container relative overflow-hidden">
        <div className="absolute inset-0 right-1/2 hidden md:block">
           <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlD3fYLB_kRq7jmwfoHUSR8WRWH8bQx6IJEiEnhBk2T5of1bjV9wGEe14p-nHk1lrwVeoHZ1UngeU1MDczngsV3vuugnoRqWHRvDBjT8wWCK3hPk0R9wPmmi3UwnmGPSWcHxgJ3Jxp30kuxoPF-x38IZ6Ha61T6dGvvdlLnN9jvGBNIBq5sbv3UCNicXGtgSNgfm7034ftWbvDFOImR_p0CjWtOGRK57KN8KbR6JoH7M8UhqhxxOc41e6W5Vy1LzherYdu1y1fQQ"
              className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
              alt="Construction Phase"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-primary-container"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 relative z-10 p-12 md:p-20">
           <div className="col-start-1 md:col-start-2">
             <h2 className="font-headline-lg text-white mb-6 uppercase">
               HIGH-SCALE <br/> DEVELOPMENT
             </h2>
             <p className="font-body-md text-white/70 mb-8 max-w-md">
               Deploying UHPC at scale requires precise engineering coordination. Our team provides end-to-end technical support from BIM modeling to on-site assembly supervision.
             </p>
             
             <div className="bg-primary/50 p-6 border border-white/10 backdrop-blur-md">
               <label className="font-label-caps text-[10px] text-secondary-container block mb-4">PROJECT REFERENCE NUMBER</label>
               <input 
                  type="text" 
                  placeholder="ARCH-ENG-XXXX" 
                  className="w-full bg-transparent border-0 border-b-2 border-slate-600 focus:border-secondary-container focus:ring-0 text-white font-technical-data px-0 pb-2 mb-6"
               />
               <button className="w-full bg-secondary-container text-primary font-label-caps py-4 hover:bg-white transition-colors">
                 REQUEST TECHNICAL AUDIT
               </button>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
}

function MetricCard({ id, title, desc, val, unit }: any) {
  return (
    <div className="border border-slate-200 bg-white p-8 relative crosshair-corner hover:border-secondary-container transition-colors duration-300">
      <div className="absolute top-4 right-6 font-technical-data text-[10px] text-outline">METRIC: {id}</div>
      <h3 className="font-headline-md text-primary mb-4">{title}</h3>
      <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">{desc}</p>
      <div className="flex items-baseline gap-2 mt-auto">
        <span className="text-5xl font-display font-bold text-primary tracking-tighter">{val}</span>
        <span className="font-label-caps text-secondary-container">{unit}</span>
      </div>
    </div>
  );
}
