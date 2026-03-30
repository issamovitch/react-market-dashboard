

import { useState, useEffect, useRef } from 'react';


export default function MainChart() {
    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        const savedTheme = localStorage.getItem('chart-theme');
        return (savedTheme as 'light' | 'dark') || 'light';
    });

    const [symbol, setSymbol] = useState(() => {
        return localStorage.getItem('chart-symbol') || "BINANCE:BTCUSDT";
    });

    const [isEditingSymbol, setIsEditingSymbol] = useState(false);
    const [tempSymbol, setTempSymbol] = useState(symbol);

    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        localStorage.setItem('chart-theme', theme);
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('chart-symbol', symbol);
    }, [symbol]);

    const updateSymbol = (newSymbol: string) => {
        const formattedSymbol = newSymbol.trim().toUpperCase();
        if (formattedSymbol) {
            setSymbol(formattedSymbol);
            setTempSymbol(formattedSymbol);
            setIsEditingSymbol(false);
        }
    };

    useEffect(() => {
        if (!container.current) return;

        // Clean up previous widget content
        container.current.innerHTML = '';

        const script = document.createElement("script");
        script.src = "https://s3.tradingview.com/tv.js";
        script.type = "text/javascript";
        script.async = true;
        script.onload = () => {
            // @ts-expect-error TradingView is loaded globally
            const TradingView = window.TradingView;
            if (typeof TradingView !== 'undefined' && container.current) {
                try {
                    new TradingView.widget({
                        "autosize": true,
                        "symbol": symbol,
                        "interval": "D",
                        "timezone": "Etc/UTC",
                        "theme": theme,
                        "style": "1",
                        "locale": "en",
                        "toolbar_bg": theme === 'dark' ? "#1a1a1a" : "#f1f3f6",
                        "enable_publishing": false,
                        "allow_symbol_change": true,
                        "container_id": "tradingview_chart"
                    });
                } catch (err) {
                    console.error("TradingView widget initialization failed:", err);
                }
            }
        };
        container.current.appendChild(script);

        // Cleanup function to remove script on unmount
        return () => {
            if (container.current) {
                container.current.innerHTML = '';
            }
        };
    }, [theme, symbol]);

    const handleSymbolSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateSymbol(tempSymbol);
    };

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-theme-sm dark:bg-gray-dark dark:border-gray-800">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Market Chart</h3>
                        {isEditingSymbol ? (
                            <form onSubmit={handleSymbolSubmit} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={tempSymbol}
                                    onChange={(e) => setTempSymbol(e.target.value)}
                                    placeholder="Enter Symbol (e.g. BTCUSDT)"
                                    className="px-2 py-1 text-xs font-medium border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                                    autoFocus
                                />
                                <button type="submit" className="text-brand-500 hover:text-brand-600">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                </button>
                                <button type="button" onClick={() => setIsEditingSymbol(false)} className="text-gray-400 hover:text-gray-500">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            </form>
                        ) : (
                            <button 
                                onClick={() => {
                                    setTempSymbol(symbol);
                                    setIsEditingSymbol(true);
                                }}
                                className="flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold text-brand-500 bg-brand-50 rounded dark:bg-brand-500/10 dark:text-brand-400 border border-brand-200 dark:border-brand-500/20 uppercase tracking-wider hover:bg-brand-100 transition-colors"
                            >
                                {symbol.split(':').pop() || symbol}
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                            </button>
                        )}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Real-time Advanced Market Analysis</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-3">
                    {/* Theme Toggle */}
                    <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
                        <button
                            onClick={() => setTheme('light')}
                            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${theme === 'light' ? 'bg-white text-brand-500 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Light
                        </button>
                        <button
                            onClick={() => setTheme('dark')}
                            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${theme === 'dark' ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-500 hover:text-gray-400'}`}
                        >
                            Dark
                        </button>
                    </div>

                    <span className="flex items-center gap-1.5 text-xs font-medium text-success-600 bg-success-50 px-2.5 py-1 rounded-full dark:bg-success-500/10 dark:text-success-500">
                        <span className="w-1.5 h-1.5 rounded-full bg-success-600 dark:bg-success-500 animate-pulse"></span>
                        Live
                    </span>
                </div>
            </div>

            <div className={`h-[600px] rounded-lg overflow-hidden border ${theme === 'light' ? 'border-gray-100' : 'border-gray-800'}`}>
                <div id="tradingview_chart" ref={container} className="w-full h-full" />
            </div>
        </div>
    );
}