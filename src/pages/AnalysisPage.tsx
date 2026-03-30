import { useEffect, useState } from "react";
import type { MarketAnalysis } from "../services/analysisService";
import { getMarketAnalysis } from "../services/analysisService";
import AnalysisCard from "../components/AnalysisCard";
import AnalysisBreakdown from "../components/AnalysisBreakdown";

export default function AnalysisPage() {
    const [symbol, setSymbol] = useState("AAPL");
    const [inputSymbol, setInputSymbol] = useState("AAPL");
    const [analysis, setAnalysis] = useState<MarketAnalysis | null>(null);
    const [loading, setLoading] = useState(true);

    const QUICK_SYMBOLS = ["AAPL", "TSLA", "NVDA", "BTC", "ETH", "GOLD", "EURUSD", "AMZN", "MSFT", "META"];

    useEffect(() => {
        document.title = "MarketDash - Analysis";
    }, []);

    useEffect(() => {
        setLoading(true);
        getMarketAnalysis(symbol)
            .then(setAnalysis)
            .finally(() => setLoading(false));
    }, [symbol]);

    const handleQuickSelect = (sym: string) => {
        setSymbol(sym);
        setInputSymbol(sym);
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputSymbol.trim()) {
            setSymbol(inputSymbol.toUpperCase());
        }
    };

    return (
        <div className="space-y-6">
            {/* Header with Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Market Analysis</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Pro trader tool powered by Finnhub data</p>
                </div>

                <form onSubmit={handleSearch} className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </span>
                            <input
                                type="text"
                                value={inputSymbol}
                                onChange={(e) => setInputSymbol(e.target.value)}
                                placeholder="Search Symbol (e.g. AAPL, BTC)..."
                                className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 bg-white shadow-theme-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 dark:bg-gray-dark dark:border-gray-800 dark:text-white w-full md:w-64 transition-all"
                            />
                        </div>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-brand-500 text-white rounded-xl font-bold shadow-theme-sm hover:bg-brand-600 transition-all active:scale-95"
                        >
                            Analyze
                        </button>
                    </div>

                    {/* Quick Symbols List */}
                    <div className="flex flex-wrap gap-2 items-center">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mr-1">Trending:</span>
                        {QUICK_SYMBOLS.map((sym) => (
                            <button
                                key={sym}
                                onClick={() => handleQuickSelect(sym)}
                                className={`px-2 py-1 text-xs font-medium rounded-lg border transition-all ${
                                    symbol === sym 
                                        ? "bg-brand-500/10 border-brand-500 text-brand-600 dark:text-brand-400" 
                                        : "bg-white border-gray-200 text-gray-600 hover:border-brand-500 hover:text-brand-500 dark:bg-gray-dark dark:border-gray-800 dark:text-gray-400"
                                } shadow-theme-xs`}
                            >
                                {sym}
                            </button>
                        ))}
                    </div>
                </form>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 animate-pulse">
                    <div className="xl:col-span-2 h-[500px] bg-gray-100 dark:bg-gray-800 rounded-xl"></div>
                    <div className="space-y-6">
                        <div className="h-48 bg-gray-100 dark:bg-gray-800 rounded-xl"></div>
                        <div className="h-48 bg-gray-100 dark:bg-gray-800 rounded-xl"></div>
                        <div className="h-48 bg-gray-100 dark:bg-gray-800 rounded-xl"></div>
                    </div>
                </div>
            ) : analysis ? (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                    <div className="xl:col-span-2">
                        <AnalysisCard analysis={analysis} />
                    </div>
                    <div>
                        <AnalysisBreakdown analysis={analysis} />
                    </div>
                </div>
            ) : (
                <div className="p-12 text-center bg-white dark:bg-gray-dark rounded-xl border border-gray-200 dark:border-gray-800 shadow-theme-sm">
                    <p className="text-gray-500">No analysis data available for this symbol.</p>
                </div>
            )}

            <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest justify-center mt-8">
                <span className="w-2 h-2 rounded-full bg-success-500"></span>
                Live Market Analysis Engine Active
            </div>
        </div>
    );
}