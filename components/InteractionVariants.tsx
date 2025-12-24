import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Cell,
  CartesianGrid,
  ReferenceLine,
  Tooltip,
  Label
} from 'recharts';
import { ChartProps, QuoteData } from '../types';

// --- DATA UTILS ---
const calculateStats = (data: QuoteData[]) => {
    const total = data.reduce((acc, curr) => acc + curr.commentVol, 0);
    const avg = total / data.length;
    const max = Math.max(...data.map(d => d.commentVol));
    return { total, avg, max };
};

const getPacing = (current: QuoteData, allData: QuoteData[]) => {
    const index = allData.findIndex(d => d.quoteId === current.quoteId);
    if (index <= 0) return 0; // First item
    return current.seconds - allData[index - 1].seconds;
};

// --- SHARED COMPONENTS ---

// 1. Enhanced Chart with Statistical Baselines
const CommonChart = ({ data, activeId, onBarClick }: { 
    data: QuoteData[], 
    activeId: number | null, 
    onBarClick: (d: QuoteData) => void
}) => {
    const { avg } = useMemo(() => calculateStats(data), [data]);

    const formatXAxis = (tickItem: number) => {
        const minutes = Math.floor(tickItem / 60);
        return `${minutes}m`;
    };

    return (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 10, left: 10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            
            {/* Statistical Baseline: Average */}
            <ReferenceLine y={avg} stroke="#94a3b8" strokeDasharray="3 3" opacity={0.5}>
                <Label value="AVG" position="insideTopLeft" fontSize={10} fill="#94a3b8" />
            </ReferenceLine>

            <XAxis
              dataKey="seconds"
              tickFormatter={formatXAxis}
              type="number"
              domain={['dataMin - 60', 'dataMax + 60']}
              stroke="#cbd5e1"
              tick={{ fontSize: 10, fontFamily: 'monospace' }}
              tickLine={false}
              axisLine={{ stroke: '#e2e8f0' }}
              scale="time"
            />
            <Tooltip cursor={{ fill: '#f8fafc', opacity: 0.8 }} content={() => null} />
            
            <Bar 
                dataKey="commentVol" 
                barSize={24} // Wide clickable area
                radius={[4, 4, 0, 0]} 
                onClick={(data) => onBarClick(data.payload)}
                style={{ cursor: 'pointer' }}
            >
              {data.map((entry, index) => {
                const isActive = activeId === entry.quoteId;
                const isAboveAvg = entry.commentVol > avg;
                
                // Color Logic: 
                // Active = Rose-500
                // Above Avg = Rose-300
                // Below Avg = Slate-300
                let fill = '#cbd5e1'; 
                if (isAboveAvg) fill = '#fda4af';
                if (isActive) fill = '#f43f5e';

                return (
                    <Cell 
                        key={`cell-${index}`} 
                        fill={fill} 
                        fillOpacity={isActive ? 1 : 0.9}
                        className="transition-all duration-300"
                        style={{
                            filter: isActive ? 'drop-shadow(0px 4px 12px rgba(244, 63, 94, 0.4))' : 'none',
                            cursor: 'pointer'
                        }}
                    />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
    );
};

// 2. Data Inspector Panel (The "Data Sense" Core)
const DataInspector = ({ quote, allData }: { quote: QuoteData, allData: QuoteData[] }) => {
    const { total, avg, max } = useMemo(() => calculateStats(allData), [allData]);
    const pacing = getPacing(quote, allData);
    
    // Metrics
    const contribution = ((quote.commentVol / total) * 100).toFixed(1);
    const deviation = ((quote.commentVol - avg) / avg * 100).toFixed(0);
    const deviationSign = Number(deviation) > 0 ? '+' : '';
    
    // Dynamic Text Sizing for Inspector
    const isLongText = quote.quote.length > 120;

    return (
        <div className="h-full flex flex-col animate-in fade-in slide-in-from-right-4 duration-500">
            {/* Header: ID & Time */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100 shrink-0">
                <div className="flex items-center gap-2">
                    <span className="bg-slate-900 text-white text-[10px] font-mono px-1.5 py-0.5 rounded">
                        Q{quote.quoteId}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                        T+{quote.quoteEndDisplay}
                    </span>
                </div>
                <div className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                    Signal Analysis
                </div>
            </div>

            {/* Main Content: The Quote (Flexible with Scroll) */}
            <div className="mb-6 flex-grow overflow-y-auto pr-2 custom-scrollbar min-h-0">
                <p className={`font-serif text-slate-800 leading-relaxed ${isLongText ? 'text-sm' : 'text-lg'}`}>
                    “{quote.quote}”
                </p>
            </div>

            {/* Data Grid: The "Science" Part (Fixed at bottom) */}
            <div className="grid grid-cols-2 gap-3 mt-auto shrink-0">
                {/* Metric 1: Deviation */}
                <div className="bg-slate-50 p-3 rounded border border-slate-100">
                    <div className="text-[9px] uppercase tracking-widest text-slate-400 mb-1">
                        vs Average
                    </div>
                    <div className={`font-mono text-xl font-bold ${Number(deviation) > 0 ? 'text-rose-500' : 'text-slate-400'}`}>
                        {deviationSign}{deviation}%
                    </div>
                    <div className="w-full bg-slate-200 h-1 mt-2 rounded-full overflow-hidden">
                        <div 
                            className={`h-full ${Number(deviation) > 0 ? 'bg-rose-500' : 'bg-slate-400'}`} 
                            style={{ width: `${Math.min(Math.abs(Number(deviation)), 100)}%` }}
                        ></div>
                    </div>
                </div>

                {/* Metric 2: Pacing (Temporal Density) */}
                <div className="bg-slate-50 p-3 rounded border border-slate-100">
                    <div className="text-[9px] uppercase tracking-widest text-slate-400 mb-1">
                        Gap (Pacing)
                    </div>
                    <div className="font-mono text-xl font-bold text-slate-700">
                        {pacing > 0 ? `+${pacing}s` : 'START'}
                    </div>
                    <div className="text-[9px] text-slate-400 mt-1 leading-tight">
                        Time since last signal
                    </div>
                </div>

                {/* Metric 3: Contribution */}
                <div className="bg-slate-50 p-3 rounded border border-slate-100 col-span-2 flex items-center justify-between">
                     <div>
                        <div className="text-[9px] uppercase tracking-widest text-slate-400 mb-0.5">
                            Episode Share
                        </div>
                        <div className="font-mono text-sm font-bold text-slate-700">
                            {contribution}% of total resonance
                        </div>
                     </div>
                     {/* Mini Pie Visualization */}
                     <svg width="24" height="24" viewBox="0 0 24 24" className="-rotate-90">
                         <circle cx="12" cy="12" r="10" fill="none" stroke="#e2e8f0" strokeWidth="4" />
                         <circle cx="12" cy="12" r="10" fill="none" stroke="#f43f5e" strokeWidth="4" 
                            strokeDasharray={`${Number(contribution)} 100`} pathLength="100" />
                     </svg>
                </div>
            </div>
            
            <button onClick={(e) => { e.stopPropagation(); }} className="mt-4 w-full py-2 text-[10px] font-mono text-slate-400 hover:text-slate-600 border border-dashed border-slate-200 hover:border-slate-300 rounded transition-colors uppercase shrink-0">
                Download Artifact Data
            </button>
        </div>
    );
};

// --- VARIANT A: THE SLIDING SPLIT (Dynamic Width) ---
export const VariantSlidingSplit: React.FC<ChartProps> = ({ data }) => {
    const [activeQuote, setActiveQuote] = useState<QuoteData | null>(null);

    return (
        <div className="w-full h-[420px] bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex relative">
            {/* Left Side: Chart */}
            <div className={`h-full transition-all duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${activeQuote ? 'w-[60%] md:w-[65%]' : 'w-full'}`}>
                <div className="p-6 h-full flex flex-col">
                    <div className="flex justify-between items-end mb-4">
                        <div>
                            <div className="text-xs font-bold text-slate-800">TEMPORAL DISTRIBUTION</div>
                            <div className="text-[10px] text-slate-400 font-mono">X: TIME (MM) · Y: VOLUME</div>
                        </div>
                        {activeQuote && <div className="text-[10px] font-mono text-rose-500 bg-rose-50 px-2 py-0.5 rounded animate-pulse">LIVE INSPECTION</div>}
                    </div>
                    <div className="flex-grow">
                        <CommonChart data={data} activeId={activeQuote?.quoteId || null} onBarClick={setActiveQuote} />
                    </div>
                </div>
            </div>

            {/* Right Side: Panel Slide-In */}
            <div className={`h-full bg-white border-l border-slate-200 shadow-xl transition-all duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)] absolute right-0 top-0 z-10 ${activeQuote ? 'w-[40%] md:w-[35%] translate-x-0' : 'w-[35%] translate-x-full'}`}>
                {activeQuote && (
                    <div className="p-6 h-full overflow-hidden relative flex flex-col">
                        <button 
                            onClick={() => setActiveQuote(null)}
                            className="absolute top-4 right-4 text-slate-300 hover:text-slate-600 transition-colors z-20"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                        </button>
                        <DataInspector quote={activeQuote} allData={data} />
                    </div>
                )}
            </div>
        </div>
    );
};

// --- VARIANT D: THE PERMANENT GUTTER (Marginalia) ---
export const VariantPermanentGutter: React.FC<ChartProps> = ({ data }) => {
    const [activeQuote, setActiveQuote] = useState<QuoteData | null>(null);

    return (
        <div className="w-full h-[400px] bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col md:flex-row">
            {/* Left always chart */}
            <div className="w-full md:w-[70%] h-[60%] md:h-full p-6 md:border-r border-b md:border-b-0 border-slate-100">
                <div className="h-full flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <div className="text-xs font-bold text-slate-800">CHRONOLOGICAL DENSITY</div>
                        <div className="text-[10px] text-slate-400 font-mono">N={data.length} SIGNALS</div>
                    </div>
                    <div className="flex-grow">
                        <CommonChart data={data} activeId={activeQuote?.quoteId || null} onBarClick={setActiveQuote} />
                    </div>
                </div>
            </div>

            {/* Right always reserved gutter */}
            <div className="w-full md:w-[30%] h-[40%] md:h-full bg-slate-50/30 p-6 relative overflow-hidden flex flex-col">
                 {activeQuote ? (
                     <DataInspector quote={activeQuote} allData={data} />
                 ) : (
                     <div className="h-full flex flex-col items-center justify-center opacity-40">
                         <svg className="w-10 h-10 text-slate-300 mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                             <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                             <line x1="8" y1="21" x2="16" y2="21" />
                             <line x1="12" y1="17" x2="12" y2="21" />
                         </svg>
                         <div className="text-xs font-mono text-slate-400 uppercase tracking-widest">Awaiting Selection</div>
                     </div>
                 )}
            </div>
        </div>
    );
};