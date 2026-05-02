import React from 'react';
import { Activity, Download } from 'lucide-react';

export function SpecsScreen() {
  return (
    <div className="px-6 lg:px-12 py-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12 border-b-2 border-primary pb-6">
        <div>
          <span className="font-label-caps text-secondary uppercase tracking-widest block mb-3">Technical Analysis 04.22</span>
          <h2 className="font-headline-lg text-primary uppercase">TECHNICAL SPECIFICATIONS</h2>
        </div>
        <div className="hidden lg:flex items-center gap-3">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
          </div>
          <span className="font-technical-data text-outline text-xs">LIVE STRUCTURAL DATA FEED</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <StatCard refId="01" title="STRUCTURAL MASS" value="40%" desc="Weight Reduction" detail="Optimization of material density through UHPC crystalline matrix engineering, significantly lowering dead-load requirements." progress="40%" status="COMPLETED" />
        <StatCard refId="02" title="YIELD CAPACITY" value="4x" desc="Tensile Strength" detail="Integrated steel fiber reinforcement allows for unprecedented ductile behavior and load-bearing capacity under extreme seismic stress." progress="75%" status="PEAK" />
        <StatCard refId="03" title="LIFE CYCLE" value="50+" desc="Year Durability" detail="Advanced surface treatment and low-porosity characteristics ensure resistance to carbonation, chloride ingress, and freeze-thaw cycles." progress="100%" status="MAX" />
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        <div className="lg:col-span-7 border border-slate-200 bg-white shadow-sm flex flex-col crosshair-corner">
          <div className="p-6 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
            <h4 className="font-label-caps text-primary uppercase">Comparative Material Analysis</h4>
            <Activity className="w-4 h-4 text-outline" />
          </div>
          <div className="p-8 flex-1 overflow-x-auto">
            <table className="w-full text-left min-w-[500px]">
              <thead>
                <tr>
                  <th className="pb-4 font-label-caps text-[10px] text-outline uppercase border-b border-slate-100">Property</th>
                  <th className="pb-4 font-label-caps text-[10px] text-outline uppercase border-b border-slate-100">Standard Conc.</th>
                  <th className="pb-4 font-label-caps text-[10px] text-secondary uppercase border-b border-slate-100">EMAAR UHPC</th>
                </tr>
              </thead>
              <tbody className="font-technical-data text-sm">
                <TableRow prop="Compressive Strength" val1="30-50 MPa" val2="150-200 MPa" />
                <TableRow prop="Water Absorption" val1="4.0 - 5.0 %" val2="< 1.0 %" />
                <TableRow prop="Elastic Modulus" val1="25-30 GPa" val2="50-60 GPa" />
                <TableRow prop="Chloride Ingress" val1="High Risk" val2="Impermeable" />
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 relative border border-slate-200 bg-primary-container p-2 group">
          <div className="relative h-full overflow-hidden">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBELrnayBWTxzQlZcFNXFlxZV1C9mG-ZW-v6QS28HtbdPIpwnJNu4gwZOBHS8RfgBJr25NcIjqIiiYsTYgcGvl_LTZgib-s14EUZOiI8-BD5TuLRPfeZKkj0iJZv06ygwypAvbDOjEHPqAI1Nhc6rckCo2ATFUbzMjKJmssmB8NPj99F5nzwwWo3v3dk7XaaIi0eQvoqunLST5Ot4Yb-BMQ27NuvXrdE9q1gOtuqPjjHSI44PnONF_3L16AvtF2r1yTEBk4daqNtg" 
              alt="Material detail" 
              className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" 
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-end pointer-events-none">
              <div className="bg-white/95 backdrop-blur-sm p-6 border-l-4 border-secondary shadow-lg pointer-events-auto transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
                <div className="font-label-caps text-[10px] bg-primary text-white inline-block px-2 py-1 mb-3">VISUAL SPECIFICATION : GRADE A1</div>
                <p className="font-headline-md text-primary mb-2">Material Integration</p>
                <p className="text-sm text-on-surface-variant font-body-md">Precision-cast UHPC panels installed on the Dubai Creek Harbour project, demonstrating zero-tolerance alignment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border border-slate-200 bg-white p-8 lg:p-12 crosshair-corner">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/3">
            <h4 className="font-headline-md text-primary mb-4 uppercase">Fabrication Workflow</h4>
            <p className="text-on-surface-variant text-sm mb-8">Real-time status of the material curing and testing phase for ongoing facade projects.</p>
            <button className="w-full py-4 bg-primary text-white font-label-caps uppercase tracking-widest text-xs hover:bg-secondary-container transition-all flex items-center justify-center gap-3">
              <Download className="w-4 h-4" /> Download Spec Sheet
            </button>
          </div>
          <div className="w-full lg:w-2/3 space-y-8">
            <ProgressBar label="PHASE 1: MOULD PREPARATION" pct="95%" />
            <ProgressBar label="PHASE 2: CASTING & VIBRATION" pct="60%" />
            <ProgressBar label="PHASE 3: THERMAL CURING" pct="24%" />
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ refId, title, value, desc, detail, progress, status }: any) {
  return (
    <div className="border border-slate-200 bg-white p-8 relative flex flex-col group crosshair-corner shadow-sm hover:border-secondary transition-colors">
      <span className="absolute top-4 right-4 font-technical-data text-[10px] text-outline">REF: {refId}</span>
      <div>
        <span className="font-label-caps text-secondary mb-3 block">{title}</span>
        <h3 className="font-display text-5xl font-bold text-primary drop-shadow-sm">{value}</h3>
        <p className="font-headline-md text-primary-container text-lg mt-1">{desc}</p>
      </div>
      <div className="mt-8 pt-6 border-t border-slate-100 flex-1 flex flex-col justify-end">
        <p className="text-sm text-outline-variant leading-relaxed mb-6">{detail}</p>
        <div className="flex items-center gap-3">
          <div className="h-1 flex-1 bg-slate-100 overflow-hidden">
            <div className="h-full bg-secondary transition-all duration-1000" style={{ width: progress }}></div>
          </div>
          <span className="text-[10px] font-bold text-secondary font-label-caps">{status}</span>
        </div>
      </div>
    </div>
  );
}

function TableRow({ prop, val1, val2 }: any) {
  return (
    <tr className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
      <td className="py-5 text-primary font-semibold uppercase">{prop}</td>
      <td className="py-5 text-outline-variant">{val1}</td>
      <td className="py-5 text-primary font-bold">{val2}</td>
    </tr>
  );
}

function ProgressBar({ label, pct }: any) {
  return (
    <div className="space-y-3 p-4 border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
      <div className="flex justify-between font-label-caps text-[10px] text-outline">
        <span className="text-primary">{label}</span>
        <span className="text-secondary-container">{pct} COMPLETE</span>
      </div>
      <div className="h-2 bg-slate-200 overflow-hidden">
        <div className="h-full diagonal-hash transition-all duration-1000" style={{ width: pct }}></div>
      </div>
    </div>
  );
}
