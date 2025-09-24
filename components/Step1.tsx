
import React, { useState } from 'react';
import { Verse } from '../types';

interface Step1Props {
    verses: Verse[];
    onNext: (inputs: string[]) => void;
    initialInputs: string[];
}

export const Step1: React.FC<Step1Props> = ({ verses, onNext, initialInputs }) => {
    const [inputs, setInputs] = useState<string[]>(initialInputs);
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

    const handleInputChange = (index: number, value: string) => {
        const newInputs = [...inputs];
        newInputs[index] = value;
        setInputs(newInputs);
    };

    return (
        <div className="space-y-6">
            <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
                <h2 className="text-lg font-semibold mb-2 text-sky-600 dark:text-sky-400">Step 1: 따라 읽고 입력하기</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">아래 본문을 보면서 각 절을 입력 칸에 따라 입력하세요. 입력 칸을 선택하면 해당 절이 가려집니다.</p>
            </div>

            <div className="space-y-4">
                {verses.map((verse, index) => (
                    <div key={verse.verse} className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
                        <p
                            className={`mb-3 transition-all duration-300 ${focusedIndex === index ? 'opacity-0 blur-sm invisible' : 'opacity-100 blur-0'}`}
                            aria-hidden={focusedIndex === index}
                        >
                            <span className="font-bold text-sky-500 mr-2">{verse.verse}</span>
                            {verse.text}
                        </p>
                        <textarea
                            value={inputs[index]}
                            onChange={(e) => handleInputChange(index, e.target.value)}
                            onFocus={() => setFocusedIndex(index)}
                            onBlur={() => setFocusedIndex(null)}
                            rows={Math.max(2, verse.text.length / 40)}
                            className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                            placeholder={`${verse.verse}절을 입력하세요...`}
                        />
                    </div>
                ))}
            </div>

            <div className="flex justify-end mt-6">
                <button
                    onClick={() => onNext(inputs)}
                    className="px-6 py-2 bg-sky-500 text-white font-semibold rounded-lg shadow-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 dark:focus:ring-offset-slate-900 transition-colors"
                >
                    다음 (음절 맞추기) →
                </button>
            </div>
        </div>
    );
};
