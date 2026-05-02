import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Layers, Box, BarChart2, Folder, Check } from 'lucide-react';
import { CoverScreen } from './screens/CoverScreen';
import { TechnologyScreen } from './screens/TechnologyScreen';
import { SpecsScreen } from './screens/SpecsScreen';
import { PillarsScreen } from './screens/PillarsScreen';
import { ProductsScreen } from './screens/ProductsScreen';
import { FlagshipScreen } from './screens/FlagshipScreen';

export type ScreenId = 'cover' | 'tech' | 'specs' | 'pillars' | 'products' | 'flagship';

const NAVIGATION_ITEMS: { id: ScreenId; section: string; label: string; icon: React.ReactNode }[] = [
  { id: 'cover', section: 'GENERAL', label: 'Overview', icon: <Target className="w-4 h-4" /> },
  { id: 'flagship', section: 'SEC 1: THE FLAGSHIP', label: 'Emaar Facade Solutions', icon: <Check className="w-4 h-4" /> },
  { id: 'pillars', section: 'SEC 1: THE FLAGSHIP', label: '7 Innovation Pillars', icon: <Layers className="w-4 h-4" /> },
  { id: 'tech', section: 'SEC 2: DEVELOPMENTS', label: 'UHPC Technology', icon: <Box className="w-4 h-4" /> },
  { id: 'specs', section: 'SEC 2: DEVELOPMENTS', label: 'Technical Metrics', icon: <BarChart2 className="w-4 h-4" /> },
  { id: 'products', section: 'SEC 3: MANUFACTURING', label: 'Standard Products', icon: <Folder className="w-4 h-4" /> },
];

export default function App() {
  const [currentScreen, setCurrentScreen] = React.useState<ScreenId>('cover');

  return (
    <div className="font-sans text-gray-900 bg-background min-h-screen selection:bg-secondary-container selection:text-primary">
      {/* Global Grid Overlay */}
      <div className="fixed inset-0 grid-overlay opacity-30 pointer-events-none z-0"></div>

      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-white/90 backdrop-blur-sm border-b border-slate-200">
        <div 
          className="flex items-center gap-4 cursor-pointer" 
          onClick={() => setCurrentScreen('cover')}
        >
          <Box className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-bold font-display uppercase tracking-tighter text-primary">
            Emaar Facade Solutions
          </h1>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex gap-6">
            <button 
              onClick={() => setCurrentScreen('cover')}
              className={`font-label-caps text-xs transition-all ${currentScreen === 'cover' ? 'text-secondary border-b-2 border-secondary' : 'text-outline hover:text-secondary'}`}
            >
              Catalogue
            </button>
            <button 
              onClick={() => setCurrentScreen('tech')}
              className={`font-label-caps text-xs transition-all ${currentScreen !== 'cover' ? 'text-secondary border-b-2 border-secondary' : 'text-outline hover:text-secondary'}`}
            >
              Specifications
            </button>
          </nav>
          <div className="h-4 w-px bg-slate-300"></div>
          <span className="font-label-caps text-xs text-primary">REF: 001-ARCH</span>
        </div>
      </header>

      {/* Desktop Sidebar (Only shows if not cover) */}
      <AnimatePresence>
        {currentScreen !== 'cover' && (
          <motion.aside 
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className="fixed left-0 top-0 h-full w-72 z-40 pt-24 border-r border-slate-200 bg-slate-50 hidden lg:flex flex-col"
          >
            <div className="px-8 mb-8">
              <h2 className="text-sm font-bold font-display uppercase tracking-widest text-primary mb-1">Specification</h2>
              <p className="font-label-caps text-outline text-[10px]">Index Directory</p>
            </div>
            
            <nav className="flex flex-col flex-1 overflow-y-auto pb-8">
              {Array.from(new Set(NAVIGATION_ITEMS.filter(item => item.id !== 'cover').map(i => i.section))).map((section) => (
                <div key={section} className="mb-6">
                  <div className="px-8 mb-2">
                    <span className="font-label-caps text-[9px] text-outline tracking-[0.2em]">{section}</span>
                  </div>
                  {NAVIGATION_ITEMS.filter(item => item.section === section).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setCurrentScreen(item.id)}
                      className={`w-full px-8 py-3 flex items-center gap-4 transition-all text-left group
                        ${currentScreen === item.id 
                          ? 'bg-primary text-white border-l-4 border-secondary-container' 
                          : 'text-on-surface-variant hover:bg-slate-200'}`}
                    >
                      <span className={`${currentScreen === item.id ? 'text-secondary-container' : 'text-outline group-hover:text-primary transition-colors'}`}>
                        {item.icon}
                      </span>
                      <span className="font-label-caps text-xs tracking-widest">{item.label}</span>
                    </button>
                  ))}
                </div>
              ))}
            </nav>

            <div className="p-8 mt-auto border-t border-slate-200">
               <div className="p-4 border border-slate-200 bg-white text-[10px] font-technical-data text-outline">
                  <div className="flex justify-between mb-1">
                      <span>DATOC:</span>
                      <span>{new Date().toISOString().split('T')[0]}</span>
                  </div>
                  <div className="flex justify-between">
                      <span>STATUS:</span>
                      <span className="text-secondary-container">LIVE</span>
                  </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className={`relative min-h-screen pt-20 ${currentScreen !== 'cover' ? 'lg:ml-72' : ''} transition-all duration-500`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            {currentScreen === 'cover' && <CoverScreen onNavigate={setCurrentScreen} />}
            {currentScreen === 'tech' && <TechnologyScreen />}
            {currentScreen === 'specs' && <SpecsScreen />}
            {currentScreen === 'pillars' && <PillarsScreen />}
            {currentScreen === 'products' && <ProductsScreen />}
            {currentScreen === 'flagship' && <FlagshipScreen />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
