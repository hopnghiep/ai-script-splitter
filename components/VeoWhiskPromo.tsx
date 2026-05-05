
import React, { useState } from 'react';
import SparklesIcon from './icons/SparklesIcon';
import DownloadIcon from './icons/DownloadIcon';
import { useI18n } from '../contexts/I18nContext';

const VeoWhiskPromo: React.FC = () => {
    const { t, language } = useI18n();
    const [isDownloading, setIsDownloading] = useState(false);

    const handleDownload = async () => {
        setIsDownloading(true);
        try {
            // Fetch latest release from GitHub API
            const response = await fetch('https://api.github.com/repos/Toanatp/veowhisk-releases/releases/latest');
            if (!response.ok) throw new Error('Network response was not ok');
            
            const data = await response.json();
            
            // Find the asset that ends with .zip
            const zipAsset = data.assets.find((asset: any) => asset.name.toLowerCase().endsWith('.zip'));

            if (zipAsset && zipAsset.browser_download_url) {
                // Trigger download
                const link = document.createElement('a');
                link.href = zipAsset.browser_download_url;
                link.setAttribute('download', ''); // Attempt to force download
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            } else {
                // Fallback if no zip found (open releases page)
                window.open('https://github.com/Toanatp/veowhisk-releases/releases', '_blank');
            }
        } catch (error) {
            console.error("Failed to fetch release:", error);
            // Fallback to releases page on error
            window.open('https://github.com/Toanatp/veowhisk-releases/releases', '_blank');
        } finally {
            setIsDownloading(false);
        }
    };

    return (
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-purple-900 via-indigo-900 to-cyan-900 p-1 shadow-2xl mb-8 border border-white/10 group">
            {/* Animated Glow Effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>

            <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-6 sm:flex sm:items-center sm:justify-between relative z-10">
                <div className="sm:w-2/3">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm uppercase tracking-wider">
                            {t('promoNewBadge')}
                        </span>
                        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300">
                            VeoWhisk
                        </h3>
                    </div>
                    <p className="text-gray-300 mb-2 font-medium">
                        {t('promoHeadline')}
                    </p>
                    <ul className="text-sm text-gray-400 space-y-1 mb-4 sm:mb-0">
                        <li className="flex items-center gap-2"><SparklesIcon className="w-3 h-3 text-cyan-400"/> {t('promoFeature1')}</li>
                        <li className="flex items-center gap-2"><SparklesIcon className="w-3 h-3 text-cyan-400"/> {t('promoFeature2')}</li>
                        <li className="flex items-center gap-2"><SparklesIcon className="w-3 h-3 text-cyan-400"/> {t('promoFeature3')}</li>
                    </ul>
                </div>
                <div className="sm:w-1/3 flex flex-col items-center justify-center gap-2">
                    <button 
                        onClick={handleDownload}
                        disabled={isDownloading}
                        className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-lg shadow-lg shadow-cyan-500/30 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                    >
                        {isDownloading ? (
                             <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        ) : (
                             <DownloadIcon className="w-5 h-5" />
                        )}
                        {t('promoDownloadBtn')}
                    </button>
                    <span className="text-xs text-amber-300 font-semibold animate-pulse">
                        {t('promoTrialOffer')}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default VeoWhiskPromo;
