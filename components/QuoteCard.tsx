import React from 'react';
import { QuoteData } from '../types';

interface QuoteCardProps {
  data: QuoteData;
  isHighlighted?: boolean;
}

export const QuoteCard: React.FC<QuoteCardProps> = ({ data, isHighlighted }) => {
  // Resonance Index is now purely based on the Ripple Magnitude (commentVol)
  // Max commentVol in this dataset is 40. Normalizing.
  const maxVol = 45; 
  const percentage = Math.min((data.commentVol / maxVol) * 100, 100);

  let intensityColor = 'bg-slate-200';
  if (percentage > 75) intensityColor = 'bg-rose-500';
  else if (percentage > 40) intensityColor = 'bg-rose-400';
  else intensityColor = 'bg-rose-300';

  // Dynamic Typography for Long Quotes (like Quote #8)
  const isVeryLong = data.quote.length > 120;
  const isLong = data.quote.length > 60;
  
  const textSizeClass = isVeryLong 
    ? 'text-sm leading-6' 
    : isLong 
        ? 'text-[15px] leading-7' 
        : 'text-[16px] leading-relaxed';

  return (
    <div 
        id={`quote-card-${data.quoteId}`}
        className={`bg-white rounded-xl shadow-sm border p-6 flex flex-col h-full relative overflow-hidden group transition-all duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
            isHighlighted 
                ? 'border-rose-400 ring-4 ring-rose-100 scale-[1.02] shadow-2xl z-10' 
                : 'border-slate-200 hover:shadow-lg hover:-translate-y-1'
        }`}
    >
      
      {/* Resonance Bar */}
      <div className="absolute top-0 left-0 w-1 h-full bg-slate-50">
        <div 
          className={`w-full ${intensityColor} transition-all duration-1000`} 
          style={{ height: `${percentage}%`, marginTop: `${100 - percentage}%` }}
        ></div>
      </div>

      <div className="pl-4 flex-grow flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
            <span className={`text-[10px] font-mono font-bold text-slate-400 border border-slate-100 px-2 py-1 rounded bg-slate-50 ${isHighlighted ? 'bg-rose-50 text-rose-500 border-rose-100' : ''}`}>
              {data.quoteEndDisplay}
            </span>
            <span className={`text-5xl font-serif -mt-2 -mr-2 transition-colors duration-500 select-none ${isHighlighted ? 'text-rose-100' : 'text-slate-100 group-hover:text-rose-50'}`}>
                {data.quoteId}
            </span>
        </div>

        {/* Content */}
        <blockquote className="mb-6 relative flex-grow">
            <p className={`font-serif transition-colors ${textSizeClass} ${isHighlighted ? 'text-slate-900 font-medium' : 'text-slate-700 group-hover:text-slate-900'}`}>
            “{data.quote}”
            </p>
        </blockquote>

        {/* Footer Metrics */}
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
            <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Echoes</span>
                <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-xl font-bold ${percentage > 50 || isHighlighted ? 'text-rose-500' : 'text-slate-600'}`}>
                        {data.commentVol}
                    </span>
                    <span className="text-xs text-slate-400">transcriptions</span>
                </div>
            </div>
            
            {(percentage > 70 || isHighlighted) && (
                <div className={`w-8 h-8 rounded-full flex items-center justify-center animate-pulse ${isHighlighted ? 'bg-rose-500 text-white' : 'bg-rose-50 text-rose-500'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};