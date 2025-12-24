import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Scatter,
  ReferenceLine,
  Label
} from 'recharts';
import { ChartProps, QuoteData } from '../types';
import { THEME_COLORS } from '../constants';
import { CustomTooltip } from './CustomTooltip';

export const ResonanceMap: React.FC<ChartProps> = ({ data }) => {
  const [sortMode, setSortMode] = useState<'time' | 'impact'>('time');
  const [activeQuote, setActiveQuote] = useState<QuoteData | null>(null);

  // Stats
  const avgVol = useMemo(() => data.reduce((acc, c) => acc + c.commentVol, 0) / data.length, [data]);

  // Sort logic
  const sortedData = [...data].sort((a, b) => {
    if (sortMode === 'time') {
      return a.quoteId - b.quoteId;
    }
    return b.commentVol - a.commentVol;
  });

  return (
    <div className="w-full h-full min-h-[450px] bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-between items-start mb-6 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-xl font-serif font-bold text-slate-800 flex items-center gap-2">
            Resonance Pin Map
          </h3>
          <p className="text-sm text-slate-500 mt-1 font-mono text-[10px] uppercase tracking-wider">
            Deviation from Mean ({avgVol.toFixed(1)})
          </p>
        </div>

        {/* Sort Toggle */}
        <div className="bg-slate-100 p-1 rounded-lg flex text-xs font-medium z-10">
          <button
            onClick={() => setSortMode('time')}
            className={`px-3 py-1.5 rounded-md transition-all font-mono text-[10px] uppercase tracking-wide ${
              sortMode === 'time'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Chronological
          </button>
          <button
            onClick={() => setSortMode('impact')}
            className={`px-3 py-1.5 rounded-md transition-all font-mono text-[10px] uppercase tracking-wide ${
              sortMode === 'impact'
                ? 'bg-white text-rose-500 shadow-sm'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Magnitude
          </button>
        </div>
      </div>
      
      <div className="flex-grow relative">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={sortedData}
            margin={{ top: 20, right: 20, left: 0, bottom: 40 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            
            {/* The Average Line - Key for Data Sense */}
            <ReferenceLine y={avgVol} stroke="#94a3b8" strokeDasharray="3 3">
                <Label value="MEAN" position="insideRight" fontSize={10} fill="#94a3b8" fontFamily="monospace" />
            </ReferenceLine>

            <XAxis 
              dataKey="quoteId" 
              tickFormatter={(val) => `Q${val}`}
              stroke="#94a3b8"
              tick={{ fontSize: 10, fontFamily: 'monospace' }}
              axisLine={{ stroke: '#e2e8f0' }}
              tickLine={false}
              dy={10}
            />
            
            <YAxis 
              hide 
              domain={[0, 'dataMax + 10']} 
            />
            
            <Tooltip content={<CustomTooltip />} cursor={{fill: '#f8fafc', opacity: 0.5}} />
            
            {/* The Stick (Lollipop stem) */}
            <Bar dataKey="commentVol" barSize={1} fill="#cbd5e1" radius={0} />
            
            {/* The Candy (Scatter point) */}
            <Scatter 
              dataKey="commentVol" 
              onClick={(d) => setActiveQuote(d.payload)}
              shape={(props: any) => {
                 const { cx, cy, payload } = props;
                 const isAboveAvg = payload.commentVol > avgVol;
                 const isActive = activeQuote?.quoteId === payload.quoteId;
                 
                 return (
                     <g className="cursor-pointer hover:opacity-80 transition-opacity">
                        <circle 
                            cx={cx} 
                            cy={cy} 
                            r={isActive ? 8 : (isAboveAvg ? 6 : 4)} 
                            fill={isActive ? THEME_COLORS.highlight : (isAboveAvg ? THEME_COLORS.highlight : '#cbd5e1')} 
                            stroke={isActive ? '#fff' : 'none'}
                            strokeWidth={2}
                        />
                        {/* Halo for active or high impact */}
                        {(isActive || payload.commentVol > 30) && (
                          <circle cx={cx} cy={cy} r={isActive ? 14 : 10} stroke={THEME_COLORS.highlight} strokeWidth={1} fill="none" opacity={0.2} />
                        )}
                     </g>
                 );
             }} 
            />
          </ComposedChart>
        </ResponsiveContainer>
        
        {/* Rug Plot (Density Strip) at bottom */}
        <div className="absolute bottom-0 left-[0] right-[20px] h-6 border-t border-slate-100 flex items-end">
             {sortedData.map((d) => (
                 <div 
                    key={d.quoteId}
                    className="w-[1px] bg-slate-400 opacity-50 absolute bottom-0"
                    style={{ 
                        // Simple linear distribution for 'time' mode, relative layout for 'impact' implies uniform spacing
                        // For rug plot, we usually want to show TIME density regardless of sort, 
                        // but here we align it with the chart axis which changes.
                        // Simplified: just render a tick mark where the bar is.
                        // Actually, calculating exact pixel position without Recharts internals is hard.
                        // Strategy: Just a label saying "Density" for now to imply the axis meaning.
                        display: 'none' // Removing manual rug plot as it's hard to align with ResponsiveContainer
                    }} 
                 ></div>
             ))}
             <div className="w-full text-center text-[9px] text-slate-300 font-mono uppercase tracking-widest pb-1">
                 {sortMode === 'time' ? 'Timeline Distribution' : 'Magnitude Sort'}
             </div>
        </div>

        {/* Interaction Overlay for Pins */}
        {activeQuote && (
             <div className="absolute top-0 right-0 bg-white/95 backdrop-blur-md p-5 rounded-xl shadow-xl border border-slate-200 max-w-xs z-20 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] font-bold bg-rose-50 text-rose-600 border border-rose-100 px-2 py-1 rounded font-mono">
                        Q{activeQuote.quoteId}
                    </span>
                    <button onClick={() => setActiveQuote(null)} className="text-slate-400 hover:text-slate-600">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>
                <p className="font-serif text-slate-800 leading-relaxed text-sm">
                    {activeQuote.quote}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-500">
                    <div className="bg-slate-50 p-2 rounded">
                        <div className="text-slate-400 mb-0.5">VOLUME</div>
                        <div className="font-bold text-slate-800 text-lg">{activeQuote.commentVol}</div>
                    </div>
                    <div className="bg-slate-50 p-2 rounded">
                        <div className="text-slate-400 mb-0.5">VS AVG</div>
                        <div className={`font-bold text-lg ${activeQuote.commentVol > avgVol ? 'text-rose-500' : 'text-slate-400'}`}>
                            {((activeQuote.commentVol - avgVol) / avgVol * 100).toFixed(0)}%
                        </div>
                    </div>
                </div>
             </div>
        )}
      </div>
    </div>
  );
};