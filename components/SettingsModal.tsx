
import React from 'react';
import { Settings } from '../types';

interface SettingsModalProps {
    settings: Settings;
    onSettingsChange: (settings: Settings) => void;
    onClose: () => void;
}

const CloseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);


export const SettingsModal: React.FC<SettingsModalProps> = ({ settings, onSettingsChange, onClose }) => {
    
    const handleSettingChange = <K extends keyof Settings>(key: K, value: Settings[K]) => {
        onSettingsChange({ ...settings, [key]: value });
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 animate-fade-in" onClick={onClose}>
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-md m-4" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
                    <h2 className="text-xl font-semibold">설정</h2>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="p-6 space-y-6">
                    <div className="flex items-center justify-between">
                        <label htmlFor="darkModeToggle" className="font-medium">다크 모드</label>
                        <button
                            id="darkModeToggle"
                            onClick={() => handleSettingChange('darkMode', !settings.darkMode)}
                            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${settings.darkMode ? 'bg-sky-500' : 'bg-slate-300'}`}
                        >
                            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${settings.darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <label htmlFor="hintsToggle" className="font-medium">초성 힌트 표시 (Step 2)</label>
                        <button
                            id="hintsToggle"
                            onClick={() => handleSettingChange('showHints', !settings.showHints)}
                            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${settings.showHints ? 'bg-sky-500' : 'bg-slate-300'}`}
                        >
                            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${settings.showHints ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="fontSizeSlider" className="font-medium">글자 크기: {settings.fontSize}px</label>
                        <input
                            id="fontSizeSlider"
                            type="range"
                            min="14"
                            max="24"
                            step="1"
                            value={settings.fontSize}
                            onChange={e => handleSettingChange('fontSize', Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700"
                        />
                    </div>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 text-right rounded-b-lg">
                    <button 
                        onClick={onClose}
                        className="px-5 py-2 bg-sky-500 text-white font-semibold rounded-lg shadow-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 dark:focus:ring-offset-slate-800 transition-colors"
                    >
                        닫기
                    </button>
                </div>
            </div>
        </div>
    );
};
