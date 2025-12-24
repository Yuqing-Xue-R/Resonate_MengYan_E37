import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  Cell,
  CartesianGrid
} from 'recharts';
import { ChartProps } from '../types';
import { CustomTooltip } from './CustomTooltip';

export const TimelineImpactChart: React.FC<ChartProps> = ({ data }) => {
  // Format X Axis as MM:SS
  const formatXAxis = (tickItem: number) => {
    const minutes = Math.floor(tickItem / 60);
    const seconds = tickItem % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className="w-full h-[450px] bg-white rounded-xl shadow-sm border border-slate-200 p-8 relative overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-end mb-6 z-10">
         <div>
            <h3 className="text-xl font-serif font-bold text-slate-800 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-800"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
                Resonance Spectrum
            </h3>
            <p className="text-sm text-slate-500 mt-1 font-mono tracking-widest">
                SIGNAL INTENSITY OVER TIME
            </p>
         </div>
      </div>

      <div className="flex-grow w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            barCategoryGap="20%"
          >
            <defs>
              <linearGradient id="signalGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity={1}/>
                <stop offset="100%" stopColor="#fda4af" stopOpacity={0.6}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis
              dataKey="seconds"
              tickFormatter={formatXAxis}
              type="number"
              domain={['dataMin - 60', 'dataMax + 60']}
              stroke="#94a3b8"
              tick={{ fontSize: 11, fontFamily: 'monospace' }}
              tickLine={false}
              axisLine={{ stroke: '#e2e8f0' }}
              dy={10}
              scale="time"
            />
            <YAxis 
                hide 
                domain={[0, 'dataMax + 5']}
            />
            <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
            
            <ReferenceLine y={0} stroke="#cbd5e1" />

            <Bar dataKey="commentVol" barSize={4} radius={[2, 2, 0, 0]}>
              {data.map((entry, index) => (
                <Cell 
                    key={`cell-${index}`} 
                    fill="url(#signalGradient)" 
                    style={{
                        filter: 'drop-shadow(0px 4px 6px rgba(244, 63, 94, 0.2))'
                    }}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {/* Decorative Grid Lines to mimic audio software */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
            <div className="w-full h-1/4 border-b border-slate-900"></div>
            <div className="w-full h-1/4 border-b border-slate-900 top-1/4 absolute"></div>
            <div className="w-full h-1/4 border-b border-slate-900 top-2/4 absolute"></div>
        </div>
      </div>
      
      <div className="mt-2 text-[10px] text-slate-400 font-mono text-center uppercase tracking-widest">
         Timeline (MM:SS)
      </div>
    </div>
  );
};