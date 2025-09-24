import React, { useState, useEffect } from 'react';
import { Verse, Settings } from '../types';
import { Step1 } from './Step1';
import { Step2 } from './Step2';
import { Step3 } from './Step3';

interface MemorizationWorkspaceProps {
    verses: Verse[];
    settings: Settings;
    onComplete: () => void;
    onRestart: () => void;
    markAsComplete: () => void;
}

export const MemorizationWorkspace: React.FC<MemorizationWorkspaceProps> = ({ verses, settings, onComplete, onRestart, markAsComplete }) => {
    const [step, setStep] = useState(1);
    const [userInputs, setUserInputs] = useState<string[]>(Array(verses.length).fill(''));

    const handleStep1Complete = (inputs: string[]) => {
        setUserInputs(inputs);
        setStep(2);
    };

    const handleStep2Complete = () => {
        setStep(3);
    };

    const handleStep3Complete = (inputs: string[]) => {
        setUserInputs(inputs);
        markAsComplete();
        onComplete();
    };

    const handleTryAgain = () => {
        setUserInputs(Array(verses.length).fill(''));
        setStep(1);
        onRestart();
    };

    return (
        <div className="animate-fade-in">
            {step === 1 && (
                <Step1
                    verses={verses}
                    onNext={handleStep1Complete}
                    initialInputs={userInputs}
                />
            )}
            {step === 2 && (
                <Step2
                    verses={verses}
                    showHints={settings.showHints}
                    onBack={() => setStep(1)}
                    onNext={handleStep2Complete}
                />
            )}
            {step === 3 && (
                <Step3
                    verses={verses}
                    onPass={handleStep3Complete}
                    onRetry={handleTryAgain}
                />
            )}
        </div>
    );
};