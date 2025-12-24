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
  Label,
  LabelList,
  ReferenceLine,
  RadialBarChart,
  RadialBar,
  ComposedChart,
  Area,
  Line,
  PolarAngleAxis,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { ChartProps } from '../types';
import { THEME_COLORS, SEMANTIC_MAPPING } from '../constants';

// --- NEW COMPONENT: RESONANCE DRIVERS (3-in-1 Analysis) ---
export const ResonanceDrivers: React.FC<ChartProps> = ({ data }) => {
    const [mode, setMode] = useState<'theme' | 'emotion' | 'structure'>('theme');

    // Prepare aggregated data
    const chartData = useMemo(() => {
        if (mode === 'theme') {
            // Aggregate Echoes by Cluster Name
            const agg: Record<string, number> = {};
            data.forEach(d => {
                const theme = SEMANTIC_MAPPING[d.quoteId]?.clusterName || 'Other';
                agg[theme] = (agg[theme] || 0) + d.commentVol;
            });
            // Convert to array and sort
            return Object.entries(agg)
                .map(([name, value]) => ({ name, value, color: THEME_COLORS[name] || '#94a3b8' }))
                .sort((a, b) => b.value - a.value);
        } 
        else if (mode === 'emotion') {
            // Map Emotion (Despair <-> Hope) vs Impact
            return data.map(d => ({
                id: d.quoteId,
                quote: d.quote,
                x: SEMANTIC_MAPPING[d.quoteId]?.emoY || 0, // Hope (Pos) vs Despair (Neg)
                y: d.commentVol,
                cluster: SEMANTIC_MAPPING[d.quoteId]?.clusterName
            }));
        }
        else {
            // Structure: Length vs Impact
            return data.map(d => ({
                id: d.quoteId,
                quote: d.quote,
                x: d.quote.length,
                y: d.commentVol,
                cluster: SEMANTIC_MAPPING[d.quoteId]?.clusterName
            }));
        }
    }, [data, mode]);

    return (
        <div className="w-full bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col h-[500px]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 pb-4 border-b border-slate-100 gap-4">
                <div>
                    <h4 className="font-serif font-bold text-xl text-slate-900">1. Resonance Drivers</h4>
                    <p className="text-xs text-slate-500 font-mono mt-1">
                        QUESTION: WHAT MAKES A QUOTE MEMORABLE?
                    </p>
                </div>
                
                {/* Tab Switcher */}
                <div className="flex bg-slate-100 p-1 rounded-lg">
                    {[
                        { id: 'theme', label: 'By Theme' },
                        { id: 'emotion', label: 'By Sentiment' },
                        { id: 'structure', label: 'By Brevity' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setMode(tab.id as any)}
                            className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-md transition-all ${
                                mode === tab.id 
                                ? 'bg-white text-slate-900 shadow-sm' 
                                : 'text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-grow relative">
                <ResponsiveContainer width="100%" height="100%">
                    {mode === 'theme' ? (
                        <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                            <XAxis type="number" hide />
                            <YAxis 
                                dataKey="name" 
                                type="category" 
                                width={120} 
                                tick={{ fontSize: 10, fontFamily: 'monospace', fill: '#64748b' }} 
                                axisLine={false}
                                tickLine={false}
                            />
                            <Tooltip 
                                cursor={{ fill: '#f8fafc' }}
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div className="bg-slate-900 text-white text-xs p-2 rounded shadow-xl">
                                                <span className="font-bold">{payload[0].payload.name}</span>: {payload[0].value} Echoes
                                            </div>
                                        )
                                    }
                                    return null;
                                }}
                            />
                            <Bar dataKey="value" barSize={20} radius={[0, 4, 4, 0]}>
                                {chartData.map((entry: any, index: number) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                                <LabelList dataKey="value" position="right" style={{ fontSize: 10, fill: '#64748b', fontFamily: 'monospace' }} />
                            </Bar>
                        </BarChart>
                    ) : (
                        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 10 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            
                            {mode === 'emotion' && (
                                <ReferenceLine x={0} stroke="#cbd5e1" strokeDasharray="3 3" label={{ value: "NEUTRAL", position: 'insideTop', fontSize: 9, fill: '#94a3b8' }} />
                            )}
                            {mode === 'structure' && (
                                <ReferenceLine x={100} stroke="#cbd5e1" strokeDasharray="3 3" label={{ value: "LONG FORM", position: 'insideTopRight', fontSize: 9, fill: '#94a3b8' }} />
                            )}

                            <XAxis 
                                type="number" 
                                dataKey="x" 
                                name={mode === 'emotion' ? "Sentiment" : "Length"} 
                                domain={mode === 'emotion' ? [-10, 10] : ['auto', 'auto']}
                                tick={{ fontSize: 10, fontFamily: 'monospace', fill: '#94a3b8' }}
                                label={{ 
                                    value: mode === 'emotion' ? '← Despair  ·  Hope →' : 'Character Count →', 
                                    position: 'insideBottom', 
                                    offset: -10, 
                                    fontSize: 10, 
                                    fill: '#94a3b8' 
                                }}
                                stroke="#e2e8f0"
                            />
                            <YAxis 
                                type="number" 
                                dataKey="y" 
                                name="Impact" 
                                tick={{ fontSize: 10, fontFamily: 'monospace', fill: '#94a3b8' }}
                                label={{ value: 'Resonance (Volume)', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#94a3b8' }}
                                stroke="#e2e8f0"
                            />
                            <Tooltip 
                                cursor={{ strokeDasharray: '3 3' }}
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        const d = payload[0].payload;
                                        return (
                                            <div className="bg-white/95 backdrop-blur border border-slate-200 p-3 rounded-lg shadow-xl text-xs max-w-[200px] z-50">
                                                <div className="flex justify-between mb-1">
                                                    <span className="font-bold text-rose-500">Q{d.id}</span>
                                                    <span className="text-slate-400 font-mono">{d.y} Echoes</span>
                                                </div>
                                                <p className="text-slate-700 font-serif mb-2 leading-tight">"{d.quote.substring(0, 50)}..."</p>
                                                <div className="text-[9px] text-slate-400 uppercase tracking-widest">{d.cluster}</div>
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Scatter name="Quotes" data={chartData}>
                                {chartData.map((entry: any, index: number) => {
                                    const themeColor = THEME_COLORS[entry.cluster] || '#94a3b8';
                                    return <Cell key={`cell-${index}`} fill={themeColor} fillOpacity={0.8} stroke={themeColor} strokeWidth={1} />;
                                })}
                            </Scatter>
                        </ScatterChart>
                    )}
                </ResponsiveContainer>
            </div>
            
            {/* Legend / Insight Text */}
            <div className="mt-4 pt-4 border-t border-slate-100 text-[10px] text-slate-400 font-mono flex justify-between">
                <span>
                    {mode === 'theme' && "OBSERVATION: 'Stoic Resilience' generates the highest aggregate volume."}
                    {mode === 'emotion' && "OBSERVATION: High resonance appears in both extremes (Hope & Despair), less in neutral."}
                    {mode === 'structure' && "OBSERVATION: Short punches (<50 chars) and deep dives (>100 chars) outperform mid-length."}
                </span>
                <span className="uppercase tracking-widest">N=11 Signals</span>
            </div>
        </div>
    );
};

// --- CHART 2: SONIC FINGERPRINT ---
export const SonicFingerprintChart: React.FC<ChartProps> = ({ data }) => {
  const processedData = useMemo(() => {
    // Add a 'fill' property for coloring
    return data.map(d => ({
      ...d,
      fill: d.commentVol > 25 ? THEME_COLORS.highlight : '#334155', // Rose or Slate-700
    }));
  }, [data]);

  return (
    <div className="w-full h-[400px] bg-slate-900 rounded-xl shadow-sm border border-slate-800 p-6 flex flex-col items-center justify-center relative overflow-hidden group">
      <div className="absolute top-4 left-6 z-10">
        <h4 className="font-serif font-bold text-lg text-white">2. The Sonic Fingerprint</h4>
        <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">Analysis: Gestalt Shape</p>
      </div>
      
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Clock Metaphor Markers */}
        <div className="absolute top-[10%] text-[9px] font-mono text-slate-600 uppercase tracking-widest">Start</div>
        <div className="absolute bottom-[10%] text-[9px] font-mono text-slate-600 uppercase tracking-widest">End</div>

        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart 
            cx="50%" 
            cy="50%" 
            innerRadius="30%" 
            outerRadius="100%" 
            barSize={10} 
            data={processedData}
            startAngle={180} 
            endAngle={-180}
          >
            {/* This axis is needed to keep bars in order? Actually RadialBarChart uses data order by default */}
            <RadialBar
              label={{ position: 'outside', fill: '#94a3b8', fontSize: 9, formatter: (val: any) => '' }} // Hide default labels, too messy
              background={{ fill: '#1e293b' }}
              dataKey="commentVol"
              cornerRadius={5}
            />
            <Tooltip 
                cursor={false}
                content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                        const d = payload[0].payload;
                        return (
                            <div className="bg-white/90 backdrop-blur text-slate-900 p-2 rounded text-xs font-bold shadow-lg border-l-4 border-rose-500">
                                <div className="text-[9px] text-slate-500 font-mono">T+{d.quoteEndDisplay}</div>
                                Q{d.quoteId}: {d.commentVol} Impact
                            </div>
                        )
                    }
                    return null;
                }}
            />
          </RadialBarChart>
        </ResponsiveContainer>
        
        {/* Vinyl Center Label */}
        <div className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-slate-800 to-slate-950 border border-slate-700 flex items-center justify-center shadow-inner pointer-events-none group-hover:scale-110 transition-transform duration-500">
            <div className="text-center">
                <div className="text-[8px] text-slate-500 font-mono uppercase tracking-widest mb-1">EPISODE</div>
                <div className="text-2xl font-serif font-bold text-slate-200">37</div>
            </div>
        </div>
      </div>
    </div>
  );
};

// --- CHART 3: CUMULATIVE LOAD (Composed) ---
export const CumulativeLoadChart: React.FC<ChartProps> = ({ data }) => {
  const processedData = useMemo(() => {
    let runningTotal = 0;
    return data.map(d => {
      runningTotal += d.commentVol;
      return {
        ...d,
        cumulative: runningTotal
      };
    });
  }, [data]);

  return (
    <div className="w-full h-[400px] bg-white rounded-xl shadow-sm border border-slate-200 p-6">
       <div className="mb-4">
        <h4 className="font-serif font-bold text-lg text-slate-900">3. Cumulative Emotional Load</h4>
        <p className="text-xs text-slate-500 font-mono uppercase tracking-wider">Analysis: Momentum & Velocity</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart
          data={processedData}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorCumulative" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={THEME_COLORS.accent} stopOpacity={0.2}/>
              <stop offset="95%" stopColor={THEME_COLORS.accent} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis 
            dataKey="seconds" 
            tickFormatter={(val) => `${Math.floor(val/60)}m`}
            stroke="#94a3b8"
            tick={{ fontSize: 10, fontFamily: 'monospace' }}
          />
          <YAxis 
             stroke="#94a3b8"
             tick={{ fontSize: 10, fontFamily: 'monospace' }}
             label={{ value: 'Total Engagement', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#94a3b8' }}
          />
          <Tooltip 
             content={({ active, payload }) => {
                 if (active && payload && payload.length) {
                     const d = payload[0].payload;
                     return (
                         <div className="bg-white p-3 shadow-xl border border-slate-100 rounded z-50">
                             <div className="text-xs text-slate-500 font-mono mb-1">T+{d.quoteEndDisplay}</div>
                             <div className="font-bold text-slate-900 text-lg">{d.cumulative} <span className="text-xs font-normal text-slate-400">Total</span></div>
                             <div className="text-xs text-rose-500 font-bold mt-1 bg-rose-50 px-1.5 py-0.5 rounded inline-block">
                                 +{d.commentVol} New Signal
                             </div>
                             <div className="mt-2 text-[10px] text-slate-400 max-w-[150px]">
                                "{d.quote.substring(0,30)}..."
                             </div>
                         </div>
                     )
                 }
                 return null;
             }}
          />
          {/* The Mountain (History) */}
          <Area 
            type="monotone" 
            dataKey="cumulative" 
            stroke={THEME_COLORS.accent} 
            fillOpacity={1} 
            fill="url(#colorCumulative)" 
            strokeWidth={2}
          />
          
          {/* The Events (Triggers) - Placed on the line */}
          <Scatter 
            dataKey="cumulative" 
            fill="white" 
            stroke={THEME_COLORS.highlight} 
            strokeWidth={2}
            shape={(props: any) => {
                const { cx, cy, payload } = props;
                // Scale radius by individual volume impact
                const r = payload.commentVol > 20 ? 6 : 3;
                return <circle cx={cx} cy={cy} r={r} fill="white" stroke={THEME_COLORS.highlight} strokeWidth={2} />
            }}
          />
        </ComposedChart>
      </ResponsiveContainer>
      <div className="mt-2 flex justify-center items-center gap-6 text-[10px] text-slate-400">
          <div className="flex items-center gap-1">
              <span className="w-4 h-0.5 bg-sky-500"></span> Slope = Momentum
          </div>
          <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full border-2 border-rose-500"></span> Dot Size = Trigger Strength
          </div>
      </div>
    </div>
  );
};