import React from 'react';
import SparklesIcon from './icons/SparklesIcon';
import DownloadIcon from './icons/DownloadIcon';
import { useI18n } from '../contexts/I18nContext';

const SmartSubPromo: React.FC = () => {
    const { t } = useI18n();

    const handleDownload = () => {
        window.open('https://drive.google.com/file/d/19COt9LCAA-_7WWhaBOdRPfQD54XmA9R0/view?usp=sharing', '_blank');
    };

    return (
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-emerald-900 via-teal-900 to-cyan-900 p-1 shadow-2xl mb-8 border border-white/10 group">
            {/* Animated Glow Effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>

            <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-6 sm:flex sm:items-center sm:justify-between relative z-10">
                <div className="sm:w-2/3">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="bg-gradient-to-r from-emerald-400 to-teal-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm uppercase tracking-wider">
                            {t('smartSubNewBadge')}
                        </span>
                        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-300">
                            SmartSub Editor
                        </h3>
                    </div>
                    <p className="text-gray-300 mb-2 font-medium">
                        {t('smartSubHeadline')}
                    </p>
                    <ul className="text-sm text-gray-400 space-y-1 mb-4 sm:mb-0">
                        <li className="flex items-center gap-2"><SparklesIcon className="w-3 h-3 text-emerald-400" /> {t('smartSubFeature1')}</li>
                        <li className="flex items-center gap-2"><SparklesIcon className="w-3 h-3 text-emerald-400" /> {t('smartSubFeature2')}</li>
                        <li className="flex items-center gap-2"><SparklesIcon className="w-3 h-3 text-emerald-400" /> {t('smartSubFeature3')}</li>
                        <li className="flex items-center gap-2"><SparklesIcon className="w-3 h-3 text-emerald-400" /> {t('smartSubFeature4')}</li>
                        <li className="flex items-center gap-2"><SparklesIcon className="w-3 h-3 text-emerald-400" /> {t('smartSubFeature5')}</li>
                        <li className="flex items-center gap-2"><SparklesIcon className="w-3 h-3 text-emerald-400" /> {t('smartSubFeature6')}</li>
                    </ul>
                </div>
                <div className="sm:w-1/3 flex flex-col items-center justify-center gap-2">
                    <button
                        onClick={handleDownload}
                        className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold rounded-lg shadow-lg shadow-emerald-500/30 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                    >
                        <DownloadIcon className="w-5 h-5" />
                        {t('smartSubDownloadBtn')}
                    </button>
                    <span className="text-xs text-emerald-300 font-semibold animate-pulse">
                        {t('smartSubTrialOffer')}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default SmartSubPromo;
