import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Verse } from '../types';

const HANGUL_START = 0xAC00;
const HANGUL_END = 0xD7A3;
const CHOSEONG_LIST = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];

const getChoseong = (char: string): string | null => {
    const code = char.charCodeAt(0);
    if (code >= HANGUL_START && code <= HANGUL_END) {
        const index = Math.floor((code - HANGUL_START) / (21 * 28));
        return CHOSEONG_LIST[index];
    }
    return null;
};

interface Step2Props {
    verses: Verse[];
    showHints: boolean;
    onBack: () => void;
    onNext: () => void;
}

const SyllableBox: React.FC<{ char: string; filled: boolean; isCurrent: boolean; }> = React.memo(({ char, filled, isCurrent }) => {
    const isWhitespace = /\s/.test(char);
    const isPunctuation = /[.,?!]/.test(char);
    
    let baseClasses = 'inline-block text-center border-b-2 transition-all duration-200';
    let content = ' ';

    if (isWhitespace) {
        baseClasses += ' border-transparent w-3';
    } else if (isPunctuation) {
        baseClasses += ' border-transparent w-3';
        content = char;
    } else {
        baseClasses += ' w-6 h-8 leading-8';
        if (filled) {
            content = char;
            baseClasses += ' border-sky-500 animate-correct-flash';
        } else if (isCurrent) {
            baseClasses += ' border-sky-500';
        } else {
            baseClasses += ' border-slate-300 dark:border-slate-600';
        }
    }
    
    return <div className={baseClasses}>{content}</div>;
});

interface WordInfo {
    word: string;
    start: number;
    end: number;
}

export const Step2: React.FC<Step2Props> = ({ verses, showHints, onBack, onNext }) => {
    const [currentVerseIndex, setCurrentVerseIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    const currentVerse = useMemo(() => verses[currentVerseIndex], [verses, currentVerseIndex]);
    const targetChars = useMemo(() => currentVerse.text.split(''), [currentVerse]);

    const findWordBoundaries = useCallback((startIndex: number): WordInfo | null => {
        if (startIndex >= targetChars.length) return null;

        let start = startIndex;
        while (start < targetChars.length && !/[가-힣]/.test(targetChars[start])) {
            start++;
        }

        if (start >= targetChars.length) return null;

        let end = start;
        while (end + 1 < targetChars.length && /[가-힣]/.test(targetChars[end + 1])) {
            end++;
        }

        const word = targetChars.slice(start, end + 1).join('');
        return { word, start, end };
    }, [targetChars]);

    const [filledChars, setFilledChars] = useState<string[]>([]);
    const [currentWordInfo, setCurrentWordInfo] = useState<WordInfo | null>(() => findWordBoundaries(0));
    const [userInput, setUserInput] = useState('');
    const [isIncorrect, setIsIncorrect] = useState(false);

    const initializeVerse = useCallback(() => {
        const firstWord = findWordBoundaries(0);
        setCurrentWordInfo(firstWord);
        setFilledChars(targetChars.map(char => (/[가-힣]/.test(char) ? '' : char)));
        setUserInput('');
        setIsIncorrect(false);
        inputRef.current?.focus();
    }, [targetChars, findWordBoundaries]);

    useEffect(() => {
        initializeVerse();
    }, [initializeVerse]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setIsIncorrect(false);
        setUserInput(e.target.value);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.key === ' ' || e.key === 'Enter') && userInput.trim().length > 0) {
            e.preventDefault();
            if (!currentWordInfo) return;

            if (userInput.trim() === currentWordInfo.word) {
                const newFilled = [...filledChars];
                for (let i = currentWordInfo.start; i <= currentWordInfo.end; i++) {
                    newFilled[i] = targetChars[i];
                }
                setFilledChars(newFilled);

                const nextWord = findWordBoundaries(currentWordInfo.end + 1);
                setCurrentWordInfo(nextWord);
                setUserInput('');
                setIsIncorrect(false);
            } else {
                setIsIncorrect(true);
            }
        }
    };
    
    const hint = useMemo(() => {
        if (!showHints || !isIncorrect || !currentWordInfo) return null;
        return currentWordInfo.word.split('').map(char => getChoseong(char) || char).join('');
    }, [showHints, isIncorrect, currentWordInfo]);

    const isVerseComplete = !currentWordInfo;
    const isLastVerse = currentVerseIndex === verses.length - 1;

    const handleNext = () => {
        if (!isVerseComplete) return;

        if (!isLastVerse) {
            setCurrentVerseIndex(prev => prev + 1);
        } else {
            onNext();
        }
    };
    
    return (
        <div className="space-y-6">
            <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-sky-600 dark:text-sky-400">Step 2: 음절 맞추기</h2>
                    <span className="text-sm font-mono text-slate-500 dark:text-slate-400">절 {currentVerseIndex + 1} / {verses.length}</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">단어 단위로 입력 후 스페이스바 또는 엔터키를 누르세요. 틀리면 단어의 초성 힌트가 표시됩니다.</p>
            </div>

            <div 
                className="p-4 sm:p-6 bg-white dark:bg-slate-800 rounded-lg shadow min-h-[12rem] flex flex-col"
            >
                <div className="mb-4">
                  <span className="font-bold text-sky-500 text-lg">{currentVerse.verse}절</span>
                </div>
                <div className="text-xl leading-loose tracking-widest flex-grow cursor-text" onClick={() => inputRef.current?.focus()}>
                    {targetChars.map((char, index) => {
                        const isCurrent = !!currentWordInfo && index >= currentWordInfo.start && index <= currentWordInfo.end;
                        return (
                            <SyllableBox 
                                key={`${currentVerse.verse}-${index}`}
                                char={char} 
                                filled={!!filledChars[index]}
                                isCurrent={isCurrent}
                            />
                        );
                    })}
                </div>
            </div>

             <div className="relative h-12 flex items-center justify-center">
                {!isVerseComplete && (
                     <input
                        ref={inputRef}
                        type="text"
                        value={userInput}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        className={`w-full max-w-sm p-3 text-center text-lg bg-slate-50 dark:bg-slate-700 border-2 rounded-lg transition-all focus:ring-2 focus:ring-sky-500 outline-none ${isIncorrect ? 'border-red-500 animate-shake' : 'border-slate-300 dark:border-slate-600'}`}
                        autoFocus
                        autoComplete="off"
                        autoCapitalize="off"
                        autoCorrect="off"
                        spellCheck="false"
                    />
                )}
            </div>

            <div className="h-10 text-center flex items-center justify-center">
                {isVerseComplete ? (
                    <p className="text-green-500 font-bold text-lg animate-fade-in">{isLastVerse ? '모든 절을 완료했습니다!' : '절 암송 완료!'}</p>
                ) : (
                    isIncorrect && hint && (
                        <p className="text-lg font-bold text-orange-500 animate-fade-in">힌트: {hint}</p>
                    )
                )}
            </div>
            
            <div className="flex justify-between items-center mt-6">
                <button
                    onClick={onBack}
                    className="px-6 py-2 bg-slate-500 text-white font-semibold rounded-lg shadow-md hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 dark:focus:ring-offset-slate-900 transition-colors"
                >
                    ← 이전
                </button>
                <button
                    onClick={initializeVerse}
                    className="px-6 py-2 bg-yellow-500 text-white font-semibold rounded-lg shadow-md hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 dark:focus:ring-offset-slate-900 transition-colors"
                >
                    이 절 다시하기
                </button>
                <button
                    onClick={handleNext}
                    disabled={!isVerseComplete}
                    className="px-6 py-2 bg-sky-500 text-white font-semibold rounded-lg shadow-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 dark:focus:ring-offset-slate-900 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed"
                >
                    {isLastVerse ? '다음 (최종 암송) →' : '다음 절 →'}
                </button>
            </div>
        </div>
    );
};