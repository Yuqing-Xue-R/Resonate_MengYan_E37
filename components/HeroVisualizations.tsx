import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  ScatterChart,
  Scatter,
  ZAxis,
  ReferenceLine
} from 'recharts';
import { ChartProps, QuoteData } from '../types';

// --- SHARED HELPERS ---
const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
};

// --- SHARED COMPONENTS ---

// 1. The Floating Detail Card (In-Place Reveal)
interface OverlayProps {
    quote: QuoteData;
    onClose: () => void;
    onViewArtifact: (id: number) => void;
    themeStyles: {
        border: string;
        bg: string;
        glow: string;
        textTitle: string;
        textLabel: string;
        badgeBg: string;
        badgeBorder: string;
        badgeText: string;
        buttonText: string;
        blob: string;
        textBody: string;
        divider: string;
    };
    title: string;
}

const HeroOverlay: React.FC<OverlayProps> = ({ quote, onClose, onViewArtifact, themeStyles, title }) => {
    const t = themeStyles;

    return (
        <div className="absolute top-4 right-4 z-50 max-w-sm w-full md:w-[400px] animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-300 origin-top-right">
            <div className={`${t.bg} backdrop-blur-xl border ${t.border} p-5 rounded-lg ${t.glow} relative overflow-hidden group shadow-2xl`}>
                
                {/* Glowing Border effect */}
                <div className={`absolute inset-0 border ${t.border} rounded-lg pointer-events-none`}></div>
                
                <div className="flex justify-between items-start mb-3 relative z-10">
                    <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-mono ${t.badgeText} ${t.badgeBg} px-1.5 py-0.5 rounded border ${t.badgeBorder} shadow-sm`}>
                            {quote.quoteEndDisplay}
                        </span>
                        <span className={`text-xs font-bold ${t.textTitle} uppercase tracking-widest opacity-80`}>
                            {title}
                        </span>
                    </div>
                    <button 
                        onClick={(e) => { e.stopPropagation(); onClose(); }}
                        className={`${t.buttonText} hover:opacity-100 opacity-60 transition-opacity`}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                    </button>
                </div>

                <p className={`font-serif text-lg leading-relaxed ${t.textBody} text-shadow-sm relative z-10`}>
                    “{quote.quote}”
                </p>

                <div className={`mt-4 pt-3 border-t ${t.divider} flex justify-between items-end relative z-10`}>
                    <div className={`text-[10px] ${t.textLabel} font-mono font-bold`}>
                        Resonance: {quote.commentVol}
                    </div>
                    <button 
                        onClick={() => onViewArtifact(quote.quoteId)}
                        className={`text-[10px] font-bold ${t.buttonText} hover:underline uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all`}
                    >
                        View Artifact <span className="text-lg leading-3">→</span>
                    </button>
                </div>

                {/* Background sheen */}
                <div className={`absolute -top-10 -right-10 w-32 h-32 ${t.blob} rounded-full blur-2xl pointer-events-none`}></div>
            </div>
        </div>
    );
};

// 2. Simple Tooltip for hover states
const CustomHeroTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const d = payload[0].payload;
        const quoteData = d.payload || d; 
        
        return (
            <div className="bg-slate-900/90 backdrop-blur-md text-white p-2 rounded shadow-xl border border-slate-700 text-[10px] z-[60]">
                <span className="font-bold opacity-80">T+{formatTime(quoteData.seconds)}</span>
                <span className="mx-2 text-slate-500">|</span>
                <span>Vol: {quoteData.commentVol}</span>
            </div>
        );
    }
    return null;
};

// --- SPEED CONTROL DEFINITIONS ---
type SpeedType = 'slow' | 'normal' | 'fast';
const SPEED_CONFIG = {
    slow: { label: 'Zen', durationMult: 3.0, tooltip: 'Slow & Meditative' },
    normal: { label: 'Flow', durationMult: 1.5, tooltip: 'Balanced Rhythm' },
    fast: { label: 'Flash', durationMult: 0.8, tooltip: 'Rapid Data Pulse' }
};

// --- UNIFIED CONTROL BAR (PILL DESIGN) ---
interface ControlBarProps {
    themes: { id: string; color: string; label: string }[];
    currentTheme: string;
    onThemeChange: (id: any) => void;
    currentSpeed: SpeedType;
    onSpeedChange: (s: SpeedType) => void;
    textColorClass?: string;
}

const ChartControlBar: React.FC<ControlBarProps> = ({ 
    themes, 
    currentTheme, 
    onThemeChange, 
    currentSpeed, 
    onSpeedChange,
    textColorClass = 'text-slate-400'
}) => {
    return (
        <div className="flex items-center gap-4 bg-slate-900/30 backdrop-blur-md p-1.5 rounded-full border border-white/10 shadow-sm transition-all hover:bg-slate-900/50">
            {/* Theme Toggles (Left Side) */}
            <div className="flex gap-1.5 pl-1">
                {themes.map((t) => (
                    <button
                        key={t.id}
                        onClick={() => onThemeChange(t.id)}
                        className={`w-4 h-4 rounded-full border border-white/20 transition-all duration-300 ${
                            currentTheme === t.id 
                            ? 'scale-110 ring-2 ring-offset-1 ring-offset-transparent ring-white/60' 
                            : 'opacity-60 hover:opacity-100 hover:scale-105'
                        }`}
                        style={{ backgroundColor: t.color }}
                        title={t.label}
                    />
                ))}
            </div>

            {/* Vertical Divider */}
            <div className="w-px h-3 bg-white/20"></div>

            {/* Speed Toggles (Right Side) */}
            <div className="flex gap-0.5 pr-1">
                {(['slow', 'normal', 'fast'] as SpeedType[]).map((s) => (
                    <button
                        key={s}
                        onClick={() => onSpeedChange(s)}
                        className={`px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider rounded-sm transition-all duration-200 ${
                            currentSpeed === s 
                            ? 'bg-white text-slate-900 font-bold shadow-sm' 
                            : `${textColorClass} opacity-70 hover:bg-white/10 hover:opacity-100 hover:text-white`
                        }`}
                        title={SPEED_CONFIG[s].tooltip}
                    >
                        {SPEED_CONFIG[s].label}
                    </button>
                ))}
            </div>
        </div>
    );
};


// --- OPTION 1: THE PULSE (Sonic Wave) ---
type EKGTheme = 'rose' | 'emerald' | 'violet';

// Helper to track click coordinates
interface ClickCoords {
    x: number;
    y: number;
}

export const HeroEKG: React.FC<ChartProps> = ({ data, onQuoteClick }) => {
    const [selectedQuote, setSelectedQuote] = useState<QuoteData | null>(null);
    const [theme, setTheme] = useState<EKGTheme>('rose');
    const [speed, setSpeed] = useState<SpeedType>('normal');
    
    // New state for click animation
    const [clickCoords, setClickCoords] = useState<ClickCoords | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const themeConfig = {
        rose: {
            bg: 'bg-slate-950',
            stroke: '#f43f5e', // Rose 500
            gradientStart: '#f43f5e',
            gradientEnd: '#881337',
            textColor: 'text-rose-500',
            pulseColor: 'bg-rose-500',
            uiText: 'text-rose-200',
            lineColor: 'rgba(244, 63, 94, 0.4)',
            overlay: {
                border: 'border-rose-500/30', bg: 'bg-rose-950/80', glow: 'shadow-[0_0_30px_rgba(244,63,94,0.15)]',
                textTitle: 'text-rose-100', textLabel: 'text-rose-400', badgeBg: 'bg-rose-500/20', badgeBorder: 'border-rose-500/30',
                badgeText: 'text-rose-300', buttonText: 'text-rose-300', blob: 'bg-rose-500/10', textBody: 'text-rose-50', divider: 'border-white/10'
            }
        },
        emerald: {
            bg: 'bg-black',
            stroke: '#10b981', // Emerald 500
            gradientStart: '#10b981',
            gradientEnd: '#064e3b',
            textColor: 'text-emerald-500',
            pulseColor: 'bg-emerald-500',
            uiText: 'text-emerald-200',
            lineColor: 'rgba(16, 185, 129, 0.4)',
            overlay: {
                border: 'border-emerald-500/30', bg: 'bg-slate-950/90', glow: 'shadow-[0_0_30px_rgba(16,185,129,0.15)]',
                textTitle: 'text-emerald-100', textLabel: 'text-emerald-400', badgeBg: 'bg-emerald-500/20', badgeBorder: 'border-emerald-500/30',
                badgeText: 'text-emerald-300', buttonText: 'text-emerald-300', blob: 'bg-emerald-500/10', textBody: 'text-emerald-50', divider: 'border-white/10'
            }
        },
        violet: {
            bg: 'bg-[#1e1b4b]', // Deep Indigo
            stroke: '#a78bfa', // Violet 400
            gradientStart: '#a78bfa',
            gradientEnd: '#4c1d95',
            textColor: 'text-violet-400',
            pulseColor: 'bg-violet-400',
            uiText: 'text-violet-200',
            lineColor: 'rgba(167, 139, 250, 0.4)',
            overlay: {
                border: 'border-violet-500/30', bg: 'bg-[#2e1065]/80', glow: 'shadow-[0_0_30px_rgba(167,139,250,0.2)]',
                textTitle: 'text-violet-100', textLabel: 'text-violet-300', badgeBg: 'bg-violet-500/20', badgeBorder: 'border-violet-500/30',
                badgeText: 'text-violet-200', buttonText: 'text-violet-200', blob: 'bg-violet-500/10', textBody: 'text-violet-50', divider: 'border-white/10'
            }
        }
    };
    
    const t = themeConfig[theme];
    const baseDuration = 1500;
    const currentDuration = baseDuration * SPEED_CONFIG[speed].durationMult;

    // Create a mirrored waveform (audio visualizer style)
    const waveData = useMemo(() => {
        const points: any[] = [];
        const maxTime = Math.max(...data.map(d => d.seconds));
        points.push({ seconds: 0, val: 0.5, negVal: -0.5, quoteId: 0 }); // minimal thickness
        data.forEach(d => {
            // Create a "Gaussian" burst around each point
            points.push({ seconds: d.seconds - 12, val: 0.5, negVal: -0.5, quoteId: 0 });
            points.push({ seconds: d.seconds - 6, val: d.commentVol * 0.3, negVal: -(d.commentVol * 0.3), quoteId: 0 });
            points.push({ ...d, val: d.commentVol, negVal: -d.commentVol }); // Peak
            points.push({ seconds: d.seconds + 6, val: d.commentVol * 0.3, negVal: -(d.commentVol * 0.3), quoteId: 0 });
            points.push({ seconds: d.seconds + 12, val: 0.5, negVal: -0.5, quoteId: 0 });
        });
        points.push({ seconds: maxTime + 60, val: 0.5, negVal: -0.5, quoteId: 0 });
        return points.sort((a,b) => a.seconds - b.seconds);
    }, [data]);

    const handleChartClick = (e: any) => {
        if (e && e.activePayload && e.activePayload[0]) {
            const dataPoint = e.activePayload[0].payload;
            if (dataPoint.quoteId) {
                // Calculate click coordinates relative to the container
                if (e.activeCoordinate) {
                    setClickCoords(e.activeCoordinate);
                }
                setSelectedQuote(dataPoint);
            }
        }
    };

    const handleReset = () => {
        setSelectedQuote(null);
        setClickCoords(null);
    }

    return (
        <div 
            ref={containerRef}
            className={`w-full h-[350px] ${t.bg} rounded-xl relative overflow-hidden border border-white/5 shadow-2xl group flex flex-col animate-fade-scale transition-colors duration-700`}>
             
             {/* Header */}
            <div className="absolute top-6 left-6 z-10 pointer-events-none">
                 <h3 className={`${t.textColor} font-serif font-bold text-2xl flex items-center gap-3 shadow-black drop-shadow-md transition-colors duration-500`}>
                     <span className="flex gap-1 h-3 items-end">
                        <span className={`w-1 h-2 ${t.pulseColor} animate-[pulse_1s_ease-in-out_infinite]`}></span>
                        <span className={`w-1 h-3 ${t.pulseColor} animate-[pulse_1.5s_ease-in-out_infinite]`}></span>
                        <span className={`w-1 h-1 ${t.pulseColor} animate-[pulse_0.8s_ease-in-out_infinite]`}></span>
                     </span>
                     Sonic Resonance
                 </h3>
                 <p className="text-slate-500 font-mono text-xs mt-1 uppercase tracking-widest pl-7">Voiceprint Intensity Map</p>
            </div>

            {/* Controls */}
            <div className="absolute top-6 right-6 z-30">
                <ChartControlBar 
                    themes={[
                        { id: 'rose', color: '#f43f5e', label: 'Vitality' },
                        { id: 'emerald', color: '#10b981', label: 'Cyber' },
                        { id: 'violet', color: '#8b5cf6', label: 'Dream' }
                    ]}
                    currentTheme={theme}
                    onThemeChange={setTheme}
                    currentSpeed={speed}
                    onSpeedChange={setSpeed}
                    textColorClass={t.uiText}
                />
            </div>

            {/* FOCUS ANIMATION LAYER (SVG) */}
            {selectedQuote && clickCoords && (
                <div className="absolute inset-0 z-20 pointer-events-none">
                    <svg width="100%" height="100%" className="w-full h-full">
                         {/* 1. Target Lock Ring at Click Point */}
                        <g transform={`translate(${clickCoords.x}, ${clickCoords.y})`}>
                            <circle r="20" fill="none" stroke={t.stroke} strokeWidth="1" className="animate-[ping_0.5s_cubic-bezier(0,0,0.2,1)_1]" />
                            <circle r="4" fill={t.stroke} className="animate-[bounce_0.5s_infinite]" />
                            {/* Brackets */}
                            <path d="M-10,-10 L-5,-10 M-10,-10 L-10,-5" fill="none" stroke={t.stroke} strokeWidth="2" className="animate-in zoom-in duration-300" />
                            <path d="M10,-10 L5,-10 M10,-10 L10,-5" fill="none" stroke={t.stroke} strokeWidth="2" className="animate-in zoom-in duration-300" />
                            <path d="M-10,10 L-5,10 M-10,10 L-10,5" fill="none" stroke={t.stroke} strokeWidth="2" className="animate-in zoom-in duration-300" />
                            <path d="M10,10 L5,10 M10,10 L10,5" fill="none" stroke={t.stroke} strokeWidth="2" className="animate-in zoom-in duration-300" />
                        </g>

                        {/* 2. Connection Beam Line to Top-Right Overlay */}
                        <line 
                            x1={clickCoords.x} 
                            y1={clickCoords.y} 
                            x2="90%" 
                            y2="10%" 
                            stroke={t.lineColor} 
                            strokeWidth="1" 
                            strokeDasharray="4 4"
                            className="animate-[dash_1s_linear_infinite]"
                        />
                    </svg>
                </div>
            )}

            {/* Overlay */}
            {selectedQuote && (
                <HeroOverlay 
                    quote={selectedQuote} 
                    onClose={handleReset} 
                    onViewArtifact={onQuoteClick!}
                    themeStyles={t.overlay}
                    title="Audio Spike"
                />
            )}

            <div className="flex-grow w-full h-full relative z-0">
                <ResponsiveContainer width="100%" height="100%" key={`${theme}-${speed}`}>
                    <AreaChart 
                        data={waveData} 
                        margin={{ top: 80, right: 0, left: 0, bottom: 0 }} 
                        onClick={handleChartClick}
                    >
                        <defs>
                            <linearGradient id={`waveGradientTop-${theme}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={t.gradientStart} stopOpacity={1}/>
                                <stop offset="100%" stopColor={t.gradientEnd} stopOpacity={0.1}/>
                            </linearGradient>
                            <linearGradient id={`waveGradientBottom-${theme}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={t.gradientEnd} stopOpacity={0.1}/>
                                <stop offset="100%" stopColor={t.gradientStart} stopOpacity={1}/>
                            </linearGradient>
                        </defs>
                        
                        <ReferenceLine y={0} stroke="#334155" strokeWidth={1} strokeOpacity={0.5} />
                        
                        <XAxis 
                            dataKey="seconds" 
                            type="number" 
                            domain={['dataMin', 'dataMax']}
                            tickFormatter={formatTime} 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fontFamily: 'monospace', fill: '#475569' }}
                            interval="preserveStartEnd"
                            minTickGap={60}
                            dy={-10}
                            scale="linear"
                        />
                        <Tooltip content={<CustomHeroTooltip />} cursor={{ stroke: t.stroke, strokeWidth: 1, strokeDasharray: '3 3' }} />

                        <Area 
                            type="monotone" 
                            dataKey="val" 
                            stroke={t.stroke} 
                            strokeWidth={2} 
                            fill={`url(#waveGradientTop-${theme})`} 
                            isAnimationActive={true}
                            animationDuration={currentDuration}
                            activeDot={{ r: 6, fill: '#fff', stroke: t.stroke }}
                            style={{ cursor: 'pointer' }}
                        />
                        <Area 
                            type="monotone" 
                            dataKey="negVal" 
                            stroke={t.stroke} 
                            strokeWidth={1} 
                            fill={`url(#waveGradientBottom-${theme})`} 
                            isAnimationActive={true}
                            animationDuration={currentDuration}
                            activeDot={false}
                            style={{ opacity: 0.6, pointerEvents: 'none' }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

// --- OPTION 2: THE LUMINOSITY (Light Beams) ---
type LuminosityTheme = 'indigo' | 'amber' | 'monochrome';

export const HeroLuminosity: React.FC<ChartProps> = ({ data, onQuoteClick }) => {
    const [selectedQuote, setSelectedQuote] = useState<QuoteData | null>(null);
    const [theme, setTheme] = useState<LuminosityTheme>('indigo');
    const [speed, setSpeed] = useState<SpeedType>('normal');

    const themeConfig = {
        indigo: { // Deep Sea
            bg: 'bg-slate-900',
            titleGradient: 'from-indigo-100 to-indigo-500',
            subtitle: 'text-indigo-400/60',
            beamColor: '#818cf8', // Indigo 400
            beamGradientStart: '#818cf8',
            floor: 'from-indigo-900/40',
            uiText: 'text-indigo-200',
            overlay: {
                border: 'border-indigo-500/30', bg: 'bg-slate-950/80', glow: 'shadow-[0_0_30px_rgba(79,70,229,0.15)]',
                textTitle: 'text-indigo-100', textLabel: 'text-indigo-400', badgeBg: 'bg-indigo-500/20', badgeBorder: 'border-indigo-500/30',
                badgeText: 'text-indigo-300', buttonText: 'text-indigo-300', blob: 'bg-indigo-500/10', textBody: 'text-indigo-50', divider: 'border-white/10'
            }
        },
        amber: { // Sunrise
            bg: 'bg-[#1c1917]', // Warm Black
            titleGradient: 'from-amber-100 to-orange-500',
            subtitle: 'text-amber-400/60',
            beamColor: '#fbbf24', // Amber 400
            beamGradientStart: '#f59e0b',
            floor: 'from-orange-900/40',
            uiText: 'text-amber-200',
            overlay: {
                border: 'border-amber-500/30', bg: 'bg-stone-950/90', glow: 'shadow-[0_0_30px_rgba(245,158,11,0.2)]',
                textTitle: 'text-amber-100', textLabel: 'text-amber-400', badgeBg: 'bg-amber-500/20', badgeBorder: 'border-amber-500/30',
                badgeText: 'text-amber-300', buttonText: 'text-amber-300', blob: 'bg-amber-500/10', textBody: 'text-amber-50', divider: 'border-white/10'
            }
        },
        monochrome: { // Noir
            bg: 'bg-neutral-900', 
            titleGradient: 'from-white to-neutral-500',
            subtitle: 'text-neutral-500',
            beamColor: '#e5e5e5', // Neutral 200
            beamGradientStart: '#a3a3a3',
            floor: 'from-neutral-800/40',
            uiText: 'text-neutral-300',
            overlay: {
                border: 'border-neutral-500/30', bg: 'bg-neutral-950/90', glow: 'shadow-[0_0_30px_rgba(255,255,255,0.1)]',
                textTitle: 'text-white', textLabel: 'text-neutral-400', badgeBg: 'bg-neutral-500/20', badgeBorder: 'border-neutral-500/30',
                badgeText: 'text-neutral-300', buttonText: 'text-neutral-300', blob: 'bg-white/5', textBody: 'text-neutral-50', divider: 'border-white/10'
            }
        }
    };

    const t = themeConfig[theme];
    const baseDuration = 1500;
    const currentDuration = baseDuration * SPEED_CONFIG[speed].durationMult;

    return (
        <div className={`w-full h-[400px] ${t.bg} rounded-xl relative overflow-hidden border border-white/5 shadow-2xl flex flex-col animate-fade-scale transition-colors duration-700`}>
             
             {/* Header Layer */}
             <div className="absolute top-6 left-6 z-10 pointer-events-none">
                 <h3 className={`text-transparent bg-clip-text bg-gradient-to-r ${t.titleGradient} font-serif font-bold text-2xl transition-all duration-700`}>
                     Architecture of Epiphany
                 </h3>
                 <p className={`${t.subtitle} font-mono text-xs mt-1 uppercase tracking-widest transition-colors duration-700`}>Illuminating the Collective Unconscious</p>
            </div>

            {/* Controls */}
            <div className="absolute top-6 right-6 z-30">
                <ChartControlBar 
                    themes={[
                        { id: 'indigo', color: '#6366f1', label: 'Deep Sea' },
                        { id: 'amber', color: '#f59e0b', label: 'Sunrise' },
                        { id: 'monochrome', color: '#e5e5e5', label: 'Noir' }
                    ]}
                    currentTheme={theme}
                    onThemeChange={setTheme}
                    currentSpeed={speed}
                    onSpeedChange={setSpeed}
                    textColorClass={t.uiText}
                />
            </div>

            {selectedQuote && (
                <HeroOverlay 
                    quote={selectedQuote} 
                    onClose={() => setSelectedQuote(null)} 
                    onViewArtifact={onQuoteClick!}
                    themeStyles={t.overlay}
                    title="Resonance Peak"
                />
            )}

            <div className="flex-grow w-full h-full relative z-0">
                <ResponsiveContainer width="100%" height="100%" key={`${theme}-${speed}`}>
                    <BarChart 
                        data={data} 
                        barCategoryGap="5%" 
                        margin={{ top: 60, right: 0, left: 0, bottom: 0 }}
                        onClick={() => setSelectedQuote(null)}
                    >
                        <defs>
                            <linearGradient id={`beamGradient-${theme}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#ffffff" stopOpacity={0.9}/>
                                <stop offset="60%" stopColor={t.beamGradientStart} stopOpacity={0.2}/>
                                <stop offset="100%" stopColor={t.beamGradientStart} stopOpacity={0}/>
                            </linearGradient>
                            <filter id="glowBlur" x="-50%" y="-50%" width="200%" height="200%">
                                <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
                                <feMerge>
                                    <feMergeNode in="coloredBlur"/>
                                    <feMergeNode in="SourceGraphic"/>
                                </feMerge>
                            </filter>
                        </defs>
                        <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} content={<CustomHeroTooltip />} />
                        
                        <XAxis 
                            dataKey="seconds" 
                            tickFormatter={formatTime} 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fontFamily: 'monospace', fill: t.beamColor, opacity: 0.7 }}
                            interval="preserveStartEnd"
                            minTickGap={30}
                            dy={-5}
                            type="category" 
                        />

                        <Bar 
                            dataKey="commentVol" 
                            radius={[2, 2, 0, 0]}
                            onClick={(d, index, e) => {
                                if (e && e.stopPropagation) e.stopPropagation();
                                setSelectedQuote(d.payload);
                            }}
                            className="cursor-pointer"
                            animationDuration={currentDuration}
                        >
                            {data.map((entry, index) => {
                                const isSelected = selectedQuote?.quoteId === entry.quoteId;
                                return (
                                    <Cell 
                                        key={`cell-${index}`} 
                                        fill={isSelected ? "#ffffff" : `url(#beamGradient-${theme})`}
                                        style={{ 
                                            filter: isSelected ? 'drop-shadow(0 0 10px white)' : 'url(#glowBlur)',
                                            opacity: (selectedQuote && !isSelected) ? 0.3 : 1, 
                                            transition: 'fill 0.5s, opacity 0.3s'
                                        }}
                                        stroke="none"
                                    />
                                );
                            })}
                        </Bar>
                        
                        <ReferenceLine y={0} stroke={t.beamColor} strokeOpacity={0.3} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            
            {/* Ambient Floor Glow */}
            <div className={`absolute bottom-0 left-0 w-full h-1/4 bg-gradient-to-t ${t.floor} to-transparent pointer-events-none z-0 transition-colors duration-700`}></div>
        </div>
    );
};

// --- OPTION 3: THE STARDUST (Redesigned: "Starry Ocean") ---
type StardustTheme = 'deep-space' | 'nebula' | 'midnight';

export const HeroStardust: React.FC<ChartProps> = ({ data, onQuoteClick }) => {
    const [selectedQuote, setSelectedQuote] = useState<QuoteData | null>(null);
    const [theme, setTheme] = useState<StardustTheme>('deep-space');
    const [speed, setSpeed] = useState<SpeedType>('normal');
    // For clicking animation
    const [clickCoords, setClickCoords] = useState<ClickCoords | null>(null);

    const themeConfig = {
        'deep-space': { 
            bg: 'bg-slate-950',
            bgGradient: 'radial-gradient(circle at 50% 0%, #1e1b4b 0%, #020617 70%)',
            starFill: '#fff',
            starGlow: 'rgba(99, 102, 241, 0.6)', // Indigo glow
            uiText: 'text-indigo-200',
            title: 'text-white',
            subtitle: 'text-indigo-400',
            lineColor: 'rgba(99, 102, 241, 0.3)',
            overlay: {
                border: 'border-indigo-500/30', bg: 'bg-[#0f172a]/90', glow: 'shadow-[0_0_30px_rgba(99,102,241,0.2)]',
                textTitle: 'text-indigo-100', textLabel: 'text-indigo-300', badgeBg: 'bg-indigo-950', badgeBorder: 'border-indigo-800',
                badgeText: 'text-indigo-200', buttonText: 'text-indigo-300', blob: 'bg-indigo-500/10', textBody: 'text-indigo-50', divider: 'border-indigo-900'
            }
        },
        'nebula': { 
            bg: 'bg-[#2e1065]', // Violet
            bgGradient: 'radial-gradient(circle at 60% 20%, #4c1d95 0%, #0f172a 80%)',
            starFill: '#fcd34d', // Amber
            starGlow: 'rgba(217, 70, 239, 0.5)', // Fuchsia glow
            uiText: 'text-fuchsia-200',
            title: 'text-fuchsia-100',
            subtitle: 'text-fuchsia-400',
            lineColor: 'rgba(240, 171, 252, 0.3)',
            overlay: {
                border: 'border-fuchsia-500/30', bg: 'bg-[#2e1065]/90', glow: 'shadow-[0_0_30px_rgba(217,70,239,0.2)]',
                textTitle: 'text-fuchsia-100', textLabel: 'text-amber-300', badgeBg: 'bg-fuchsia-950', badgeBorder: 'border-fuchsia-800',
                badgeText: 'text-fuchsia-200', buttonText: 'text-amber-300', blob: 'bg-fuchsia-500/10', textBody: 'text-fuchsia-50', divider: 'border-fuchsia-900'
            }
        },
        'midnight': { 
            bg: 'bg-slate-900',
            bgGradient: 'radial-gradient(circle at 30% 80%, #0f172a 0%, #020617 80%)',
            starFill: '#22d3ee', // Cyan
            starGlow: 'rgba(34, 211, 238, 0.4)',
            uiText: 'text-cyan-200',
            title: 'text-cyan-50',
            subtitle: 'text-cyan-600',
            lineColor: 'rgba(34, 211, 238, 0.3)',
            overlay: {
                border: 'border-cyan-500/30', bg: 'bg-[#083344]/90', glow: 'shadow-[0_0_30px_rgba(34,211,238,0.2)]',
                textTitle: 'text-cyan-100', textLabel: 'text-cyan-300', badgeBg: 'bg-cyan-950', badgeBorder: 'border-cyan-800',
                badgeText: 'text-cyan-200', buttonText: 'text-cyan-300', blob: 'bg-cyan-500/10', textBody: 'text-cyan-50', divider: 'border-cyan-900'
            }
        }
    };

    const t = themeConfig[theme];

    // 1. Generate Ambient Stars (Static background dust)
    const ambientStars = useMemo(() => {
        const stars = [];
        for (let i = 0; i < 150; i++) {
            stars.push({
                id: i,
                x: Math.random() * 100, // %
                y: Math.random() * 100, // %
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.1,
                animDuration: Math.random() * 3 + 2 // 2-5s
            });
        }
        return stars;
    }, []);

    // 2. Generate Data Stars (The Main Event)
    const stardustData = useMemo(() => data.map((d, i) => {
        // Deterministic pseudo-random placement but clustered towards center Y
        const hash = Math.sin(d.quoteId * 999) * 10000;
        // Bell-curve-ish distribution for "Galaxy Belt" feel
        const randY = 50 + ((hash - Math.floor(hash)) - 0.5) * 60; 
        return { ...d, y: randY };
    }), [data]);

    const handleStarClick = (d: any, coords: any) => {
        setSelectedQuote(d.payload);
        // Estimate coordinates if needed, but for scatter, we can pass event
    };

    return (
        <div 
            className={`w-full h-[350px] rounded-xl relative overflow-hidden border border-white/10 shadow-2xl group animate-fade-scale transition-all duration-1000`}
            style={{ background: t.bgGradient }}
        >
             
             {/* Layer 0: Ambient Starfield (Dust) */}
             <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {ambientStars.map((s) => (
                    <div 
                        key={s.id}
                        className="absolute rounded-full bg-white animate-pulse"
                        style={{
                            left: `${s.x}%`,
                            top: `${s.y}%`,
                            width: `${s.size}px`,
                            height: `${s.size}px`,
                            opacity: s.opacity,
                            animationDuration: `${s.animDuration}s`
                        }}
                    ></div>
                ))}
             </div>

             <div className="absolute top-6 left-6 z-10 pointer-events-none">
                 <h3 className={`${t.title} font-serif font-bold text-2xl transition-colors duration-500 drop-shadow-md`}>
                     The Starry Ocean
                 </h3>
                 <p className={`${t.subtitle} font-mono text-xs mt-1 uppercase tracking-widest transition-colors duration-500`}>Epiphanies Constellation</p>
            </div>

            {/* Controls */}
            <div className="absolute top-6 right-6 z-30">
                <ChartControlBar 
                    themes={[
                        { id: 'deep-space', color: '#1e1b4b', label: 'Deep Space' },
                        { id: 'nebula', color: '#4c1d95', label: 'Nebula' },
                        { id: 'midnight', color: '#0f172a', label: 'Midnight' }
                    ]}
                    currentTheme={theme}
                    onThemeChange={setTheme}
                    currentSpeed={speed}
                    onSpeedChange={setSpeed}
                    textColorClass={t.uiText}
                />
            </div>
            
            {/* Constellation Line (Dynamic SVG) */}
            {selectedQuote && clickCoords && (
                 <svg className="absolute inset-0 pointer-events-none z-20 w-full h-full">
                     <line 
                        x1={clickCoords.x} 
                        y1={clickCoords.y} 
                        x2="85%" // Aiming towards the overlay
                        y2="20%" 
                        stroke={t.lineColor} 
                        strokeWidth="1" 
                        strokeDasharray="5 5"
                        className="animate-[dash_2s_linear_infinite]"
                     />
                 </svg>
            )}

            {selectedQuote && (
                <HeroOverlay 
                    quote={selectedQuote} 
                    onClose={() => setSelectedQuote(null)} 
                    onViewArtifact={onQuoteClick!}
                    themeStyles={t.overlay}
                    title="Star Data"
                />
            )}

            <div className="absolute inset-0" onClick={() => setSelectedQuote(null)}>
                <div className="w-full h-full" key={`${theme}-${speed}`}>
                    <ResponsiveContainer width="100%" height="100%">
                        <ScatterChart 
                            margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
                            onClick={(e) => {
                                if (e && e.activeCoordinate) {
                                    setClickCoords(e.activeCoordinate);
                                }
                            }}
                        >
                            <XAxis 
                                type="number" 
                                dataKey="seconds" 
                                domain={['dataMin - 100', 'dataMax + 100']} 
                                hide // Hide Axis for immersion
                            />
                            <YAxis type="number" dataKey="y" domain={[0, 100]} hide />
                            <ZAxis type="number" dataKey="commentVol" range={[50, 400]} />
                            <Tooltip cursor={false} content={<CustomHeroTooltip />} />
                            
                            <Scatter 
                                key={`${theme}-${speed}`}
                                data={stardustData} 
                                isAnimationActive={false}
                                onClick={(d, index, e) => {
                                    if (e && e.stopPropagation) e.stopPropagation();
                                    setSelectedQuote(d.payload);
                                }}
                                shape={(props: any) => {
                                    const { cx, cy, payload } = props;
                                    const isSelected = selectedQuote?.quoteId === payload.quoteId;
                                    
                                    // Scale size
                                    const baseR = (payload.commentVol / 10 + 3);
                                    const r = isSelected ? baseR * 1.5 : baseR;
                                    
                                    // Floating Animation duration based on speed
                                    const floatDuration = speed === 'slow' ? '8s' : speed === 'normal' ? '5s' : '2s';
                                    const delay = `${payload.quoteId * 0.5}s`;

                                    return (
                                        <g className="cursor-pointer group">
                                            {/* We use a foreignObject or CSS to handle complex floating animation since SVG transform inside Recharts is tricky */}
                                            <style>
                                                {`
                                                    @keyframes float-${payload.quoteId} {
                                                        0%, 100% { transform: translate(0, 0); }
                                                        50% { transform: translate(0, -10px); }
                                                    }
                                                `}
                                            </style>
                                            
                                            <g style={{ animation: `float-${payload.quoteId} ${floatDuration} ease-in-out infinite`, animationDelay: delay }}>
                                                {/* Glow Halo */}
                                                <circle 
                                                    cx={cx} cy={cy} r={r * 4} 
                                                    fill={t.starGlow} 
                                                    opacity={isSelected ? 0.6 : 0.2}
                                                    className="transition-opacity duration-500"
                                                    style={{ filter: 'blur(8px)' }}
                                                />
                                                
                                                {/* Cross Flare for High Volume Stars */}
                                                {(payload.commentVol > 30 || isSelected) && (
                                                    <g stroke={t.starFill} strokeWidth={0.5} opacity={0.6}>
                                                        <line x1={cx - r*2} y1={cy} x2={cx + r*2} y2={cy} />
                                                        <line x1={cx} y1={cy - r*2} x2={cx} y2={cy + r*2} />
                                                    </g>
                                                )}
                                                
                                                {/* The Core Star */}
                                                <circle 
                                                    cx={cx} cy={cy} r={r} 
                                                    fill={isSelected ? '#fff' : t.starFill} 
                                                    className={`transition-all duration-300 drop-shadow-md ${isSelected ? 'scale-125' : 'hover:scale-110'}`}
                                                />
                                                
                                                {/* Connection Hint Ring */}
                                                {isSelected && (
                                                    <circle cx={cx} cy={cy} r={r + 15} stroke={t.starFill} strokeWidth={1} fill="none" className="animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite]" opacity={0.5} />
                                                )}
                                            </g>
                                        </g>
                                    )
                                }}
                            />
                        </ScatterChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};