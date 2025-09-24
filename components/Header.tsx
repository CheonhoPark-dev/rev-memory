
import React from 'react';
import { MemorizationMode, Range } from '../types';

interface HeaderProps {
    currentChapter: number;
    chapters: number[];
    onChapterChange: (chapter: number) => void;
    currentMode: MemorizationMode;
    onModeChange: (mode: MemorizationMode) => void;
    currentRange: Range;
    rangeIndex: number;
    totalRanges: number;
    onNext: () => void;
    onPrev: () => void;
    onSettingsClick: () => void;
    progressCount: number;
}

const ChevronLeftIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
    </svg>
);

const ChevronRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
    </svg>
);

const SettingsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
    </svg>
);


export const Header: React.FC<HeaderProps> = ({
    currentChapter, chapters, onChapterChange, currentMode, onModeChange, currentRange, rangeIndex, totalRanges, onNext, onPrev, onSettingsClick, progressCount
}) => {
    return (
        <header className="sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-md z-10">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <h1 className="text-xl md:text-2xl font-bold text-sky-600 dark:text-sky-400">요한계시록 암송</h1>
                    <div className="flex items-center space-x-2 md:space-x-4">
                        <select
                            value={currentChapter}
                            onChange={(e) => onChapterChange(Number(e.target.value))}
                            className="bg-slate-200 dark:bg-slate-700 border-none rounded-md px-2 py-1 text-sm md:text-base focus:ring-2 focus:ring-sky-500"
                        >
                            {chapters.map(ch => <option key={ch} value={ch}>{ch}장</option>)}
                        </select>
                        <button onClick={onSettingsClick} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            <SettingsIcon className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between pb-3 space-y-2 sm:space-y-0">
                    <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-sm">
                        {Object.values(MemorizationMode).map(mode => (
                            <button
                                key={mode}
                                onClick={() => onModeChange(mode)}
                                className={`px-3 py-1 rounded-full transition-colors ${currentMode === mode ? 'bg-sky-500 text-white font-semibold' : 'hover:bg-sky-100 dark:hover:bg-slate-700'}`}
                            >
                                {mode}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center">
                        <button onClick={onPrev} disabled={rangeIndex === 0} className="p-2 rounded-full disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            <ChevronLeftIcon className="w-5 h-5" />
                        </button>
                        <div className="text-center font-mono w-24">
                            <span>{currentRange.start}{currentRange.start !== currentRange.end && `-${currentRange.end}`}절</span>
                            <div className="text-xs text-slate-500">{rangeIndex + 1} / {totalRanges}</div>
                        </div>
                        <button onClick={onNext} disabled={rangeIndex >= totalRanges - 1} className="p-2 rounded-full disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            <ChevronRightIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>
                 <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
                    <div className="bg-sky-500 h-1.5 rounded-full" style={{ width: `${(progressCount / totalRanges) * 100}%` }}></div>
                </div>
                <div className="h-2"></div>
            </div>
        </header>
    );
};
