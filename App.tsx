
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { revelationData } from './data/bibleData';
import { MemorizationMode, Verse, Chapter, Settings, Range, Progress } from './types';
import { Header } from './components/Header';
import { MemorizationWorkspace } from './components/MemorizationWorkspace';
import { SettingsModal } from './components/SettingsModal';

const generateRanges = (chapterData: Chapter, mode: MemorizationMode): Range[] => {
    if (!chapterData) return [];
    const versesCount = chapterData.verses.length;
    const ranges: Range[] = [];
    switch (mode) {
        case MemorizationMode.TwoVerses:
            for (let i = 1; i <= versesCount; i += 2) {
                ranges.push({ start: i, end: Math.min(i + 1, versesCount) });
            }
            break;
        case MemorizationMode.Cross:
            if (versesCount > 0) {
                ranges.push({ start: 1, end: 1 });
                for (let i = 2; i <= versesCount; i += 2) {
                    ranges.push({ start: i, end: Math.min(i + 1, versesCount) });
                }
            }
            break;
        case MemorizationMode.FiveVerses:
            for (let i = 1; i <= versesCount; i += 5) {
                ranges.push({ start: i, end: Math.min(i + 4, versesCount) });
            }
            break;
        case MemorizationMode.FullChapter:
            ranges.push({ start: 1, end: versesCount });
            break;
    }
    return ranges;
};


const App: React.FC = () => {
    const [settings, setSettings] = useState<Settings>(() => {
        const savedSettings = localStorage.getItem('memorizerSettings');
        return savedSettings ? JSON.parse(savedSettings) : {
            darkMode: false,
            showHints: true,
            fontSize: 16,
        };
    });

    const [progress, setProgress] = useState<Progress>(() => {
        const savedProgress = localStorage.getItem('memorizerProgress');
        return savedProgress ? JSON.parse(savedProgress) : {};
    });

    const [currentChapter, setCurrentChapter] = useState<number>(() => {
        const saved = localStorage.getItem('memorizerLastPosition');
        return saved ? JSON.parse(saved).chapter : 1;
    });

    const [currentMode, setCurrentMode] = useState<MemorizationMode>(() => {
        const saved = localStorage.getItem('memorizerLastPosition');
        return saved ? JSON.parse(saved).mode : MemorizationMode.TwoVerses;
    });

    const [currentRangeIndex, setCurrentRangeIndex] = useState<number>(() => {
        const saved = localStorage.getItem('memorizerLastPosition');
        return saved ? JSON.parse(saved).rangeIndex : 0;
    });

    const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('memorizerSettings', JSON.stringify(settings));
        if (settings.darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [settings]);

    useEffect(() => {
        localStorage.setItem('memorizerProgress', JSON.stringify(progress));
    }, [progress]);

    useEffect(() => {
        const lastPosition = {
            chapter: currentChapter,
            mode: currentMode,
            rangeIndex: currentRangeIndex,
        };
        localStorage.setItem('memorizerLastPosition', JSON.stringify(lastPosition));
    }, [currentChapter, currentMode, currentRangeIndex]);


    const chapterData = useMemo(() => revelationData.chapters.find(c => c.chapter === currentChapter), [currentChapter]);
    const ranges = useMemo(() => chapterData ? generateRanges(chapterData, currentMode) : [], [chapterData, currentMode]);
    const currentRange = ranges[currentRangeIndex];

    const handleChapterChange = (chapter: number) => {
        setCurrentChapter(chapter);
        setCurrentRangeIndex(0);
    };

    const handleModeChange = (mode: MemorizationMode) => {
        setCurrentMode(mode);
        setCurrentRangeIndex(0);
    };

    const goToNextRange = () => {
        setCurrentRangeIndex(prev => Math.min(prev + 1, ranges.length - 1));
    };

    const goToPrevRange = () => {
        setCurrentRangeIndex(prev => Math.max(prev - 1, 0));
    };

    const restartRange = () => {
        // This is a bit of a hack to force re-mount of the workspace
        const oldRangeIndex = currentRangeIndex;
        setCurrentRangeIndex(-1);
        setTimeout(() => setCurrentRangeIndex(oldRangeIndex), 0);
    }

    const markRangeAsComplete = useCallback(() => {
        if (!currentRange) return;
        const key = `${currentChapter}-${currentMode}`;
        const completedRanges = progress[key] || [];
        const rangeString = `${currentRange.start}-${currentRange.end}`;
        if (!completedRanges.includes(rangeString)) {
            setProgress(prev => ({
                ...prev,
                [key]: [...completedRanges, rangeString]
            }));
        }
    }, [currentChapter, currentMode, currentRange, progress]);
    
    if (!chapterData || !currentRange) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    const versesForRange = chapterData.verses.filter(v => v.verse >= currentRange.start && v.verse <= currentRange.end);
    const progressKey = `${currentChapter}-${currentMode}`;
    const chapterProgress = progress[progressKey] || [];

    return (
        <div className="flex flex-col min-h-screen font-sans antialiased transition-colors duration-300" style={{ fontSize: `${settings.fontSize}px` }}>
            <Header
                currentChapter={currentChapter}
                chapters={revelationData.chapters.map(c => c.chapter)}
                onChapterChange={handleChapterChange}
                currentMode={currentMode}
                onModeChange={handleModeChange}
                currentRange={currentRange}
                rangeIndex={currentRangeIndex}
                totalRanges={ranges.length}
                onNext={goToNextRange}
                onPrev={goToPrevRange}
                onSettingsClick={() => setIsSettingsModalOpen(true)}
                progressCount={chapterProgress.length}
            />
            
            <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8 w-full">
                <MemorizationWorkspace
                    key={`${currentChapter}-${currentMode}-${currentRangeIndex}`}
                    verses={versesForRange}
                    settings={settings}
                    onComplete={goToNextRange}
                    onRestart={restartRange}
                    markAsComplete={markRangeAsComplete}
                />
            </main>

            <footer className="text-center text-xs text-slate-500 dark:text-slate-400 p-4 border-t border-slate-200 dark:border-slate-700">
                성경전서 개역한글판 (대한성서공회)
            </footer>

            {isSettingsModalOpen && (
                <SettingsModal
                    settings={settings}
                    onSettingsChange={setSettings}
                    onClose={() => setIsSettingsModalOpen(false)}
                />
            )}
            
            <Analytics />
        </div>
    );
};

export default App;
