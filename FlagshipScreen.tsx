import React from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export function FlagshipScreen() {
  return (
    <div className="relative pb-24">
       {/* Hero Section */}
       <section className="px-6 lg:px-16 py-12 lg:py-24 border-b border-slate-200 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 blueprint-hash pointer-events-none"></div>
        <div className="max-w-4xl relative z-10">
          <p className="font-label-caps text-secondary mb-4 tracking-[0.3em]">DIVISION_04 // FLAGSHIP_DEVELOPMENT</p>
          <h1 className="font-display-xl text-primary mb-6 uppercase">Emaar <br/>Facade Solutions</h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            A vanguard of industrial masonry and structural engineering. Our flagship division specializes in the fabrication and deployment of next-generation facade systems, integrating Ultra-High Performance Concrete (UHPC) with intelligent responsive technologies for the MENA region's most ambitious skylines.
          </p>
          <div className="mt-12 flex gap-8">
            <div className="border-l-2 border-secondary pl-6">
              <span className="block font-technical-data text-outline mb-1">REF_CODE</span>
              <span className="font-label-caps text-primary">EMAAR-FAC-2024-X</span>
            </div>
            <div className="border-l-2 border-secondary pl-6">
              <span className="block font-technical-data text-outline mb-1">MATERIAL_BASE</span>
              <span className="font-label-caps text-primary">UHPC-GFRC_MATRIX</span>
            </div>
          </div>
        </div>
      </section>

      {/* UHPC Premium Integration Section */}
      <section className="mx-6 lg:mx-16 my-16 bg-primary-container text-white p-8 lg:p-16 relative overflow-hidden crosshair-corner">
        <div className="absolute inset-0 opacity-10 blueprint-hash pointer-events-none"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <span className="inline-block px-3 py-1 border border-secondary-container/50 text-secondary-container font-technical-data text-[10px] mb-6 tracking-widest uppercase bg-white/5">CORE_TECHNOLOGY_UNIT</span>
            <h2 className="font-display-xl tracking-tight uppercase mb-6 drop-shadow-sm">UHPC Premium Integration</h2>
            <p className="font-body-lg text-on-primary-container mb-10 leading-relaxed max-w-lg">
              Ultra-High Performance Concrete is not just a material; it's a structural evolution. We integrate UHPC as the ultimate skeleton for high-scale developments, allowing for thinner profiles, larger spans, and unprecedented architectural freedom.
            </p>
            
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-secondary-container mt-1" />
                <div>
                  <h4 className="font-label-caps text-white mb-2 text-sm">Non-Porous Matrix</h4>
                  <p className="text-on-primary-container font-technical-data">Eliminates water ingress and chloride penetration for coastal endurance.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-secondary-container mt-1" />
                <div>
                  <h4 className="font-label-caps text-white mb-2 text-sm">Ductile Behavior</h4>
                  <p className="text-on-primary-container font-technical-data">Metallic and synthetic fiber reinforcement for energy dissipation.</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="relative border border-secondary-container/30 p-2 bg-black/20">
            <div className="relative aspect-square overflow-hidden bg-white/5">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbBlTAFpqwhbSWDgo_nWC2-loGvS121UqsiEeY_ChovGjvW2UyOI_C6gzJwsLXDD6FfRHpWyuLMOtWUSXHz7UOHd_2h93OzS6xtbLychGuGU0OlQLk9mp_-0DsDnoSAdF_RgheRelk5_dMY6Y9Tk6qiMGQ8e994gm4wNq-SPHf30pH06njyzSfWW59npGgwbSLK-RFUbDzWeiXjaPg88_w_mgDw_cj9yU_3VXKVCS6foL-G4S8cXnu5fk6SL3EkrSm88AXKA0acw" 
                alt="UHPC Cross Section Blueprint"
                className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-primary-container/20 mix-blend-multiply"></div>
              
              {/* Annotation */}
              <div className="absolute top-4 left-4 bg-secondary-container text-primary px-4 py-2 font-technical-data text-[10px] font-bold z-20">
                CROSS_SECTION_V4.0
              </div>
              
              {/* Leader Line */}
              <div className="absolute top-1/2 left-[30%] hidden md:block">
                <div className="w-3 h-3 bg-secondary-container rounded-full border-2 border-white relative z-20 shadow-[0_0_15px_rgba(57,184,253,0.5)]"></div>
                <div className="leader-line w-32 -mt-1 ml-1" style={{ transform: 'rotate(-30deg)' }}></div>
                <div className="absolute -top-[60px] -right-[140px] font-technical-data text-[10px] text-secondary-container whitespace-nowrap bg-black/50 px-2 py-1 backdrop-blur-sm border border-white/10">
                    FIBER_MESH_LATRICE
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Metrics Row */}
      <section className="bg-white border-y border-slate-200 py-20 px-6 lg:px-16 mx-6 lg:mx-16 mb-24 crosshair-corner">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <div className="text-center group cursor-default pt-8 md:pt-0">
            <p className="font-display-xl text-primary mb-4 transition-transform group-hover:scale-105">40%</p>
            <p className="font-label-caps text-secondary tracking-[0.2em]">LIGHTER</p>
            <div className="h-1 bg-slate-100 mt-6 mx-auto w-16 group-hover:w-full transition-all duration-700">
                <div className="h-full bg-secondary w-0 group-hover:w-full transition-all duration-1000 delay-100"></div>
            </div>
          </div>
          <div className="text-center group cursor-default pt-8 md:pt-0">
            <p className="font-display-xl text-primary mb-4 transition-transform group-hover:scale-105">4X</p>
            <p className="font-label-caps text-secondary tracking-[0.2em]">STRONGER</p>
            <div className="h-1 bg-slate-100 mt-6 mx-auto w-16 group-hover:w-full transition-all duration-700">
                <div className="h-full bg-secondary w-0 group-hover:w-full transition-all duration-1000 delay-100"></div>
            </div>
          </div>
          <div className="text-center group cursor-default pt-8 md:pt-0">
            <p className="font-display-xl text-primary mb-4 transition-transform group-hover:scale-105">50+</p>
            <p className="font-label-caps text-secondary tracking-[0.2em]">YEAR DURABILITY</p>
            <div className="h-1 bg-slate-100 mt-6 mx-auto w-16 group-hover:w-full transition-all duration-700">
                <div className="h-full bg-secondary w-0 group-hover:w-full transition-all duration-1000 delay-100"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer minimal */}
      <footer className="w-full flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50 border-t border-slate-200 p-8">
        <div className="text-primary font-bold font-display text-lg uppercase tracking-widest">
            EMAAR MADINA INDUSTRIES
        </div>
        <div className="flex gap-8">
          <span className="font-label-caps text-[10px] text-outline hover:text-primary transition-colors cursor-pointer">PRIVACY_PROTOCOLS</span>
          <span className="font-label-caps text-[10px] text-outline hover:text-primary transition-colors cursor-pointer">ENGINEERING_STANDARDS</span>
        </div>
      </footer>
    </div>
  );
}
