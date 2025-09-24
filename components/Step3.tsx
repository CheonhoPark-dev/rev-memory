
import React, { useState } from 'react';
import { Verse } from '../types';

interface Step3Props {
    verses: Verse[];
    onPass: (inputs: string[]) => void;
    onRetry: () => void;
}

export const Step3: React.FC<Step3Props> = ({ verses, onPass, onRetry }) => {
    const [inputs, setInputs] = useState<string[]>(Array(verses.length).fill(''));
    const [showAnswer, setShowAnswer] = useState(false);

    const handleInputChange = (index: number, value: string) => {
        const newInputs = [...inputs];
        newInputs[index] = value;
        setInputs(newInputs);
    };

    return (
        <div className="space-y-6">
            <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow">
                <h2 className="text-lg font-semibold mb-2 text-sky-600 dark:text-sky-400">Step 3: 최종 암송</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                    {showAnswer
                        ? '입력한 내용과 정답을 비교하고 "통과" 또는 "다시하기"를 선택하세요.'
                        : '보지 않고 전체 내용을 입력한 후 "정답 확인" 버튼을 누르세요.'}
                </p>
            </div>

            <div className="space-y-4">
                {verses.map((verse, index) => (
                    <div key={verse.verse} className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow space-y-3">
                        <textarea
                            value={inputs[index]}
                            onChange={(e) => handleInputChange(index, e.target.value)}
                            rows={Math.max(2, verse.text.length / 40)}
                            className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                            placeholder={`${verse.verse}절 암송 입력...`}
                            readOnly={showAnswer}
                        />
                        {showAnswer && (
                            <div className="p-3 bg-green-50 dark:bg-green-900/50 border-l-4 border-green-500 rounded-r-lg">
                                <p className="text-green-800 dark:text-green-200">
                                    <span className="font-bold text-green-600 dark:text-green-400 mr-2">{verse.verse}</span>
                                    {verse.text}
                                </p>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="flex justify-center items-center mt-6 space-x-4">
                {showAnswer ? (
                    <>
                        <button
                            onClick={onRetry}
                            className="w-32 px-6 py-3 bg-yellow-500 text-white font-bold text-lg rounded-lg shadow-md hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 dark:focus:ring-offset-slate-900 transition-transform hover:scale-105"
                        >
                            다시하기
                        </button>
                        <button
                            onClick={() => onPass(inputs)}
                            className="w-32 px-6 py-3 bg-green-500 text-white font-bold text-lg rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 dark:focus:ring-offset-slate-900 transition-transform hover:scale-105"
                        >
                            통과!
                        </button>
                    </>
                ) : (
                    <button
                        onClick={() => setShowAnswer(true)}
                        className="px-8 py-3 bg-sky-500 text-white font-semibold rounded-lg shadow-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 dark:focus:ring-offset-slate-900 transition-transform hover:scale-105"
                    >
                        정답 확인
                    </button>
                )}
            </div>
        </div>
    );
};
