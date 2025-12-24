import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
  ReferenceArea,
  LabelList
} from 'recharts';
import { ChartProps, QuoteData } from '../types';
import { SEMANTIC_MAPPING } from '../constants';

// --- INSIGHT PANEL (The Metadata Console) ---
const InsightPanel = ({ quote, themeInfo, onClose }: { quote: QuoteData, themeInfo: any, onClose: () => void }) => {
    const isLongText = quote.quote.length > 100;

    return (
        <div className="border-t border-slate-100 bg-slate-50/50 p-6 animate-in slide-in-from-top-4 fade-in duration-500 ease-out">
            <div className="flex justify-between items-start mb-4">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white shadow-sm border border-slate-200 flex items-center justify-center font-serif font-bold text-slate-700 text-lg">
                        {quote.quoteId}
                    </div>
                    <div>
                        <div className="text-[10px] font-mono uppercase text-slate-400 tracking-widest mb-0.5">Selected Signal</div>
                        <div className="text-sm font-bold text-slate-800 flex items-center gap-2">
                             {themeInfo.clusterName || themeInfo.theme}
                             <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                        </div>
                    </div>
                 </div>
                 
                 <button 
                    onClick={(e) => { e.stopPropagation(); onClose(); }}
                    className="text-xs font-mono text-slate-400 hover:text-slate-600 uppercase tracking-wider flex items-center gap-1 hover:bg-white px-2 py-1 rounded transition-colors"
                 >
                    Close <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                 </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Column 1: The Quote */}
                <div className="md:col-span-2">
                    <blockquote className="relative">
                        <span className="absolute -top-2 -left-3 text-4xl text-slate-200 font-serif">“</span>
                        <div className={`relative z-10 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar ${isLongText ? '' : ''}`}>
                            <p className={`font-serif leading-relaxed text-slate-800 ${isLongText ? 'text-base' : 'text-xl'}`}>
                                {quote.quote}
                            </p>
                        </div>
                    </blockquote>
                </div>

                {/* Column 2: The Metrics */}
                <div className="space-y-3 font-mono text-xs">
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                        <span className="text-slate-400">TIMESTAMP</span>
                        <span className="text-slate-700 font-bold">{quote.quoteEndDisplay}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                        <span className="text-slate-400">RESONANCE</span>
                        <span className="text-rose-500 font-bold">{quote.commentVol} echoes</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                        <span className="text-slate-400">ANALYSIS</span>
                        <span className="text-slate-700">High Density</span>
                    </div>
                    
                    <div className="pt-2">
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                            <div className="h-full bg-rose-500" style={{ width: `${(quote.commentVol / 45) * 100}%` }}></div>
                        </div>
                        <div className="text-[9px] text-slate-400 mt-1 text-right">Relative Impact</div>
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- CHART 1: THE SEMANTIC GALAXY ---
export const PhilosophicalLandscapeChart: React.FC<ChartProps> = ({ data }) => {
  const [dimension, setDimension] = useState<'philosophy' | 'emotion'>('philosophy');
  const [activeQuote, setActiveQuote] = useState<QuoteData | null>(null);

  const processedData = useMemo(() => {
    return data.map(d => {
      const coords = SEMANTIC_MAPPING[d.quoteId];
      return {
        ...d,
        ...coords,
        x: dimension === 'philosophy' ? coords.philoX : coords.emoX,
        y: dimension === 'philosophy' ? coords.philoY : coords.emoY,
      };
    });
  }, [data, dimension]);

  const quadrantLabels = useMemo(() => {
    if (dimension === 'philosophy') {
      return {
        tl: { title: "THE STOIC", subtitle: "Chaos + Agency" },
        tr: { title: "THE ARCHITECT", subtitle: "Order + Agency" },
        bl: { title: "THE OBSERVER", subtitle: "Chaos + Acceptance" },
        br: { title: "THE ANALYST", subtitle: "Order + Acceptance" },
        colors: {
            tl: '#ffe4e6', // Rose 100 (Warmer, distinct)
            tr: '#e0f2fe', // Sky 100 (Cool, distinct)
            bl: '#f1f5f9', // Slate 100 (Neutral)
            br: '#ede9fe'  // Violet 100 (Distinct)
        }
      };
    } else {
      return {
        tl: { title: "TRAGIC HEROISM", subtitle: "Rational + Hope" },
        tr: { title: "ROMANTICISM", subtitle: "Emotional + Hope" },
        bl: { title: "COLD TRUTH", subtitle: "Rational + Despair" },
        br: { title: "MELANCHOLY", subtitle: "Emotional + Despair" },
        colors: {
            tl: '#d1fae5', // Emerald 100
            tr: '#ffedd5', // Orange 100
            bl: '#dbeafe', // Blue 100
            br: '#fae8ff'  // Fuchsia 100
        }
      };
    }
  }, [dimension]);

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col relative overflow-hidden group transition-all duration-500">
      
      {/* HEADER & CONTROLS */}
      <div className="p-6 flex justify-between items-start border-b border-slate-50">
          <div>
            <h4 className="font-serif font-bold text-xl text-slate-900 flex items-center gap-2">
                2. Semantic Galaxy
                <span className="bg-slate-100 text-slate-500 text-[10px] px-2 py-0.5 rounded-full font-mono uppercase tracking-widest border border-slate-200">
                    {dimension === 'philosophy' ? 'Worldview View' : 'Sentiment View'}
                </span>
            </h4>
            <p className="text-sm text-slate-500 font-mono mt-1">
                Click a star to inspect meta-data below.
            </p>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-lg shadow-sm border border-slate-200">
             <button 
                onClick={() => { setDimension('philosophy'); setActiveQuote(null); }}
                className={`px-4 py-2 text-xs font-bold rounded-md transition-all ${dimension === 'philosophy' ? 'bg-white text-slate-900 shadow text-rose-500' : 'text-slate-400 hover:text-slate-600'}`}
             >
                PHILOSOPHY
             </button>
             <button 
                onClick={() => { setDimension('emotion'); setActiveQuote(null); }}
                className={`px-4 py-2 text-xs font-bold rounded-md transition-all ${dimension === 'emotion' ? 'bg-white text-slate-900 shadow text-indigo-500' : 'text-slate-400 hover:text-slate-600'}`}
             >
                EMOTION
             </button>
          </div>
      </div>

      {/* CHART AREA */}
      <div 
        className="relative w-full transition-all duration-500 ease-in-out"
        style={{ height: activeQuote ? '500px' : '700px' }} // Smoothly shrink chart slightly to focus on panel, optional
      >
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 30, bottom: 30, left: 30 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" strokeOpacity={0.5} />
            
            {/* BACKGROUND ZONES - Distinct Colors */}
            <ReferenceArea x1={-10} x2={0} y1={0} y2={10} fill={quadrantLabels.colors.tl} fillOpacity={0.6} stroke="none" />
            <ReferenceArea x1={0} x2={10} y1={0} y2={10} fill={quadrantLabels.colors.tr} fillOpacity={0.6} stroke="none" />
            <ReferenceArea x1={-10} x2={0} y1={-10} y2={0} fill={quadrantLabels.colors.bl} fillOpacity={0.6} stroke="none" />
            <ReferenceArea x1={0} x2={10} y1={-10} y2={0} fill={quadrantLabels.colors.br} fillOpacity={0.6} stroke="none" />

            <XAxis type="number" dataKey="x" domain={[-11, 11]} hide />
            <YAxis type="number" dataKey="y" domain={[-11, 11]} hide />
            <ZAxis type="number" dataKey="commentVol" range={[100, 1000]} />

            <ReferenceLine y={0} stroke="#94a3b8" strokeWidth={2} />
            <ReferenceLine x={0} stroke="#94a3b8" strokeWidth={2} />
            
            {/* Background Labels - Darker and clearer watermark style */}
            <ReferenceArea 
                x1={-9} x2={-3} y1={7} y2={9} 
                fill="transparent" 
                label={{ value: quadrantLabels.tl.title, fill: '#475569', fontSize: 18, fontWeight: 900, opacity: 0.25 }} 
            />
            <ReferenceArea 
                x1={3} x2={9} y1={7} y2={9} 
                fill="transparent" 
                label={{ value: quadrantLabels.tr.title, fill: '#475569', fontSize: 18, fontWeight: 900, opacity: 0.25 }} 
            />
            <ReferenceArea 
                x1={-9} x2={-3} y1={-9} y2={-7} 
                fill="transparent" 
                label={{ value: quadrantLabels.bl.title, fill: '#475569', fontSize: 18, fontWeight: 900, opacity: 0.25 }} 
            />
            <ReferenceArea 
                x1={3} x2={9} y1={-9} y2={-7} 
                fill="transparent" 
                label={{ value: quadrantLabels.br.title, fill: '#475569', fontSize: 18, fontWeight: 900, opacity: 0.25 }} 
            />

            <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                animationDuration={300} 
                content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                        const d = payload[0].payload;
                        return (
                            <div className="bg-white/95 backdrop-blur-md pointer-events-none p-3 rounded-xl shadow-lg border border-slate-200 text-xs max-w-[200px] z-50">
                                <div className="flex justify-between items-center mb-1">
                                     <span className="font-bold text-rose-500 uppercase tracking-widest text-[9px]">{d.clusterName}</span>
                                     <span className="text-slate-400 font-mono">Q{d.quoteId}</span>
                                </div>
                                <div className="text-slate-700 truncate font-serif">
                                  {d.quote}
                                </div>
                                <div className="text-[9px] text-indigo-500 font-bold mt-1">
                                    Click to inspect
                                </div>
                            </div>
                        );
                    }
                    return null;
                }}
            />

            <Scatter 
                name="Quotes" 
                data={processedData} 
                animationDuration={1000} 
                shape={(props: any) => {
                    const { cx, cy, payload } = props;
                    let color = '#94a3b8';
                    if (dimension === 'philosophy') {
                        color = payload.y > 0 ? '#f43f5e' : '#64748b'; 
                    } else {
                        color = payload.y > 0 ? '#f43f5e' : '#6366f1';
                    }

                    const isActive = activeQuote?.quoteId === payload.quoteId;

                    return (
                        <g 
                            onClick={(e) => {
                                e.stopPropagation(); 
                                setActiveQuote(payload);
                            }}
                            className="cursor-pointer group"
                        >
                            {/* Hit area */}
                            <circle cx={cx} cy={cy} r={20} fill="transparent" />
                            
                            {/* The Visual Circle */}
                            <circle 
                                cx={cx} 
                                cy={cy} 
                                r={isActive ? 14 : 10} 
                                fill={color} 
                                stroke="white" 
                                strokeWidth={isActive ? 3 : 2}
                                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                                className={`transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] shadow-sm ${isActive ? 'drop-shadow-lg scale-110' : 'group-hover:scale-125'}`}
                            />
                            {/* Text Label inside circle - Clean monospace */}
                            <text 
                                x={cx} 
                                y={cy} 
                                dy={3} 
                                textAnchor="middle" 
                                fill="white" 
                                fontSize={9} 
                                fontWeight="bold" 
                                fontFamily="monospace"
                                pointerEvents="none"
                            >
                                {payload.quoteId}
                            </text>

                            {/* Active Ring */}
                            {isActive && (
                                <circle cx={cx} cy={cy} r={20} stroke={color} strokeWidth={1} fill="none" opacity={0.3} className="animate-pulse" />
                            )}
                        </g>
                    );
                }}
            >
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* META INSIGHT PANEL (Expands Below) */}
      {activeQuote && (
          <InsightPanel 
            quote={activeQuote} 
            themeInfo={SEMANTIC_MAPPING[activeQuote.quoteId]}
            onClose={() => setActiveQuote(null)}
          />
      )}
    </div>
  );
};