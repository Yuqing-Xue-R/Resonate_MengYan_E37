import React from 'react';
import { QuoteData } from '../types';

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string | number;
}

export const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload as QuoteData;
    return (
      <div className="bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-xl border border-slate-100 max-w-xs z-50">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-1 rounded-full border border-slate-200">
            {data.quoteEndDisplay}
          </span>
          <span className="text-[10px] font-mono text-slate-300">#{data.quoteId}</span>
        </div>
        <p className="text-sm font-serif text-slate-800 mb-4 leading-relaxed border-l-2 border-rose-200 pl-3">
          "{data.quote.length > 60 ? `${data.quote.substring(0, 60)}...` : data.quote}"
        </p>
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <span className="text-xs text-slate-400 font-medium">Resonance Echoes</span>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-rose-500 text-xl">{data.commentVol}</span>
            <span className="text-[10px] text-rose-300 uppercase font-bold tracking-wider">Transcriptions</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};