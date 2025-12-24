import React, { useMemo, useState } from 'react';
import { QuoteData } from '../types';
import { SEMANTIC_MAPPING } from '../constants';

// --- SHARED CONSTANTS ---
const THEME_COLORS: Record<string, string> = {
  'Stoic Resilience': '#f43f5e', // Rose
  'Radical Truth': '#6366f1',    // Indigo
  'Nihilism': '#64748b',         // Slate
  'Deconstruction': '#8b5cf6',   // Violet
  'Constructivism': '#10b981',   // Emerald
  'Awe': '#0ea5e9',              // Sky
};

// --- COMPONENT 1: THE TIME VORTEX (SPIRAL) ---
export const TemporalSpiral: React.FC<{ data: QuoteData[] }> = ({ data }) => {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [visualTheme, setVisualTheme] = useState<'blueprint' | 'universe'>('blueprint');

  // Configuration
  const centerX = 250;
  const centerY = 250;
  const maxRadius = 220;
  const coils = 3.5; // Number of rotations
  const maxSeconds = Math.max(...data.map(d => d.seconds)) * 1.1; // Add padding

  // Theme Styles
  const isDark = visualTheme === 'universe';
  const themeStyles = {
      container: isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200',
      textMain: isDark ? 'text-white' : 'text-slate-900',
      textSub: isDark ? 'text-slate-400' : 'text-slate-500',
      pathStroke: isDark ? '#334155' : '#e2e8f0',
      centerText: isDark ? 'text-white' : 'text-slate-300',
      panelBg: isDark ? 'bg-slate-900/50' : 'bg-slate-50',
      panelBorder: isDark ? 'border-slate-800' : 'border-slate-100',
  };

  // Generate Spiral Path
  const spiralPath = useMemo(() => {
    let path = `M ${centerX} ${centerY}`;
    const steps = 200;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * coils * 2 * Math.PI;
      const radius = t * maxRadius;
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);
      path += ` L ${x} ${y}`;
    }
    return path;
  }, [maxRadius, coils]);

  // Map Data to Coordinates
  const nodes = useMemo(() => {
    return data.map(d => {
      const t = d.seconds / maxSeconds;
      const angle = t * coils * 2 * Math.PI;
      const radius = t * maxRadius;
      return {
        ...d,
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
      };
    });
  }, [data, maxSeconds, coils, maxRadius]);

  const activeNode = activeId ? nodes.find(n => n.quoteId === activeId) : null;
  const semanticInfo = activeId ? SEMANTIC_MAPPING[activeId] : null;

  // Helper to interpret coordinates to text
  const getPhilosophyLabel = (x: number, y: number) => {
      const xLabel = x > 0 ? "Order" : "Chaos";
      const yLabel = y > 0 ? "Agency" : "Acceptance";
      return `${xLabel} + ${yLabel}`;
  };

  const getEmotionLabel = (x: number, y: number) => {
      const xLabel = x > 0 ? "Emotional" : "Rational";
      const yLabel = y > 0 ? "Hope" : "Despair";
      return `${xLabel} + ${yLabel}`;
  };

  return (
    <div className={`w-full rounded-xl shadow-lg border p-6 flex flex-col md:flex-row relative overflow-hidden h-[600px] transition-colors duration-700 ${themeStyles.container}`}>
      
      {/* LEFT: VISUALIZATION */}
      <div className="flex-grow relative h-full flex items-center justify-center">
        
        {/* Controls */}
        <div className="absolute top-0 left-0 z-10">
             <h4 className={`font-serif font-bold text-xl ${themeStyles.textMain}`}>The Time Vortex</h4>
             <p className={`text-xs font-mono ${themeStyles.textSub}`}>NON-LINEAR TEMPORAL MAPPING</p>
        </div>

        <div className="absolute top-0 right-4 z-10 flex bg-slate-100/10 p-1 rounded-lg border border-slate-500/20 backdrop-blur-sm">
            <button 
                onClick={() => setVisualTheme('blueprint')}
                className={`px-3 py-1 text-[10px] font-bold rounded transition-all font-mono uppercase ${!isDark ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-300'}`}
            >
                Blueprint
            </button>
            <button 
                onClick={() => setVisualTheme('universe')}
                className={`px-3 py-1 text-[10px] font-bold rounded transition-all font-mono uppercase ${isDark ? 'bg-slate-700 shadow text-white' : 'text-slate-400 hover:text-slate-600'}`}
            >
                Universe
            </button>
        </div>

        <svg viewBox="0 0 500 500" className="w-full h-full max-h-[500px]">
          {/* Filters for Glow Effect */}
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>

            <radialGradient id="spiralGrad" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#1e293b" stopOpacity="1" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="1" />
            </radialGradient>
            <radialGradient id="blueprintGrad" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="100%" stopColor="#f8fafc" stopOpacity="1" />
            </radialGradient>
          </defs>
          
          <circle cx={centerX} cy={centerY} r={maxRadius + 40} fill={isDark ? "url(#spiralGrad)" : "url(#blueprintGrad)"} />
          
          {/* The Path Line */}
          <path d={spiralPath} fill="none" stroke={themeStyles.pathStroke} strokeWidth={isDark ? 1.5 : 2} strokeDasharray={isDark ? "4 4" : "none"} opacity={isDark ? 0.5 : 0.8} />
          
          {/* Start/End Markers */}
          <text x={centerX} y={centerY} dy={4} textAnchor="middle" fontSize="10" className={`font-mono uppercase font-bold tracking-widest ${themeStyles.centerText}`}>Origin</text>

          {/* Nodes */}
          {nodes.map(node => {
            const isActive = activeId === node.quoteId;
            const theme = SEMANTIC_MAPPING[node.quoteId]?.clusterName || 'General';
            const color = THEME_COLORS[theme] || '#cbd5e1';
            
            return (
              <g 
                key={node.quoteId} 
                onClick={() => setActiveId(isActive ? null : node.quoteId)}
                onMouseEnter={() => setActiveId(node.quoteId)}
                className="cursor-pointer transition-all duration-300"
                style={{ transformOrigin: `${node.x}px ${node.y}px` }}
              >
                {/* Hit Area (Invisible, Larger) - Fixes Jitter */}
                <circle cx={node.x} cy={node.y} r={25} fill="transparent" />

                {/* Glow Ring (Active) */}
                {isActive && (
                    <circle cx={node.x} cy={node.y} r={25} fill={color} opacity="0.2" className="animate-pulse pointer-events-none" />
                )}
                
                {/* Visible Planet */}
                <circle 
                  cx={node.x} 
                  cy={node.y} 
                  r={isActive ? 8 : (node.commentVol > 25 ? 6 : 4)} 
                  fill={isDark ? color : (isActive ? color : '#fff')}
                  stroke={isDark ? 'white' : color}
                  strokeWidth={isDark ? 1 : 3}
                  filter={isDark ? "url(#glow)" : "none"}
                  className="transition-all duration-300 pointer-events-none"
                />
                
                {/* Number Label */}
                {(!isDark || isActive) && (
                    <text 
                        x={node.x} 
                        y={node.y} 
                        dy={-12} 
                        textAnchor="middle" 
                        fontSize="10" 
                        fontWeight="bold" 
                        fill={isDark ? 'white' : color}
                        className={`font-mono transition-opacity pointer-events-none ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                    >
                        Q{node.quoteId}
                    </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Floating "Center" Info Overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 text-center pointer-events-none">
             {!activeNode && (
                 <div className={`${themeStyles.centerText} font-mono text-xs uppercase tracking-widest animate-pulse opacity-50`}>
                     Hover signals<br/>to decode
                 </div>
             )}
        </div>
      </div>

      {/* RIGHT: INFO PANEL (Sticky) */}
      <div className={`w-full md:w-80 border-l ${themeStyles.panelBorder} ${themeStyles.panelBg} p-8 flex flex-col justify-center transition-colors duration-700 overflow-hidden`}>
         {activeNode && semanticInfo ? (
             <div className="animate-in slide-in-from-right-4 fade-in duration-300 h-full flex flex-col">
                 <div className="shrink-0">
                    <div className={`text-[10px] font-mono ${themeStyles.textSub} uppercase tracking-widest mb-2`}>Signal Q{activeNode.quoteId} detected</div>
                    <div className={`text-3xl font-mono ${themeStyles.textMain} mb-1`}>{activeNode.quoteEndDisplay}</div>
                    
                    {/* Timeline Progress Bar */}
                    <div className={`w-full h-1 ${isDark ? 'bg-slate-800' : 'bg-slate-200'} rounded-full mb-6 overflow-hidden`}>
                        <div className="h-full bg-rose-500" style={{ width: `${(activeNode.seconds / maxSeconds) * 100}%` }}></div>
                    </div>
                 </div>

                 {/* Quote - Flexible with Scroll */}
                 <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar min-h-0 mb-6">
                    <h3 className={`font-serif ${isDark ? 'text-slate-200' : 'text-slate-800'} leading-relaxed ${activeNode.quote.length > 100 ? 'text-base' : 'text-xl'}`}>
                        “{activeNode.quote}”
                    </h3>
                 </div>

                 <div className="shrink-0">
                    {/* THEME & IMPACT */}
                    <div className={`grid grid-cols-2 gap-4 border-t ${themeStyles.panelBorder} py-6`}>
                        <div>
                            <div className={`text-[9px] ${themeStyles.textSub} uppercase tracking-widest mb-1`}>Theme</div>
                            <div className="text-sm font-bold" style={{ color: THEME_COLORS[semanticInfo.clusterName] }}>
                                {semanticInfo.clusterName}
                            </div>
                        </div>
                        <div>
                            <div className={`text-[9px] ${themeStyles.textSub} uppercase tracking-widest mb-1`}>Impact</div>
                            <div className={`text-sm font-bold ${themeStyles.textMain}`}>{activeNode.commentVol} Echoes</div>
                        </div>
                    </div>

                    {/* PHILOSOPHY & EMOTION DIMENSIONS */}
                    <div className={`border-t ${themeStyles.panelBorder} pt-6 space-y-4`}>
                        <div className={`text-[9px] ${themeStyles.textSub} font-mono uppercase tracking-widest text-center`}>Dimensional Coordinates</div>
                        
                        {/* Philosophy Bar */}
                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] font-bold font-mono text-slate-500 uppercase">
                                <span>Chaos</span>
                                <span>Order</span>
                            </div>
                            <div className={`w-full h-1.5 ${isDark ? 'bg-slate-800' : 'bg-slate-200'} rounded-full relative`}>
                                {/* Striking Indigo Knob */}
                                <div 
                                    className={`absolute top-0 bottom-0 w-3 h-3 rounded-full shadow-md -mt-[3px] ring-2 transition-transform hover:scale-110 ${isDark ? 'bg-indigo-400 ring-slate-900 shadow-[0_0_12px_rgba(129,140,248,0.8)]' : 'bg-indigo-600 ring-white'}`}
                                    style={{ left: `${((semanticInfo.philoX + 10) / 20) * 100}%` }}
                                ></div>
                            </div>
                            <div className={`text-[10px] text-center font-bold ${themeStyles.textMain}`}>
                                {getPhilosophyLabel(semanticInfo.philoX, semanticInfo.philoY)}
                            </div>
                        </div>

                        {/* Emotion Bar */}
                        <div className="space-y-1 mt-3">
                            <div className="flex justify-between text-[10px] font-bold font-mono text-slate-500 uppercase">
                                <span>Despair</span>
                                <span>Hope</span>
                            </div>
                            <div className={`w-full h-1.5 ${isDark ? 'bg-slate-800' : 'bg-slate-200'} rounded-full relative`}>
                                {/* Striking Rose Knob */}
                                <div 
                                    className={`absolute top-0 bottom-0 w-3 h-3 rounded-full shadow-md -mt-[3px] ring-2 transition-transform hover:scale-110 ${isDark ? 'bg-rose-400 ring-slate-900 shadow-[0_0_12px_rgba(251,113,133,0.8)]' : 'bg-rose-500 ring-white'}`}
                                    style={{ left: `${((semanticInfo.emoY + 10) / 20) * 100}%` }}
                                ></div>
                            </div>
                            <div className={`text-[10px] text-center font-bold ${themeStyles.textMain}`}>
                                {getEmotionLabel(semanticInfo.emoX, semanticInfo.emoY)}
                            </div>
                        </div>
                    </div>
                 </div>
             </div>
         ) : (
             <div className="text-center opacity-30">
                 <div className={`text-6xl font-serif ${isDark ? 'text-slate-700' : 'text-slate-300'} mb-4`}>?</div>
                 <p className={`font-mono text-xs ${themeStyles.textSub} uppercase tracking-widest`}>Select a point in the vortex</p>
             </div>
         )}
      </div>
    </div>
  );
};


// --- COMPONENT 2: THE NARRATIVE STREAM (Theme Flow) ---
export const NarrativeStream: React.FC<{ data: QuoteData[] }> = ({ data }) => {
  const [activeId, setActiveId] = useState<number | null>(null);

  // Layout Config
  const height = 500;
  const paddingY = 60;
  const paddingX = 80;
  
  // Define Theme Order (X-Axis)
  const THEME_ORDER = ['Nihilism', 'Deconstruction', 'Radical Truth', 'Stoic Resilience', 'Constructivism', 'Awe'];
  
  // Calculate Coordinates
  const nodes = useMemo(() => {
     const availableHeight = height - paddingY * 2;
     return data.map((d, i) => {
         const theme = SEMANTIC_MAPPING[d.quoteId]?.clusterName || 'General';
         const colIndex = THEME_ORDER.indexOf(theme);
         // Distribute X evenly
         const x = paddingX + (colIndex / (THEME_ORDER.length - 1)) * (1000 - paddingX * 2); // Assuming viewBox width 1000
         // Distribute Y based on sequence (or time)
         const y = paddingY + (i / (data.length - 1)) * availableHeight;
         
         return { ...d, x, y, theme, color: THEME_COLORS[theme] };
     });
  }, [data]);

  // Generate Bezier Curves connecting nodes
  const paths = useMemo(() => {
      let ps = [];
      for(let i=0; i<nodes.length - 1; i++) {
          const curr = nodes[i];
          const next = nodes[i+1];
          // Cubic Bezier for smooth vertical flow
          // Control points: Vertical offsets to create "S" shape
          const cp1x = curr.x;
          const cp1y = curr.y + (next.y - curr.y) * 0.5;
          const cp2x = next.x;
          const cp2y = curr.y + (next.y - curr.y) * 0.5;
          
          ps.push({
              d: `M ${curr.x} ${curr.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next.x} ${next.y}`,
              id: curr.quoteId,
              color: 'url(#gradientStream)' // Use gradient or solid?
          });
      }
      return ps;
  }, [nodes]);

  const activeNode = activeId ? nodes.find(n => n.quoteId === activeId) : null;

  return (
      <div className="w-full bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-[600px] overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-end bg-slate-50">
              <div>
                <h4 className="font-serif font-bold text-xl text-slate-900">The Narrative Stream</h4>
                <p className="text-xs text-slate-500 font-mono uppercase tracking-widest mt-1">Tracing the philosophical journey</p>
              </div>
              <div className="text-[10px] font-mono text-slate-400 hidden md:block">
                  Y-AXIS: PROGRESSION · X-AXIS: THEME SPECTRUM
              </div>
          </div>

          <div className="flex-grow relative">
               {/* Fixed Info Panel Overlay (Bottom) */}
               <div className={`absolute bottom-0 left-0 w-full bg-white/95 backdrop-blur border-t border-slate-200 p-4 z-20 transition-transform duration-300 ${activeNode ? 'translate-y-0' : 'translate-y-full'}`}>
                   {activeNode && (
                       <div className="flex items-center gap-6 max-w-4xl mx-auto">
                           <div className="hidden md:block">
                               <div className="text-[10px] font-mono uppercase text-slate-400">Step {activeNode.quoteId}</div>
                               <div className="font-bold text-lg text-slate-900" style={{ color: activeNode.color }}>{activeNode.theme}</div>
                           </div>
                           <div className="h-8 w-[1px] bg-slate-200 hidden md:block"></div>
                           <div className="flex-grow overflow-y-auto max-h-[120px] pr-2 custom-scrollbar">
                               <p className={`font-serif text-slate-800 ${activeNode.quote.length > 100 ? 'text-base leading-relaxed' : 'text-lg'}`}>“{activeNode.quote}”</p>
                           </div>
                           <button onClick={() => setActiveId(null)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 shrink-0">
                               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                           </button>
                       </div>
                   )}
               </div>

               <svg viewBox="0 0 1000 500" className="w-full h-full preserve-3d">
                   <defs>
                       <linearGradient id="gradientStream" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.2" />
                           <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.2" />
                       </linearGradient>
                   </defs>

                   {/* Grid Lines (Themes) */}
                   {THEME_ORDER.map((theme, i) => {
                       const x = 80 + (i / (THEME_ORDER.length - 1)) * (1000 - 160);
                       return (
                           <g key={theme}>
                               <line x1={x} y1={40} x2={x} y2={460} stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />
                               <text x={x} y={30} textAnchor="middle" fontSize="10" fill="#94a3b8" className="font-mono uppercase font-bold" style={{textTransform: 'uppercase'}}>{theme.split(' ')[0]}</text>
                           </g>
                       )
                   })}

                   {/* Connecting Paths */}
                   {paths.map((p, i) => (
                       <path 
                            key={i} 
                            d={p.d} 
                            fill="none" 
                            stroke="#cbd5e1" 
                            strokeWidth="2" 
                            className="transition-all duration-500"
                        />
                   ))}

                   {/* Nodes */}
                   {nodes.map((node) => {
                       const isActive = activeId === node.quoteId;
                       return (
                           <g 
                                key={node.quoteId} 
                                onClick={() => setActiveId(isActive ? null : node.quoteId)}
                                onMouseEnter={() => setActiveId(node.quoteId)}
                                className="cursor-pointer group"
                            >
                               {/* HIT AREA - FIX FOR JITTER (Invisible but larger) */}
                               <circle 
                                    cx={node.x} 
                                    cy={node.y} 
                                    r={30} 
                                    fill="transparent" 
                               />

                               {/* Node Circle */}
                               <circle 
                                    cx={node.x} 
                                    cy={node.y} 
                                    r={isActive ? 18 : 8} 
                                    fill="white" 
                                    stroke={node.color} 
                                    strokeWidth={isActive ? 4 : 2}
                                    className="transition-all duration-300 drop-shadow-sm pointer-events-none" // Disable pointer events on visual element to prevent flicker
                               />
                               
                               {/* Number inside */}
                               <text 
                                    x={node.x} 
                                    y={node.y} 
                                    dy={isActive ? 4 : 3} 
                                    textAnchor="middle" 
                                    fontSize={isActive ? 12 : 8} 
                                    fill={node.color} 
                                    className="font-mono font-bold pointer-events-none transition-all duration-300"
                                >
                                    {node.quoteId}
                               </text>
                           </g>
                       )
                   })}
               </svg>
          </div>
      </div>
  );
};