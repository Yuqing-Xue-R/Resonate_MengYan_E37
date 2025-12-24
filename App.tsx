import React, { useState } from 'react';
import { PODCAST_DATA } from './constants';
import { 
  VariantSlidingSplit, 
  VariantPermanentGutter 
} from './components/InteractionVariants';
import { ResonanceMap } from './components/ResonanceMap';
import { QuoteCard } from './components/QuoteCard';
import { 
    ResonanceDrivers,
    SonicFingerprintChart, 
    CumulativeLoadChart 
} from './components/ExperimentalCharts';
import {
    PhilosophicalLandscapeChart
} from './components/SemanticAnalysis';
import {
    TemporalSpiral,
    NarrativeStream
} from './components/CreativeVisualizations';
import {
    HeroEKG,
    HeroLuminosity,
    HeroStardust
} from './components/HeroVisualizations';

const App: React.FC = () => {
  const episode = PODCAST_DATA[0];
  const [highlightedQuoteId, setHighlightedQuoteId] = useState<number | null>(null);
  const [heroMode, setHeroMode] = useState<'ekg' | 'light' | 'stardust'>('ekg'); // Default changed to EKG for demo

  const handleQuoteClick = (id: number) => {
    setHighlightedQuoteId(id);
    
    // Smooth scroll to the card
    const element = document.getElementById(`quote-card-${id}`);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-20 font-sans selection:bg-rose-100 selection:text-rose-900">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-serif font-bold shadow-sm">
              N
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Nobody Knows <span className="font-normal text-slate-400">|</span> Visualization
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            <span className="text-slate-400">EP</span>
            {episode.epId}: {episode.epTitle}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">

        {/* HERO SECTION: THE EMOTIONAL LANDSCAPE */}
        <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
             <div className="flex flex-col md:flex-row justify-between items-end mb-6">
                 <div>
                    <h2 className="text-4xl font-serif font-medium text-slate-900 leading-tight">
                        The Triple Resonance
                    </h2>
                    <p className="text-lg font-serif text-slate-400 mt-1">
                        Author · Host · Listener
                    </p>
                 </div>
                 
                 {/* Hero Switcher */}
                 <div className="flex bg-slate-200/50 p-1 rounded-lg mt-4 md:mt-0">
                     <button 
                        onClick={() => setHeroMode('ekg')} 
                        className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded transition-all ${heroMode === 'ekg' ? 'bg-white shadow text-rose-500' : 'text-slate-400 hover:text-slate-600'}`}
                     >
                        Pulse
                     </button>
                     <button 
                        onClick={() => setHeroMode('light')} 
                        className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded transition-all ${heroMode === 'light' ? 'bg-white shadow text-indigo-500' : 'text-slate-400 hover:text-slate-600'}`}
                     >
                        Luminosity
                     </button>
                     <button 
                        onClick={() => setHeroMode('stardust')} 
                        className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded transition-all ${heroMode === 'stardust' ? 'bg-white shadow text-violet-500' : 'text-slate-400 hover:text-slate-600'}`}
                     >
                        Stardust
                     </button>
                 </div>
             </div>

             {/* The Visual Stage */}
             <div className="mb-8">
                 {heroMode === 'ekg' && <HeroEKG data={PODCAST_DATA} onQuoteClick={handleQuoteClick} />}
                 {heroMode === 'light' && <HeroLuminosity data={PODCAST_DATA} onQuoteClick={handleQuoteClick} />}
                 {heroMode === 'stardust' && <HeroStardust data={PODCAST_DATA} onQuoteClick={handleQuoteClick} />}
             </div>

             <p className="text-slate-600 leading-relaxed text-lg max-w-3xl">
                In this episode, Meng Yan reads from <em>Why Fish Don't Exist</em> (鱼不存在). The visualization above is not just engagement metrics; it is a map of <strong className="text-slate-900 font-semibold">shared epiphanies</strong>. Every timestamped comment represents a listener who was so moved by the text that they paused to transcribe it. We are looking at the ripple effect of words across time.
            </p>
        </section>


        {/* Cards Section */}
        <section>
          <div className="flex items-end justify-between mb-8 border-b border-slate-200 pb-4">
             <h3 className="text-2xl font-serif font-bold text-slate-900 flex items-center gap-2">
                The Artifacts
             </h3>
             <p className="text-sm text-slate-500 font-mono hidden md:block">
                SORTED BY CHRONOLOGY
             </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PODCAST_DATA.map((quote) => (
              <QuoteCard 
                key={quote.quoteId} 
                data={quote} 
                isHighlighted={highlightedQuoteId === quote.quoteId}
              />
            ))}
          </div>
        </section>

        {/* SECTION 1: STRUCTURE & MEANING (The Art) */}
        <section>
            <div className="mb-10 border-b border-slate-200 pb-4">
                <div className="inline-block bg-indigo-500 text-white text-xs font-bold px-2 py-1 rounded mb-2 font-mono">DEEP DIVE</div>
                <h3 className="text-3xl font-serif font-bold text-slate-900 flex items-center gap-2">
                    探索这些共鸣
                </h3>
                <p className="text-slate-600 max-w-2xl mt-2">
                   Mapping the "Soul" of the episode through semantic positioning and non-linear timelines.
                </p>
            </div>
            
            {/* 1. The Time Vortex (Top Priority) */}
            <div className="mb-12">
                 <TemporalSpiral data={PODCAST_DATA} />
            </div>

            {/* 2. The Semantic Galaxy & Narrative Stream */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                 <div className="lg:col-span-2">
                    <PhilosophicalLandscapeChart data={PODCAST_DATA} />
                 </div>
                 
                 <div className="lg:col-span-2">
                    <NarrativeStream data={PODCAST_DATA} />
                 </div>
            </div>
        </section>


        {/* SECTION 2: DATA SCIENCE LAB (The Science) */}
        <section className="bg-slate-100 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-7xl mx-auto">
                <div className="mb-10">
                    <div className="inline-block bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded mb-2 font-mono">DATA SCIENCE LAB</div>
                    <h3 className="text-3xl font-serif font-bold text-slate-900 mb-2">
                        Interaction & Metrics
                    </h3>
                    <p className="text-slate-600 max-w-2xl">
                        A playground for experimental data visualizations, analyzing engagement density, resonance drivers, and pacing.
                    </p>
                </div>
                
                {/* Subsection A: Resonance Drivers (NEW) */}
                <div className="mb-12">
                     <div className="flex items-center gap-2 text-slate-400 font-mono text-xs uppercase tracking-widest border-b border-slate-200 pb-2 mb-6">
                        <span>Resonance Analysis</span>
                     </div>
                     <ResonanceDrivers data={PODCAST_DATA} />
                </div>

                {/* Subsection B: Interaction Models */}
                <div className="mb-12 space-y-8">
                     <div className="flex items-center gap-2 text-slate-400 font-mono text-xs uppercase tracking-widest border-b border-slate-200 pb-2">
                        <span>Experimental Interaction Models</span>
                     </div>
                     
                     <div className="grid grid-cols-1 gap-12">
                         <VariantSlidingSplit data={PODCAST_DATA} />
                         <VariantPermanentGutter data={PODCAST_DATA} />
                     </div>
                </div>

                {/* Subsection C: Morphology Metrics */}
                <div className="space-y-8">
                    <div className="flex items-center gap-2 text-slate-400 font-mono text-xs uppercase tracking-widest border-b border-slate-200 pb-2">
                        <span>Morphology Metrics</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <SonicFingerprintChart data={PODCAST_DATA} />
                        </div>
                        <div>
                            <CumulativeLoadChart data={PODCAST_DATA} />
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Secondary Chart */}
        <section>
           <div className="mb-6 border-b border-slate-200 pb-4">
             <h3 className="text-xl font-serif font-bold text-slate-900">
                Resonance Pin Map
             </h3>
             <p className="text-sm text-slate-500 font-mono">
                CLICK PINS TO REVEAL CONTENT
             </p>
          </div>
          <div className="h-[500px]">
            <ResonanceMap 
                data={PODCAST_DATA} 
                onQuoteClick={handleQuoteClick}
            />
          </div>
        </section>



      </main>
    </div>
  );
};

export default App;