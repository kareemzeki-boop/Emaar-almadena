import React from 'react';
import { ArrowRight, Leaf, Waves, Hexagon, Zap, Shield, Sun } from 'lucide-react';

export function PillarsScreen() {
  return (
    <div className="px-6 lg:px-12 py-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end border-b-2 border-primary pb-6 mb-12">
        <div>
          <span className="font-label-caps text-secondary uppercase tracking-[0.2em] mb-2 block">STRATEGIC FRAMEWORK</span>
          <h2 className="font-display-xl text-primary leading-none uppercase">7 INNOVATION PILLARS</h2>
        </div>
        <div className="hidden md:block text-right">
          <span className="font-technical-data text-outline">LAT: 25.1972° N</span><br/>
          <span className="font-technical-data text-outline">LONG: 55.2744° E</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <PillarCard 
          refId="001-GFRC" 
          icon={<Waves className="w-8 h-8 text-secondary-container" />} 
          title="Smart GFRC (IoT)" 
          desc="Connected facade monitoring system utilizing embedded sensors for real-time structural health and environmental telemetry."
          category="CONNECTED INFRASTRUCTURE" 
        />
        <PillarCard 
          refId="002-PARA" 
          icon={<Hexagon className="w-8 h-8 text-secondary-container" />} 
          title="3D Parametric" 
          desc="Advanced geometric complexity achieved through algorithmic design and precision robotic fabrication workflows."
          category="COMPUTATIONAL DESIGN" 
        />
        <PillarCard 
          refId="003-BIOH" 
          icon={<Leaf className="w-8 h-8 text-secondary-container" />} 
          title="BioHybrid" 
          desc="Sustainable biological integration within structural panels to support urban biodiversity and natural thermal regulation."
          category="REGENERATIVE SYSTEMS" 
          className="md:col-span-2 lg:col-span-1"
        />

        <div className="lg:col-span-2 relative border border-slate-200 bg-slate-900 overflow-hidden min-h-[400px]">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbLrlJCoAVDQyrKxHsz5YCVMAiVoYBXpIgVFHb0Sm40LcuvtGwhO_gexBo00kr2fgCmf9cEqfuzww7STM2dR8MDv6CzGbt9L_khAklCCK6dQFfzIQWqiEWt6n_Dr7g0Tj96Vi4ZJ_LAKUHCuCAbHtun26lKNZvT8gzm5PpWC7AGhYtXWDqV35v5XOO3j0TiEGOKhpS9UfZbT6MwUVnFh_--7EiijQyGHU0td69uvIYJaAasQ4H00mzzh4x1_YMMlWiqWDwrneI3g" 
            alt="UHPC Matrix" 
            className="w-full h-full object-cover opacity-50" 
          />
          <div className="absolute inset-0 p-12 flex flex-col justify-end">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-secondary-container"></div>
              <span className="font-label-caps text-secondary-container">CORE TECHNOLOGY PREVIEW</span>
            </div>
            <h4 className="font-display-xl text-white uppercase mb-2">UHPC STRUCTURAL MATRIX</h4>
            <p className="text-slate-300 max-w-xl font-body-lg">Engineering the limits of possibility with material science that transcends traditional construction boundaries.</p>
          </div>
        </div>

        <PillarCard 
          refId="004-NANO" 
          icon={<Shield className="w-8 h-8 text-secondary-container" />} 
          title="Nano-Reinforced" 
          desc="Atomic level durability enhancements through carbon nanotube infusion, doubling tensile strength while reducing weight."
          category="MATERIAL SCIENCE" 
        />
        <PillarCard 
          refId="005-PHOTO" 
          icon={<Sun className="w-8 h-8 text-secondary-container" />} 
          title="Photocatalytic" 
          desc="Self-cleaning air purification coatings that neutralize pollutants upon UV contact, maintaining facade pristine aesthetics."
          category="ACTIVE PURIFICATION" 
        />
        <PillarCard 
          refId="006-VELO" 
          icon={<Zap className="w-8 h-8 text-secondary-container" />} 
          title="Veloce LTGRC" 
          desc="Lightweight rapid installation panels designed for high-speed skyscraper envelope deployment without heavy machinery."
          category="LOGISTICAL EFFICIENCY" 
        />
        <PillarCard 
          refId="007-KINE" 
          icon={<Activity className="w-8 h-8 text-secondary-container" />} 
          title="Kinetic Facades" 
          desc="Responsive dynamic surfaces that physically adjust to solar orientation, maximizing energy efficiency and occupant comfort."
          category="DYNAMIC SHIELDING" 
        />
      </div>

      <section className="mt-20 border-t-4 border-slate-900 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="font-headline-lg text-primary uppercase leading-tight">TECHNICAL VALIDATION FRAMEWORK</h3>
            <p className="text-body-lg text-on-surface-variant">Every pillar is underpinned by rigorous laboratory testing and computational simulation to ensure 100-year structural longevity in extreme climates.</p>
            <div className="flex flex-col gap-4">
              <Checklist num="01" text="Seismic Performance Testing" />
              <Checklist num="02" text="Thermal Bridge Optimization" />
              <Checklist num="03" text="Acoustic Attenuation Metrics" />
            </div>
            <button className="px-8 py-4 bg-slate-900 text-white font-label-caps uppercase tracking-widest hover:bg-secondary-container cursor-pointer transition-colors mt-4">
              DOWNLOAD FULL SPECIFICATIONS
            </button>
          </div>
          <div className="relative aspect-video bg-slate-100 border border-slate-200 p-4">
            <div className="absolute top-8 left-8 z-10">
              <div className="w-3 h-3 bg-secondary-container rounded-full mb-1"></div>
              <div className="leader-line w-24"></div>
              <div className="bg-white border border-slate-200 px-3 py-1 font-label-caps text-[10px] whitespace-nowrap inline-block mt-4">NODE-STRESS-ANALYSIS</div>
            </div>
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQ6SiKNJjSEiZt7aA67NkatMn3rLVKWVZ4YMlLr8j8LOw0284DgTxARU_76oVDBYZKhWq9sKigC3Zu2ADk0EWwMtHZO82OCC_zEq7IfQ4rBK9JsgDfSV-0wo3E1g0CuLnCIIKqNZnqNtqsm4pZvcXkRj1eczK4Kv3nKZ5NcSyS-SStwrCzu1fn5S6M4AWdTqEpCOLA0GzH46_HgRoKtzbgOi6MvV6WSda_AdQ_aynaXEktErzZSUgi0zBMOKn9dySQLyLo0DAm1w" 
              alt="Node stress analysis" 
              className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply" 
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function PillarCard({ refId, icon, title, desc, category, className = '' }: any) {
  return (
    <div className={`relative p-8 border border-slate-200 bg-white group crosshair-corner flex flex-col justify-between ${className}`}>
      <div className="absolute top-4 right-4 font-technical-data text-[10px] text-slate-400">REF: {refId}</div>
      <div>
        <div className="mb-6 bg-slate-50 p-4 inline-block border border-slate-100">
          {icon}
        </div>
        <h3 className="font-headline-md text-primary mb-3 uppercase">{title}</h3>
        <p className="text-body-md text-on-surface-variant leading-relaxed">{desc}</p>
      </div>
      <div className="mt-8 border-t border-slate-100 pt-4 flex justify-between items-center group-hover:border-secondary-container transition-colors">
        <span className="font-label-caps text-[10px] text-secondary">{category}</span>
        <ArrowRight className="w-4 h-4 text-outline group-hover:translate-x-1 group-hover:text-secondary-container transition-all" />
      </div>
    </div>
  );
}

function Checklist({ num, text }: { num: string; text: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="w-8 h-8 rounded-full border-2 border-secondary-container flex items-center justify-center font-bold text-secondary-container text-xs">
        {num}
      </span>
      <span className="font-label-caps uppercase text-sm">{text}</span>
    </div>
  );
}
