import React from 'react';
import { Target, CheckCircle } from 'lucide-react';

export function ProductsScreen() {
  return (
    <div className="relative">
      <section className="relative min-h-[40vh] flex flex-col justify-center px-6 lg:px-16 overflow-hidden border-b border-slate-200 pt-8 pb-16">
        <div className="max-w-4xl z-10">
          <span className="font-label-caps text-secondary uppercase tracking-widest mb-4 block">Emaar Al Madina Industries</span>
          <h2 className="font-display-xl text-primary leading-tight mb-6">STANDARD <br/>PRODUCTS</h2>
          <p className="font-body-lg text-on-surface-variant max-w-2xl border-l-4 border-primary pl-6 py-2">
            Engineered for architectural permanence. Our standard product range leverages advanced material science in GFRP, GFRC, and GRG to provide industry-leading structural performance and aesthetic precision.
          </p>
          <div className="mt-12 flex gap-8">
            <div className="flex items-center gap-3 bg-white px-4 py-2 border border-slate-200">
              <Target className="w-4 h-4 text-secondary-container" />
              <span className="font-technical-data text-[10px] uppercase tracking-tighter">ISO 9001 CERTIFIED</span>
            </div>
            <div className="flex items-center gap-3 bg-white px-4 py-2 border border-slate-200">
              <CheckCircle className="w-4 h-4 text-secondary-container" />
              <span className="font-technical-data text-[10px] uppercase tracking-tighter">ASTM COMPLIANT</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 lg:px-16 py-16 space-y-32">
        {/* GFRP */}
        <section className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <span className="font-label-caps text-secondary mb-2 block">CATEGORY 01</span>
            <h3 className="font-headline-lg text-primary mb-6">GFRP</h3>
            <p className="font-label-caps text-on-surface-variant mb-6">GLASS FIBER REINFORCED POLYMER</p>
            <p className="font-body-md text-on-surface-variant mb-8">
              The ultimate solution for lightweight structural versatility. Our GFRP components offer an exceptional strength-to-weight ratio, making them ideal for complex architectural geometries and large-scale facade panels where weight reduction is critical.
            </p>
            
            <div className="border border-slate-200 p-6 bg-white relative crosshair-corner">
              <span className="absolute top-2 right-2 font-technical-data text-[10px] text-slate-400">REF: 001-GFRP</span>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-label-caps text-[10px] text-slate-500 uppercase mb-1">FIRE SAFETY</p>
                  <p className="font-headline-md text-primary">CLASS A</p>
                </div>
                <div>
                  <p className="font-label-caps text-[10px] text-slate-500 uppercase mb-1">DURABILITY</p>
                  <p className="font-headline-md text-primary">50+ YEARS</p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="font-technical-data text-xs text-secondary-container">ASTM D635 COMPLIANT</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 relative group p-2 border border-slate-200">
            <div className="aspect-video bg-slate-200 overflow-hidden relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpWWXcQ7H5APVlJpEhqtuLPV5T9DkGo9p24s_T_lhQLOEsL8f8pZz0UV77QkQj1AXDYamMtlo_sU2YJiuYZfKLRCWEpOJWu3K88_rWGZj0odaaXpOltn6Fu2uMKR6GepMq2EYQi0VIb9quKEmOz8kQKPqJlUghKuCBivSsoOeehysLK0Ipt8t8HdNmKozNblj72y5Tb1N6JVFITpQRg55Xi-SIBKHM-6rkKEq6gdgL_SeLDO1mx5SR23SnUIUwBGyM05kxLBHhvw" 
                alt="GFRP detail" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-primary-container/20 group-hover:opacity-0 transition-opacity"></div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-primary text-white px-6 py-3 font-label-caps text-[10px] tracking-widest hidden md:block border border-white/20">
              STRUCTURAL CORE ANALYSIS // v2.0
            </div>
          </div>
        </section>

        {/* GFRC */}
        <section className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 relative group p-2 border border-slate-200">
            <div className="aspect-video bg-slate-200 overflow-hidden relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwpHTQe5H7SZffBYWG5cyxAIF7iU5EHr5veXItho9jE8-z2XlHWcwZSR2FmkT9TFjCQJLT8g0G26de0eF_c7HB5sCPcthGsZW0TAj7VbLc0ArluWRyo_324pN7HCnDSKQPjDSUf2reSkEEAtGWzvdHnjCoTxNBNRRHVjWy-v8m6KASGKupEeM8kY3c4EbV_EGQ4qzqiaSR8YhyjqefLjL_Cmy4hS7dOaFM-aa506eU5swN-jRVA2K5qhtLgLdHUwahFxzPJHtLBQ" 
                alt="GFRC detail" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-primary-container/20 group-hover:opacity-0 transition-opacity"></div>
            </div>
            <div className="absolute -top-4 -right-4 bg-secondary-container text-primary px-6 py-3 font-label-caps text-[10px] tracking-widest hidden md:block">
              WEATHER RESISTANCE INDEX: 100
            </div>
          </div>
          <div className="lg:col-span-5">
            <span className="font-label-caps text-secondary mb-2 block">CATEGORY 02</span>
            <h3 className="font-headline-lg text-primary mb-6">GFRC</h3>
            <p className="font-label-caps text-on-surface-variant mb-6">GLASS FIBER REINFORCED CONCRETE</p>
            <p className="font-body-md text-on-surface-variant mb-8">
              The perfect balance of raw concrete aesthetics and high-performance durability. Our GFRC is engineered to withstand extreme weather conditions while maintaining the authentic texture and monolithic feel of traditional precast concrete at a fraction of the weight.
            </p>
            <div className="border border-slate-200 p-6 bg-white relative crosshair-corner">
              <span className="absolute top-2 right-2 font-technical-data text-[10px] text-slate-400">REF: 002-GFRC</span>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-label-caps text-[10px] text-slate-500 uppercase mb-1">FIRE SAFETY</p>
                  <p className="font-headline-md text-primary">CLASS A1</p>
                </div>
                <div>
                  <p className="font-label-caps text-[10px] text-slate-500 uppercase mb-1">DURABILITY</p>
                  <p className="font-headline-md text-primary">60+ YEARS</p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="font-technical-data text-xs text-secondary-container">ZERO FLAME SPREAD</span>
              </div>
            </div>
          </div>
        </section>

        {/* GRG */}
        <section className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <span className="font-label-caps text-secondary mb-2 block">CATEGORY 03</span>
            <h3 className="font-headline-lg text-primary mb-6">GRG</h3>
            <p className="font-label-caps text-on-surface-variant mb-6">GLASS FIBER REINFORCED GYPSUM</p>
            <p className="font-body-md text-on-surface-variant mb-8">
              Precision-molded for seamless interior masterpieces. GRG provides a high-density, flame-retardant solution for ceilings, columns, and intricate wall panels. Its smooth finish allows for flawless integration with contemporary interior lighting systems.
            </p>
            <div className="border border-slate-200 p-6 bg-white relative crosshair-corner">
              <span className="absolute top-2 right-2 font-technical-data text-[10px] text-slate-400">REF: 003-GRG</span>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-label-caps text-[10px] text-slate-500 uppercase mb-1">FIRE SAFETY</p>
                  <p className="font-headline-md text-primary">NON-COMBUST</p>
                </div>
                <div>
                  <p className="font-label-caps text-[10px] text-slate-500 uppercase mb-1">FINISH</p>
                  <p className="font-headline-md text-primary">LEVEL 5</p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="font-technical-data text-xs text-secondary-container">PRECISION MOLDED</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 relative group p-2 border border-slate-200">
            <div className="aspect-video bg-slate-200 overflow-hidden relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3HKdjhx5ESdMPE8aDYK5DweKmO3R-p8aitSVR2gDSTcIOqCM-Lq4UyNh5Z7qgzG75fS__-oNEapjoPdUDXbNckANRzYdl2zroAFxGoDSk6TLy3JhrRbMVCx2iUvgJZTDWngGI3t9ArCIXhCYm17cBfkcXnXH7g8diISkWXo85ZlTtUp1GyML2oXpawbceJZa03L_qKlgBGbQBEEEvOzIQle39gGr1t7pDv2wYQHA_zv8ubAfZNyx4j-rq07S2rRAY5umhcnogQw" 
                alt="GRG interior detail" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
              />
               <div className="absolute inset-0 bg-primary-container/10 group-hover:opacity-0 transition-opacity"></div>
            </div>
            <div className="absolute bottom-6 right-6 flex flex-col items-end gap-2 z-10">
              <div className="w-16 h-[1px] bg-secondary-container"></div>
              <span className="font-technical-data text-[9px] text-primary bg-white/90 backdrop-blur-sm px-3 py-1 border border-slate-200 shadow-md">DETAIL A-104: SEAMLESS JUNCTION</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
